import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { I18nProvider } from "@/context/I18nProvider";
import RAGDemo from "@/components/RAGDemo";

const preference = vi.hoisted(() => ({ reduced: false }));
vi.mock("framer-motion", () => ({ useReducedMotion: () => preference.reduced }));

beforeEach(() => {
  preference.reduced = false;
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: vi.fn() });
});

afterEach(() => { vi.useRealTimers(); });

function renderDemo() {
  return render(<I18nProvider><RAGDemo /></I18nProvider>);
}

function next() {
  fireEvent.click(screen.getByRole("button", { name: "Siguiente", exact: true }));
}

it("pauses automatic playback and resumes without skipping stages", () => {
  vi.useFakeTimers();
  renderDemo();
  fireEvent.click(screen.getByRole("button", { name: "Ver recorrido" }));
  act(() => vi.advanceTimersByTime(2200));
  expect(screen.getByRole("status")).toHaveTextContent("Etapa 2 de 5");
  fireEvent.click(screen.getByRole("button", { name: "Pausar" }));
  act(() => vi.advanceTimersByTime(10000));
  expect(screen.getByRole("status")).toHaveTextContent("Etapa 2 de 5");
  fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
  for (let i = 0; i < 3; i++) act(() => vi.advanceTimersByTime(2200));
  const panel = screen.getByRole("region", { name: "Detalle de la etapa RAG" });
  expect(within(panel).getByText(/Contame sobre tu negocio/)).toBeInTheDocument();
  expect(within(panel).getByText(/Guía de proyectos · Consulta inicial/)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Continuar" })).toBeDisabled();
});

it("keeps playback manual when reduced motion is requested", () => {
  vi.useFakeTimers();
  preference.reduced = true;
  renderDemo();
  fireEvent.click(screen.getByRole("button", { name: "Ver recorrido" }));
  act(() => vi.advanceTimersByTime(10000));
  expect(screen.getByRole("status")).toHaveTextContent("Etapa 1 de 5");
  expect(screen.queryByRole("button", { name: "Pausar" })).not.toBeInTheDocument();
  for (let i = 0; i < 4; i++) next();
  expect(screen.getByRole("status")).toHaveTextContent("Etapa 5 de 5");
});

it("changing the question resets the flow and cancels its pending timer", () => {
  vi.useFakeTimers();
  renderDemo();
  fireEvent.click(screen.getByRole("button", { name: "Ver recorrido" }));
  fireEvent.change(screen.getByLabelText("Elegí una pregunta de ejemplo"), { target: { value: "payments" } });
  act(() => vi.advanceTimersByTime(10000));
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Siguiente" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Ver recorrido" }));
  fireEvent.click(screen.getByRole("button", { name: "Respuesta", exact: true }));
  expect(screen.getByText(/La propuesta contempla conectar/)).toBeInTheDocument();
  expect(screen.getByText(/Catálogo de servicios · Integraciones/)).toBeInTheDocument();
});

it("acknowledges missing information without presenting an unrelated source", () => {
  preference.reduced = true;
  renderDemo();
  fireEvent.change(screen.getByLabelText("Elegí una pregunta de ejemplo"), { target: { value: "unsupported" } });
  fireEvent.click(screen.getByRole("button", { name: "Ver recorrido" }));
  fireEvent.click(screen.getByRole("button", { name: "Respuesta", exact: true }));
  expect(screen.getByText(/Los documentos disponibles no incluyen una tarifa/)).toBeInTheDocument();
  expect(screen.queryByText("Abrí la fuente para verificar")).not.toBeInTheDocument();
});
