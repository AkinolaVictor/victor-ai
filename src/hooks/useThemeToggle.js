// useThemeToggle — hydration-safe theme manager.
// Priority: localStorage "theme" → prefers-color-scheme → "dark".
// Writes `dark` or `light` to <html> and persists choice.

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "theme";

function readInitial() {
  if (typeof window === "undefined") return "dark";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    /* ignore — Safari private mode etc. */
  }
  const prefersLight =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: light)").matches;
  return prefersLight ? "light" : "dark";
}

function applyTheme(theme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(theme);
  root.style.colorScheme = theme;
}

export default function useThemeToggle() {
  // Render neutral on server + first client paint to avoid hydration mismatch.
  const [theme, setTheme] = useState("dark");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const initial = readInitial();
    setTheme(initial);
    applyTheme(initial);
    setHydrated(true);
  }, []);

  const toggle = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  // Until we hydrate, render neutral UI (no sun/moon flash).
  return { theme, toggle, hydrated };
}
