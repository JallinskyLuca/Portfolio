import { render, screen, fireEvent, act } from "@testing-library/react";
import { I18nProvider, useI18n } from "@/context/I18nProvider";
import Navbar from "@/components/Navbar";

// ─── Helper component that consumes useI18n ─────────────
function TestConsumer() {
  const { locale, setLocale, t } = useI18n();
  return (
    <div>
      <p data-testid="locale">{locale}</p>
      <p data-testid="home-text">{t("navbar.home")}</p>
      <p data-testid="missing-text">{t("does.not.exist")}</p>
      <button
        data-testid="toggle-btn"
        onClick={() => setLocale(locale === "es" ? "en" : "es")}
      >
        Toggle
      </button>
    </div>
  );
}

// ─── Mock framer-motion for Navbar tests ────────────────
vi.mock("framer-motion", () => ({
  motion: { div: "div" },
  AnimatePresence: ({ children }) => children,
}));

// ─── Mock lucide-react for Navbar tests ─────────────────
vi.mock("lucide-react", () => ({
  Sun: "svg",
  Moon: "svg",
  Menu: "svg",
  X: "svg",
}));

// ─── Mock useScrollSpy ──────────────────────────────────
vi.mock("@/hooks/useScrollSpy", () => ({
  useScrollSpy: () => "hero",
}));

// ─── Mock useTheme ──────────────────────────────────────
const mockTheme = { theme: "dark", toggleTheme: vi.fn(), mounted: true };
vi.mock("@/hooks/useTheme", () => ({
  useTheme: () => mockTheme,
}));

// ─── Helpers ────────────────────────────────────────────
function getLocalStorageMock() {
  let store = {};
  return {
    getItem: vi.fn((key) => store[key] ?? null),
    setItem: vi.fn((key, value) => { store[key] = value; }),
    removeItem: vi.fn((key) => { delete store[key]; }),
    clear: vi.fn(() => { store = {}; }),
  };
}

// ─── 5.19: Defaults to es without localStorage ──────────
describe("I18nProvider — default locale", () => {
  beforeEach(() => {
    const mock = getLocalStorageMock();
    vi.stubGlobal("localStorage", mock);
  });

  it("defaults to 'es' when no localStorage preference exists", () => {
    render(
      <I18nProvider>
        <TestConsumer />
      </I18nProvider>,
    );
    expect(screen.getByTestId("locale")).toHaveTextContent("es");
  });
});

// ─── 5.20: Reads saved locale from localStorage ─────────
describe("I18nProvider — localStorage read", () => {
  beforeEach(() => {
    const mock = getLocalStorageMock();
    mock.getItem.mockImplementation((key) => {
      if (key === "portfolio-locale") return "en";
      return null;
    });
    vi.stubGlobal("localStorage", mock);
  });

  it("reads saved 'portfolio-locale' from localStorage", () => {
    render(
      <I18nProvider>
        <TestConsumer />
      </I18nProvider>,
    );
    // After mount effect runs, locale should be 'en'
    expect(screen.getByTestId("locale")).toHaveTextContent("en");
  });
});

// ─── 5.16: Returns correct locale value ─────────────────
describe("t() — valid key", () => {
  beforeEach(() => {
    const mock = getLocalStorageMock();
    vi.stubGlobal("localStorage", mock);
  });

  it("returns the ES value for a known key when locale is es", () => {
    render(
      <I18nProvider>
        <TestConsumer />
      </I18nProvider>,
    );
    expect(screen.getByTestId("home-text")).toHaveTextContent("Inicio");
  });

  it("returns the EN value for a known key after switching to en", () => {
    render(
      <I18nProvider>
        <TestConsumer />
      </I18nProvider>,
    );

    fireEvent.click(screen.getByTestId("toggle-btn"));
    expect(screen.getByTestId("home-text")).toHaveTextContent("Home");
  });
});

// ─── 5.17: Falls back to es when en missing ─────────────
describe("t() — fallback to es", () => {
  beforeEach(() => {
    const mock = getLocalStorageMock();
    vi.stubGlobal("localStorage", mock);
  });

  it("falls back to Spanish when English translation is missing", () => {
    // We'll test by rendering with es (where all keys exist) — the fallback
    // scenario is: when locale is en but the en value is undefined.
    // To test this cleanly, we need a key that has es but no en.
    // navbar.toggleLabelEs has no 'en' equivalent — let's verify.
    function FallbackTest() {
      const { t } = useI18n();
      return <p data-testid="fallback">{t("navbar.toggleLabelEs")}</p>;
    }
    // Set localStorage to 'en' so the provider switches locale to en
    // But the key toggleLabelEs only has es defined, so it should fall back.
    const mock = getLocalStorageMock();
    mock.getItem.mockImplementation((key) => {
      if (key === "portfolio-locale") return "en";
      return null;
    });
    vi.stubGlobal("localStorage", mock);

    render(
      <I18nProvider>
        <FallbackTest />
      </I18nProvider>,
    );
    // After mount: locale is 'en', but navbar.toggleLabelEs.es exists → fallback
    expect(screen.getByTestId("fallback")).toHaveTextContent("Cambiar idioma a inglés");
  });
});

// ─── 5.18: Returns literal key when neither locale matches
describe("t() — literal key fallback", () => {
  beforeEach(() => {
    const mock = getLocalStorageMock();
    vi.stubGlobal("localStorage", mock);
  });

  it("returns the literal key when neither locale has a match", () => {
    render(
      <I18nProvider>
        <TestConsumer />
      </I18nProvider>,
    );
    expect(screen.getByTestId("missing-text")).toHaveTextContent("does.not.exist");
  });
});

// ─── 5.21: Toggle switches all visible Navbar text ──────
describe("Navbar — language toggle", () => {
  beforeEach(() => {
    const mock = getLocalStorageMock();
    vi.stubGlobal("localStorage", mock);
  });

  it("switches all visible Navbar links from ES to EN on toggle", () => {
    render(
      <I18nProvider>
        <Navbar />
      </I18nProvider>,
    );

    // Initially ES — text appears twice (desktop + mobile)
    expect(screen.getAllByText("Inicio")).toHaveLength(2);
    expect(screen.getAllByText("Tecnologías")).toHaveLength(2);
    expect(screen.getAllByText("Proyectos")).toHaveLength(2);
    expect(screen.getAllByText("Trayectoria")).toHaveLength(2);
    expect(screen.getAllByText("Contacto")).toHaveLength(2);

    // Toggle
    const toggle = screen.getByRole("button", { name: /cambiar idioma a inglés/i });
    fireEvent.click(toggle);

    // Now EN
    expect(screen.getAllByText("Home")).toHaveLength(2);
    expect(screen.getAllByText("Technologies")).toHaveLength(2);
    expect(screen.getAllByText("Projects")).toHaveLength(2);
    expect(screen.getAllByText("Timeline")).toHaveLength(2);
    expect(screen.getAllByText("Contact")).toHaveLength(2);
  });
});

// ─── 5.22: Toggle updates <html lang> attribute ─────────
describe("Navbar — html lang sync", () => {
  beforeEach(() => {
    const mock = getLocalStorageMock();
    vi.stubGlobal("localStorage", mock);
  });

  it("updates <html lang> from 'es' to 'en' on toggle", () => {
    document.documentElement.lang = "es";

    render(
      <I18nProvider>
        <Navbar />
      </I18nProvider>,
    );

    // Initial lang is es (from provider mount)
    const toggle = screen.getByRole("button", { name: /cambiar idioma a/i });
    fireEvent.click(toggle);

    expect(document.documentElement.lang).toBe("en");
  });

  it("updates <html lang> from 'en' to 'es' on toggle", () => {
    document.documentElement.lang = "en";

    // Mock localStorage with 'en' preference
    const mock = getLocalStorageMock();
    mock.getItem.mockImplementation((key) => {
      if (key === "portfolio-locale") return "en";
      return null;
    });
    vi.stubGlobal("localStorage", mock);

    render(
      <I18nProvider>
        <Navbar />
      </I18nProvider>,
    );

    // After mount, locale is en — toggle to es
    const toggle = screen.getByRole("button", { name: /switch language to spanish/i });
    fireEvent.click(toggle);

    expect(document.documentElement.lang).toBe("es");
  });
});

// ─── 5.23: Toggle has correct aria-label per locale ─────
describe("Navbar — toggle aria-label", () => {
  beforeEach(() => {
    const mock = getLocalStorageMock();
    vi.stubGlobal("localStorage", mock);
  });

  it("shows 'EN' label and correct aria-label when locale is es", () => {
    render(
      <I18nProvider>
        <Navbar />
      </I18nProvider>,
    );

    const toggle = screen.getByRole("button", { name: "Cambiar idioma a inglés" });
    expect(toggle).toBeInTheDocument();
    expect(toggle).toHaveTextContent("EN");
  });

  it("shows 'ES' label and correct aria-label when locale is en", () => {
    const mock = getLocalStorageMock();
    mock.getItem.mockImplementation((key) => {
      if (key === "portfolio-locale") return "en";
      return null;
    });
    vi.stubGlobal("localStorage", mock);

    render(
      <I18nProvider>
        <Navbar />
      </I18nProvider>,
    );

    const toggle = screen.getByRole("button", { name: "Switch language to Spanish" });
    expect(toggle).toBeInTheDocument();
    expect(toggle).toHaveTextContent("ES");
  });
});
