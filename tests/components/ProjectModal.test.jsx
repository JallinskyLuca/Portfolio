import { render, screen, fireEvent } from "@testing-library/react";
import { I18nProvider } from "@/context/I18nProvider";
import ProjectModal from "@/components/ProjectModal";

// ─── Mocks ──────────────────────────────────────────────

vi.mock("framer-motion", () => ({
  useReducedMotion: () => true,
  LayoutGroup: ({ children }) => children,
  motion: {
    div: "div",
  },
  AnimatePresence: ({ children }) => children,
}));

vi.mock("lucide-react", () => ({
  X: "svg",
  ExternalLink: "svg",
  Code: "svg",
  Target: "svg",
  CheckCircle2: "svg",
  BookOpen: "svg",
  ChevronLeft: "svg",
  ChevronRight: "svg",
}));

vi.mock("next/image", () => ({
  default: ({ src, alt, className, ...props }) => (
    <img src={src} alt={alt} className={className} {...props} />
  ),
}));

// ─── Helpers ────────────────────────────────────────────

function getLocalStorageMock() {
  let store = {};
  return {
    getItem: vi.fn((key) => store[key] ?? null),
    setItem: vi.fn((key, value) => {
      store[key] = value;
    }),
    removeItem: vi.fn((key) => {
      delete store[key];
    }),
    clear: vi.fn(() => {
      store = {};
    }),
  };
}

function renderWithI18n(ui) {
  const mock = getLocalStorageMock();
  vi.stubGlobal("localStorage", mock);
  return render(<I18nProvider>{ui}</I18nProvider>);
}

// ─── Fixtures ───────────────────────────────────────────

const projectWithMedia = {
  id: "test-project",
  title: "Test Project",
  shortDescription: "A test project with media",
  tags: ["React", "Node.js"],
  color: "#3b82f6",
  image: "/images/test.png",
  demoMedia: [
    { type: "image", src: "/images/test1.png", alt: "Screenshot one" },
    { type: "image", src: "/images/test2.png", alt: "Screenshot two" },
    { type: "image", src: "/images/test3.png", alt: "Screenshot three" },
  ],
};

const projectWithoutMedia = {
  id: "test-project-2",
  title: "Test Project 2",
  shortDescription: "A test project without media",
  tags: ["React"],
  color: "#8b5cf6",
  image: "/images/test2.png",
};

// ─── 6.8: No gallery when demoMedia absent ──────────────

describe("ProjectModal — Gallery (6.8)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders no gallery section when project has no demoMedia field", () => {
    renderWithI18n(
      <ProjectModal project={projectWithoutMedia} isOpen={true} onClose={vi.fn()} />,
    );
    // The "Galería" heading should not exist
    expect(screen.queryByText("Galería")).not.toBeInTheDocument();
    // No thumbnails should be rendered
    expect(screen.queryByAltText("Screenshot one")).not.toBeInTheDocument();
  });

  it("renders no gallery section when demoMedia is an empty array", () => {
    renderWithI18n(
      <ProjectModal
        project={{ ...projectWithoutMedia, demoMedia: [] }}
        isOpen={true}
        onClose={vi.fn()}
      />,
    );
    expect(screen.queryByText("Galería")).not.toBeInTheDocument();
  });
});

// ─── 6.9: Thumbnails render ─────────────────────────────

describe("ProjectModal — Gallery (6.9)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the gallery heading and correct number of thumbnails", () => {
    renderWithI18n(
      <ProjectModal project={projectWithMedia} isOpen={true} onClose={vi.fn()} />,
    );
    expect(screen.getByText("Galería")).toBeInTheDocument();
    expect(screen.getByAltText("Screenshot one")).toBeInTheDocument();
    expect(screen.getByAltText("Screenshot two")).toBeInTheDocument();
    expect(screen.getByAltText("Screenshot three")).toBeInTheDocument();
  });
});

// ─── 6.10: Lightbox opens on click ──────────────────────

describe("ProjectModal — Lightbox (6.10)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("opens lightbox when clicking a thumbnail", () => {
    renderWithI18n(
      <ProjectModal project={projectWithMedia} isOpen={true} onClose={vi.fn()} />,
    );

    // Click the second thumbnail
    const thumbnails = screen.getAllByAltText("Screenshot two");
    fireEvent.click(thumbnails[0].closest("button"));

    // Lightbox should show the counter (specific to lightbox)
    expect(screen.getByText("2 / 3")).toBeInTheDocument();
  });
});

// ─── 6.11: Escape closes lightbox ───────────────────────

describe("ProjectModal — Lightbox (6.11)", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("closes lightbox on Escape key press", () => {
    renderWithI18n(
      <ProjectModal project={projectWithMedia} isOpen={true} onClose={vi.fn()} />,
    );

    // Open lightbox
    const thumbnails = screen.getAllByAltText("Screenshot one");
    fireEvent.click(thumbnails[0].closest("button"));
    expect(screen.getByText("1 / 3")).toBeInTheDocument();

    // Press Escape
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByText("1 / 3")).not.toBeInTheDocument();
  });
});
