"use client";

import { useEffect, useState } from "react";

export type ColorScheme = "light" | "dark";
const STORAGE_KEY = "color-scheme";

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
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    if (meta?.content === "light" || meta?.content === "dark") {
      return meta.content;
    }
  }
  return getStoredScheme() ?? getSystemScheme();
}

function applyMetaContent(content: "light dark" | ColorScheme) {
  const meta = document.querySelector<HTMLMetaElement>(
    'meta[name="color-scheme"]'
  );
  if (meta) {
    meta.content = content;
  }
}

/**
 * Two-state theme toggle following Modern Web Guidance:
 * - Target is the opposite of the currently rendered scheme.
 * - If target matches the current OS preference, remove the stored override
 *   and set `<meta name="color-scheme">` back to "light dark".
 * - Otherwise store the explicit scheme and pin the `<meta>` tag.
 */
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
    applyMetaContent("light dark");
  } else {
    try {
      window.localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // Ignore storage restrictions
    }
    applyMetaContent(target);
  }

  return target;
}

export function useResolvedTheme(): ColorScheme {
  const [theme, setTheme] = useState<ColorScheme>("dark");

  useEffect(() => {
    const sync = () => {
      setTheme(getResolvedTheme());
    };

    sync();

    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    const observer = meta
      ? new MutationObserver(sync)
      : null;

    if (meta && observer) {
      observer.observe(meta, {
        attributes: true,
        attributeFilter: ["content"],
      });
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    mediaQuery.addEventListener("change", sync);

    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        const stored = getStoredScheme();
        applyMetaContent(stored ?? "light dark");
        sync();
      }
    };
    window.addEventListener("storage", onStorage);

    return () => {
      observer?.disconnect();
      mediaQuery.removeEventListener("change", sync);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return theme;
}
