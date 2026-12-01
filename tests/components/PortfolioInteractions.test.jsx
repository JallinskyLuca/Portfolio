import { fireEvent, render, screen, within } from "@testing-library/react";
import { I18nProvider } from "@/context/I18nProvider";
import AIProfile from "@/components/AIProfile";
import Contact from "@/components/Contact";
import { personalInfo } from "@/data/data";

vi.mock("framer-motion", () => ({ useReducedMotion: () => true }));

vi.mock("@/components/icons", () => ({
  LinkedinIcon: "svg",
  GithubIcon: "svg",
  InstagramIcon: "svg",
  WhatsAppIcon: "svg",
}));

it("changes both the instructions and validation when selecting an AI workflow", () => {
  render(<I18nProvider><AIProfile /></I18nProvider>);
  const tests = screen.getByRole("button", { name: "Generar tests" });
  expect(tests).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(screen.getByRole("button", { name: "Depurar errores" }));
  const detail = screen.getByRole("region", { name: "Depurar errores" });
  expect(tests).toHaveAttribute("aria-pressed", "false");
  expect(within(detail).getByText(/Separá hechos de hipótesis/)).toBeInTheDocument();
  expect(within(detail).getByText(/Reproduzco el fallo/)).toBeInTheDocument();
});

it("copies the actual contact email and reports the result", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  render(<I18nProvider><Contact /></I18nProvider>);
  fireEvent.click(screen.getByRole("button", { name: "Copiar email" }));
  expect(writeText).toHaveBeenCalledWith(personalInfo.email);
  expect(await screen.findByRole("status")).toHaveTextContent("Email copiado");
});
