"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { MotionConfig } from "motion/react";
import { SiteHeader } from "@/components/site-header";
import { CommandPalette } from "@/components/command-palette";
import { AmbientCanvas } from "@/components/ambient-canvas";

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
  const [openSignal, setOpenSignal] = useState(0);

  const openCommandPalette = useCallback(() => {
    setOpenSignal((prev) => prev + 1);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <CommandPaletteContext.Provider value={{ openCommandPalette }}>
        <AmbientCanvas />
        <SiteHeader onOpenCommandPalette={openCommandPalette} />
        <main className="flex-1">{children}</main>
        <CommandPalette openSignal={openSignal} />
      </CommandPaletteContext.Provider>
    </MotionConfig>
  );
}
