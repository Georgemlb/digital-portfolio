"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { SiteHeader } from "@/components/site-header";

const CommandPalette = dynamic(
  () =>
    import("@/components/command-palette").then((m) => m.CommandPalette),
  { ssr: false }
);

interface CommandPaletteContextValue {
  openCommandPalette: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue>({
  openCommandPalette: () => {},
});

export function useCommandPalette() {
  return useContext(CommandPaletteContext);
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [hasOpenedPalette, setHasOpenedPalette] = useState(false);
  const [openSignal, setOpenSignal] = useState(0);

  const openCommandPalette = useCallback(() => {
    setHasOpenedPalette(true);
    setOpenSignal((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        const dialog = document.getElementById("command-palette");
        if (dialog instanceof HTMLDialogElement && dialog.open) {
          dialog.close();
        } else {
          openCommandPalette();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openCommandPalette]);

  return (
    <CommandPaletteContext.Provider value={{ openCommandPalette }}>
      <div
        aria-hidden="true"
        className="page-backdrop pointer-events-none fixed inset-0 -z-10"
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-accent-vivid focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#14110f] focus:shadow-lg"
      >
        Skip to main content
      </a>
      <SiteHeader onOpenCommandPalette={openCommandPalette} />
      <main id="main-content" className="flex flex-1 flex-col">
        {children}
      </main>
      {hasOpenedPalette && <CommandPalette openSignal={openSignal} />}
    </CommandPaletteContext.Provider>
  );
}
