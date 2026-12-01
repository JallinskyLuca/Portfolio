import { fireEvent, render, screen } from "@testing-library/react";
import { I18nProvider } from "@/context/I18nProvider";
import TerminalPage from "@/app/terminal/page";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

it("treats inherited object properties as unknown commands without crashing", () => {
  vi.stubGlobal("localStorage", { getItem: () => null });
  render(<I18nProvider><TerminalPage /></I18nProvider>);
  const input = screen.getByRole("textbox", { name: "Terminal input" });
  for (const command of ["constructor", "__proto__", "tostring"]) {
    fireEvent.change(input, { target: { value: command } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(screen.getByText(`-bash: ${command}: command not found`)).toBeInTheDocument();
  }
});
