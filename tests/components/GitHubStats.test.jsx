import { render, screen, waitFor } from "@testing-library/react";
import { I18nProvider } from "@/context/I18nProvider";
import GitHubStats from "@/components/GitHubStats";

// Mock framer-motion — same pattern as Hero.test.jsx
vi.mock("framer-motion", () => ({
  motion: {
    div: "div",
  },
  AnimatePresence: ({ children }) => children,
}));

// Mock lucide-react icons used by the component
vi.mock("lucide-react", () => ({
  ExternalLink: "svg",
  Star: "svg",
  GitFork: "svg",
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

const FIXTURE_REPOS = [
  {
    name: "portfolio",
    description: "Portfolio personal con Next.js",
    language: "JavaScript",
    stargazers_count: 12,
    forks_count: 3,
    html_url: "https://github.com/lucajallinsky/portfolio",
  },
  {
    name: "ecommerce-api",
    description: "API REST para tienda online",
    language: "TypeScript",
    stargazers_count: 8,
    forks_count: 1,
    html_url: "https://github.com/lucajallinsky/ecommerce-api",
  },
  {
    name: "cli-tool",
    description: "Herramienta CLI para automatización",
    language: "Python",
    stargazers_count: 5,
    forks_count: 0,
    html_url: "https://github.com/lucajallinsky/cli-tool",
  },
  {
    name: "landing-page",
    description: "Landing page corporativa",
    language: "HTML",
    stargazers_count: 3,
    forks_count: 0,
    html_url: "https://github.com/lucajallinsky/landing-page",
  },
  {
    name: "design-system",
    description: "Componentes de UI reutilizables",
    language: "CSS",
    stargazers_count: 7,
    forks_count: 2,
    html_url: "https://github.com/lucajallinsky/design-system",
  },
  {
    name: "bash-utils",
    description: null,
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/lucajallinsky/bash-utils",
  },
];

describe("GitHubStats", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    // Default mock — stays pending for loading-state test
    globalThis.fetch = vi.fn().mockReturnValue(new Promise(() => {}));
  });

  // --- 4.5: Loading state ---
  it("renderiza 6 skeleton cards mientras carga", () => {
    renderWithI18n(<GitHubStats />);
    const skeletons = screen.getAllByTestId("skeleton-card");
    expect(skeletons).toHaveLength(6);
  });

  // --- 4.6: Error state ---
  it('renderiza fallback con link a GitHub cuando hay error de red', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error("Network failure"));

    renderWithI18n(<GitHubStats />);

    const error = await screen.findByTestId("error-fallback");
    expect(error).toBeInTheDocument();

    const link = error.querySelector("a");
    expect(link).toHaveAttribute(
      "href",
      "https://github.com/JallinskyLuca"
    );
    expect(link).toHaveTextContent(/Visitar perfil en GitHub/i);
  });

  it("renderiza mensaje de rate-limit para status 403", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 403,
    });

    renderWithI18n(<GitHubStats />);

    const error = await screen.findByTestId("error-fallback");
    expect(error).toHaveTextContent(/límite de github alcanzado/i);
  });

  it("renderiza mensaje de rate-limit para status 429", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
    });

    renderWithI18n(<GitHubStats />);

    const error = await screen.findByTestId("error-fallback");
    expect(error).toHaveTextContent(/límite de github alcanzado/i);
  });

  // --- 4.7: Success state ---
  it("renderiza tarjetas de repos con datos de fixture", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(FIXTURE_REPOS),
    });

    renderWithI18n(<GitHubStats />);

    // Wait for loading to finish and first repo to appear
    expect(await screen.findByText("portfolio")).toBeInTheDocument();
    expect(screen.getByText("ecommerce-api")).toBeInTheDocument();
    expect(screen.getByText("cli-tool")).toBeInTheDocument();

    // Verify language labels rendered
    expect(screen.getByText("JavaScript")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Python")).toBeInTheDocument();
    expect(screen.getByText("HTML")).toBeInTheDocument();
    expect(screen.getByText("CSS")).toBeInTheDocument();

    // Verify star and fork counts via testids
    const stars = screen.getAllByTestId("stars-count");
    expect(stars).toHaveLength(6);
    expect(stars[0]).toHaveTextContent("12");
    expect(stars[1]).toHaveTextContent("8");

    const forks = screen.getAllByTestId("forks-count");
    expect(forks).toHaveLength(6);
    expect(forks[0]).toHaveTextContent("3");

    // Verify repo with null description + null language still renders
    expect(screen.getByText("bash-utils")).toBeInTheDocument();
  });

  it("limpia skeletons al cargar datos", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(FIXTURE_REPOS),
    });

    renderWithI18n(<GitHubStats />);

    await waitFor(() => {
      expect(screen.queryByTestId("skeleton-card")).not.toBeInTheDocument();
    });
  });
});
