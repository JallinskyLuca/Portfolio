import { act, renderHook } from "@testing-library/react";
import { useTheme } from "@/hooks/useTheme";

afterEach(() => vi.unstubAllGlobals());

it("keeps the theme toggle working when browser storage is blocked", () => {
  vi.stubGlobal("localStorage", { getItem: () => { throw new Error("Blocked"); }, setItem: () => { throw new Error("Blocked"); } });
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  const { result } = renderHook(() => useTheme());
  expect(result.current.theme).toBe("dark");
  act(() => result.current.toggleTheme());
  expect(result.current.theme).toBe("light");
  expect(document.documentElement).toHaveAttribute("data-theme", "light");
});
