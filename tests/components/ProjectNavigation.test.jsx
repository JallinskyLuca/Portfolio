import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { I18nProvider } from "@/context/I18nProvider";
import Projects from "@/components/Projects";

vi.mock("framer-motion", () => ({
  useReducedMotion: () => true,
  LayoutGroup: ({ children }) => children,
  motion: { div: "div", article: "article" },
  AnimatePresence: ({ children }) => children,
}));

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: vi.fn() });
});

function renderProjects() {
  return render(<I18nProvider><Projects /></I18nProvider>);
}

it("starts with three featured projects and filters the full catalog", () => {
  renderProjects();
  expect(screen.getAllByRole("article")).toHaveLength(3);
  fireEvent.click(screen.getByRole("button", { name: "Ver todos los proyectos" }));
  expect(screen.getAllByRole("article")).toHaveLength(9);
  fireEvent.click(screen.getByRole("button", { name: "Webs comerciales" }));
  expect(screen.getAllByRole("article")).toHaveLength(4);
  expect(screen.queryByRole("heading", { name: "GEB Hardware" })).not.toBeInTheDocument();
});

it("opens a shareable case and returns focus to its trigger when closed", async () => {
  renderProjects();
  const trigger = screen.getByRole("link", { name: "Ver Detalles: Franci Metalúrgica" });
  trigger.focus();
  fireEvent.click(trigger);
  expect(window.location.search).toBe("?project=franci-metalurgica");
  const dialog = await screen.findByRole("dialog", { name: "Franci Metalúrgica" });
  const close = within(dialog).getByRole("button", { name: "Cerrar modal" });
  await waitFor(() => expect(close).toHaveFocus());
  fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
  expect(within(dialog).getByRole("button", { name: "Imagen de galería 6" })).toHaveFocus();
  fireEvent.keyDown(window, { key: "Escape" });
  await waitFor(() => expect(trigger).toHaveFocus());
  expect(window.location.search).toBe("");
});

it("restores a project from a shared URL and reacts to browser history", async () => {
  window.history.replaceState(null, "", "/?project=bruma#projects");
  renderProjects();
  expect(await screen.findByRole("dialog", { name: "Bruma Auto Spa" })).toBeInTheDocument();
  window.history.replaceState(null, "", "/#projects");
  fireEvent.popState(window);
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});
