import { render, screen } from "@testing-library/react";
import { I18nProvider } from "@/context/I18nProvider";
import Hero from "@/components/Hero";
import Contact from "@/components/Contact";

// ─── Shared Mocks ────────────────────────────────────────

vi.mock("framer-motion", () => ({
  motion: { div: "div" },
  AnimatePresence: ({ children }) => children,
}));

vi.mock("@/components/icons", () => ({
  LinkedinIcon: "svg",
  GithubIcon: "svg",
  InstagramIcon: "svg",
  WhatsAppIcon: "svg",
}));

vi.mock("lucide-react", () => ({
  FileDown: "svg",
  ArrowDown: "svg",
  Mail: "svg",
  Phone: "svg",
  MapPin: "svg",
  Send: "svg",
  Loader2: "svg",
  CheckCircle: "svg",
  AlertCircle: "svg",
}));

function getLocalStorageMock() {
  let store = {};
  return {
    getItem: vi.fn((key) => store[key] ?? null),
    setItem: vi.fn((key, value) => { store[key] = value; }),
    removeItem: vi.fn((key) => { delete store[key]; }),
    clear: vi.fn(() => { store = {}; }),
  };
}

function renderWithLocale(ui, locale = "es") {
  const mock = getLocalStorageMock();
  if (locale === "en") {
    mock.getItem.mockImplementation((key) => {
      if (key === "portfolio-locale") return "en";
      return null;
    });
  }
  vi.stubGlobal("localStorage", mock);
  return render(<I18nProvider>{ui}</I18nProvider>);
}

// ─── Helpers ─────────────────────────────────────────────
async function waitForMount() {
  // I18nProvider has useEffect on mount — wait a tick
  await new Promise((r) => setTimeout(r, 10));
}

// ─── Hero Integration Tests ──────────────────────────────

describe("Hero — text migration (i18n)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders ES badge text by default", async () => {
    renderWithLocale(<Hero />);
    await waitForMount();
    expect(screen.getByText("Disponible para proyectos y/o Trabajos")).toBeInTheDocument();
  });

  it("renders EN badge text when locale is en", async () => {
    renderWithLocale(<Hero />, "en");
    await waitForMount();
    expect(screen.getByText("Available for projects & work")).toBeInTheDocument();
  });

  it("renders ES bio text by default", async () => {
    renderWithLocale(<Hero />);
    await waitForMount();
    expect(screen.getByText(/Desarrollo sitios web para negocios/)).toBeInTheDocument();
  });

  it("renders EN bio text when locale is en", async () => {
    renderWithLocale(<Hero />, "en");
    await waitForMount();
    expect(screen.getByText(/Systems Engineering student at UTN/)).toBeInTheDocument();
  });

  it("renders ES download CV text by default", async () => {
    renderWithLocale(<Hero />);
    await waitForMount();
    expect(screen.getByText("Descargar CV")).toBeInTheDocument();
  });

  it("renders EN download CV text when locale is en", async () => {
    renderWithLocale(<Hero />, "en");
    await waitForMount();
    expect(screen.getByText("Download CV")).toBeInTheDocument();
  });

  it("renders hero title with name (typing effect is present)", async () => {
    renderWithLocale(<Hero />);
    await waitForMount();
    expect(screen.getByText("Luca Jallinsky.")).toBeInTheDocument();
  });
});

// ─── Contact Integration Tests ───────────────────────────

describe("Contact — text migration (i18n)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders ES section title by default", async () => {
    renderWithLocale(<Contact />);
    await waitForMount();
    expect(screen.getByText("Hablemos")).toBeInTheDocument();
  });

  it("renders EN section title when locale is en", async () => {
    renderWithLocale(<Contact />, "en");
    await waitForMount();
    expect(screen.getByText("Let's Talk")).toBeInTheDocument();
  });

  it("links to the same WhatsApp contact in both languages", async () => {
    const { unmount } = renderWithLocale(<Contact />);
    const href = screen.getByRole("link", { name: "Hablemos por WhatsApp" }).getAttribute("href");
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+$/);
    unmount();
    renderWithLocale(<Contact />, "en");
    expect(await screen.findByRole("link", { name: "Chat on WhatsApp" })).toHaveAttribute("href", href);
  });

  it("renders ES CTA text by default", async () => {
    renderWithLocale(<Contact />);
    await waitForMount();
    expect(screen.getByText(/¿Buscás incorporar/)).toBeInTheDocument();
  });

  it("renders EN CTA text when locale is en", async () => {
    renderWithLocale(<Contact />, "en");
    await waitForMount();
    expect(screen.getByText(/Looking to bring someone/)).toBeInTheDocument();
  });

  it("renders ES contact info labels by default", async () => {
    renderWithLocale(<Contact />);
    await waitForMount();
    expect(screen.getByText("Email")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Teléfono/ })).toHaveAttribute("href", "tel:+5491127835152");
    expect(screen.getByText(/Ubicación/)).toBeInTheDocument();
  });
});
