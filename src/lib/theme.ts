"use client";

import { useSyncExternalStore } from "react";

export type ColorScheme = "light" | "dark";
const STORAGE_KEY = "color-scheme";
const THEME_CHANGE_EVENT = "theme-change";

function getSystemScheme(): ColorScheme {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getStoredScheme(): ColorScheme | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function getResolvedTheme(): ColorScheme {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset.theme;
    if (attr === "light" || attr === "dark") {
      return attr;
    }
  }
  return getStoredScheme() ?? getSystemScheme();
}

function applyDataTheme(scheme: ColorScheme | null) {
  if (typeof document === "undefined") return;
  if (scheme) {
    document.documentElement.dataset.theme = scheme;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

export function toggleColorScheme(): ColorScheme {
  const current = getResolvedTheme();
  const target: ColorScheme = current === "dark" ? "light" : "dark";
  const system = getSystemScheme();

  if (target === system) {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
    applyDataTheme(null);
  } else {
    try {
      window.localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // Ignore storage restrictions
    }
    applyDataTheme(target);
  }

  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  return target;
}

function subscribeTheme(callback: () => void): () => void {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      applyDataTheme(getStoredScheme());
      callback();
    }
  };

  window.addEventListener(THEME_CHANGE_EVENT, callback);
  window.addEventListener("storage", onStorage);
  mediaQuery.addEventListener("change", callback);

  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    window.removeEventListener("storage", onStorage);
    mediaQuery.removeEventListener("change", callback);
  };
}

export function useResolvedTheme(): ColorScheme | null {
  return useSyncExternalStore(
    subscribeTheme,
    () => getResolvedTheme(),
    () => null
  );
}
