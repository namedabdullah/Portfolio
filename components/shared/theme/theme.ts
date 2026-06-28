"use client";

import { useCallback, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const EVENT = "themechange";

/** Read the active theme from the class the no-flash script set on <html>. */
function getSnapshot(): Theme {
  return document.documentElement.classList.contains("light") ? "light" : "dark";
}

/** Server render defaults to dark (matches the CSS default). */
function getServerSnapshot(): Theme {
  return "dark";
}

function subscribe(callback: () => void) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

/** Apply a theme: swap the <html> class, persist it, and notify subscribers. */
export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Ignore storage failures (private mode, etc.) — the class still applies.
  }

  const apply = () => {
    const el = document.documentElement;
    el.classList.remove("light", "dark");
    el.classList.add(theme);
    window.dispatchEvent(new Event(EVENT));
  };

  const doc = document as Document & {
    startViewTransition?: (callback: () => void) => void;
  };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // One composited full-page crossfade where supported; instant otherwise.
  if (doc.startViewTransition && !reduced) {
    doc.startViewTransition(apply);
  } else {
    apply();
  }
}

/** Subscribe to the current theme and get a toggle helper. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const toggle = useCallback(
    () => setTheme(theme === "dark" ? "light" : "dark"),
    [theme],
  );
  return { theme, toggle, setTheme };
}
