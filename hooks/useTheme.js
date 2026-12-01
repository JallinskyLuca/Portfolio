"use client";
import { useState, useEffect, useCallback } from "react";

export function useTheme() {
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    let stored;
    try { stored = localStorage.getItem("portfolio-theme"); } catch { /* Storage can be blocked. */ }
    const initial = stored === "dark" || stored === "light" ? stored
      : window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const toggleTheme = useCallback(() => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("portfolio-theme", next); } catch { /* Keep the in-memory preference. */ }
  }, [theme]);

  return { theme, toggleTheme, mounted };
}
