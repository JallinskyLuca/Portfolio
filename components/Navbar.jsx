"use client";
import { useEffect, useRef, useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useI18n } from "@/context/I18nProvider";
import styles from "./Navbar.module.css";

const sectionIds = ["hero", "projects", "ai", "tech", "process", "timeline", "contact"];

const navKeys = {
  hero: "navbar.home",
  tech: "navbar.tech",
  projects: "navbar.projects",
  ai: "navbar.ai",
  timeline: "navbar.timeline",
  contact: "navbar.contact",
  process: "v11.process.nav",
};

export default function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const { locale, setLocale, t } = useI18n();
  const activeSection = useScrollSpy(sectionIds, 80);
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleRef = useRef(null);
  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileOpen]);

  return (
    <nav className={styles.navbar} id="navbar">
      <div className={styles.navbar__container}>
        {/* Logo */}
        <a href="#hero" className={styles.navbar__logo} aria-label={t("navbar.home")}>
          <span>&lt;</span>Dev<span> /&gt;</span>
        </a>

        {/* Desktop Links */}
        <div className={styles.navbar__links}>
          {sectionIds.map((id) => (
            <a
              key={id}
              className={`${styles.navbar__link} ${
                activeSection === id ? styles["navbar__link--active"] : ""
              }`}
              href={`#${id}`}
            >
              {t(navKeys[id])}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className={styles.navbar__actions}>
          {mounted && (
            <button
              className={styles["navbar__theme-toggle"]}
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}

          {/* Language toggle */}
          {mounted && (
            <button
              className={styles["navbar__toggle"]}
              onClick={() => setLocale(locale === "es" ? "en" : "es")}
              aria-label={locale === "es" ? t("navbar.toggleLabelEs") : t("navbar.toggleLabelEn")}
            >
              {locale === "es" ? "EN" : "ES"}
            </button>
          )}

          {/* Mobile toggle */}
          <button
            className={styles["navbar__mobile-btn"]}
            onClick={() => setMobileOpen(!mobileOpen)}
            ref={toggleRef}
            aria-label={t("v11.menu")}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-navigation"
        hidden={!mobileOpen}
        className={`${styles["navbar__mobile-menu"]} ${
          mobileOpen ? styles["navbar__mobile-menu--open"] : ""
        }`}
      >
        {sectionIds.map((id) => (
          <a
            key={id}
            className={`${styles["navbar__mobile-link"]} ${
              activeSection === id ? styles["navbar__mobile-link--active"] : ""
            }`}
            href={`#${id}`}
            onClick={() => setMobileOpen(false)}
          >
            {t(navKeys[id])}
          </a>
        ))}
      </div>
    </nav>
  );
}
