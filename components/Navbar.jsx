"use client";
import { useState, useCallback } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import styles from "./Navbar.module.css";

const sections = [
  { id: "hero", label: "Inicio" },
  { id: "tech", label: "Tecnologías" },
  { id: "projects", label: "Proyectos" },
  { id: "details", label: "Detalles" },
  { id: "contact", label: "Contacto" },
];

export default function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const activeSection = useScrollSpy(
    sections.map((s) => s.id),
    80
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMobileOpen(false);
    }
  }, []);

  return (
    <nav className={styles.navbar} id="navbar">
      <div className={styles.navbar__container}>
        {/* Logo */}
        <div className={styles.navbar__logo} onClick={() => scrollTo("hero")}>
          <span>&lt;</span>Dev<span> /&gt;</span>
        </div>

        {/* Desktop Links */}
        <div className={styles.navbar__links}>
          {sections.map((section) => (
            <a
              key={section.id}
              className={`${styles.navbar__link} ${
                activeSection === section.id ? styles["navbar__link--active"] : ""
              }`}
              onClick={() => scrollTo(section.id)}
              role="button"
              tabIndex={0}
            >
              {section.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className={styles.navbar__actions}>
          {mounted && (
            <button
              className={styles.navbar__theme_toggle || styles["navbar__theme-toggle"]}
              onClick={toggleTheme}
              aria-label="Toggle theme"
              style={{
                width: 38,
                height: 38,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "var(--radius-md)",
                transition: "all var(--transition-fast)",
                color: "var(--text-secondary)",
              }}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}

          {/* Mobile toggle */}
          <button
            className={styles["navbar__mobile-btn"]}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`${styles["navbar__mobile-menu"]} ${
          mobileOpen ? styles["navbar__mobile-menu--open"] : ""
        }`}
      >
        {sections.map((section) => (
          <a
            key={section.id}
            className={`${styles["navbar__mobile-link"]} ${
              activeSection === section.id ? styles["navbar__mobile-link--active"] : ""
            }`}
            onClick={() => scrollTo(section.id)}
            role="button"
            tabIndex={0}
          >
            {section.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
