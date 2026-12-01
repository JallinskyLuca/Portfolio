"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import translations from "@/data/translations";

const LOCALE_STORAGE_KEY = "portfolio-locale";
const DEFAULT_LOCALE = "es";

const I18nContext = createContext(null);

/**
 * Resolve a dot-path key against the translations object.
 * Returns: value[locale] ?? value["es"] ?? key (literal fallback)
 */
function resolveValue(key, locale) {
  const parts = key.split(".");
  let node = translations;

  for (const part of parts) {
    if (node == null || typeof node !== "object") return key;
    node = node[part];
  }

  if (node == null || typeof node !== "object") return key;

  const value = node[locale] ?? node["es"];
  return value ?? key;
}

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(DEFAULT_LOCALE);
  const [mounted, setMounted] = useState(false);

  // Read saved locale from localStorage on mount
  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (stored === "en" || stored === "es") {
        setLocaleState(stored);
        document.documentElement.lang = stored;
      } else {
        document.documentElement.lang = DEFAULT_LOCALE;
      }
    } catch {
      document.documentElement.lang = DEFAULT_LOCALE;
    }
  }, []);

  // Sync <html lang> whenever locale changes
  useEffect(() => {
    if (mounted) {
      document.documentElement.lang = locale;
    }
  }, [locale, mounted]);

  const setLocale = useCallback((next) => {
    if (next !== "es" && next !== "en") return;
    setLocaleState(next);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // localStorage unavailable — degrade gracefully
    }
    document.documentElement.lang = next;
  }, []);

  const t = useCallback(
    (key) => resolveValue(key, locale),
    [locale],
  );

  const value = { locale, setLocale, t };

  // Avoid hydration mismatch: render nothing (or children with defaults) until mounted
  // We return children with a default context so the tree still renders
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an <I18nProvider>");
  }
  return ctx;
}
