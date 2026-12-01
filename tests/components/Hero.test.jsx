import { render, screen } from "@testing-library/react";
import { I18nProvider } from "@/context/I18nProvider";
import Hero from "@/components/Hero";

// Mock framer-motion to avoid animation API issues in jsdom
vi.mock("framer-motion", () => ({
  motion: {
    div: "div",
  },
  AnimatePresence: ({ children }) => children,
}));

// Mock shared icon components (rendered as plain SVG)
vi.mock("@/components/icons", () => ({
  LinkedinIcon: "svg",
  GithubIcon: "svg",
}));

// Mock lucide-react for Hero icons
vi.mock("lucide-react", () => ({
  FileDown: "svg",
  ArrowDown: "svg",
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

function renderWithI18n(ui) {
  const mock = getLocalStorageMock();
  vi.stubGlobal("localStorage", mock);
  return render(<I18nProvider>{ui}</I18nProvider>);
}

describe("Hero", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the name and tagline", () => {
    renderWithI18n(<Hero />);
    expect(screen.getByText("Luca Jallinsky.")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: /Desarrollo webs, sistemas y automatizaciones/ })).toBeInTheDocument();
  });

  it("renders LinkedIn and GitHub buttons", () => {
    renderWithI18n(<Hero />);
    expect(screen.getByText("LinkedIn")).toBeInTheDocument();
    expect(screen.getByText("GitHub")).toBeInTheDocument();
  });

  it("renders the available badge with translated text", () => {
    renderWithI18n(<Hero />);
    expect(screen.getByText(/Disponible para proyectos/)).toBeInTheDocument();
  });

  it("renders the download CV button with translated text", () => {
    renderWithI18n(<Hero />);
    expect(screen.getByText("Descargar CV")).toBeInTheDocument();
  });
});
