"use client";

import Link from "next/link";
import { Command, Moon, Sun } from "lucide-react";
import { profile } from "@/data/portfolio";
import { toggleColorScheme, useResolvedTheme } from "@/lib/theme";
import { ScrollProgress } from "@/components/scroll-progress";

interface SiteHeaderProps {
  onOpenCommandPalette: () => void;
}

const navLinks = [
  { href: "/#projects", label: "Projects" },
  { href: "/#stack", label: "Stack" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader({ onOpenCommandPalette }: SiteHeaderProps) {
  const theme = useResolvedTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-subtle bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 font-medium tracking-tight text-fg"
        >
          <span className="relative inline-flex size-8 items-center justify-center rounded-lg border border-subtle bg-card font-mono text-xs font-semibold text-fg transition-colors group-hover:border-accent/50">
            {profile.monogram}
            <span
              className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-accent-vivid ring-2 ring-canvas"
              aria-hidden="true"
            />
          </span>
          <span className="text-sm font-semibold">{profile.name}</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted transition-colors hover:text-fg"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open command palette"
            className="inline-flex items-center gap-2 rounded-xl border border-subtle bg-card px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg"
          >
            <Command className="size-3.5 text-accent" aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="rounded bg-card-elevated px-1.5 py-0.5 font-mono text-[10px] text-fg">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => toggleColorScheme()}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="inline-flex size-9 items-center justify-center rounded-xl border border-subtle bg-card text-muted transition-colors hover:border-accent/50 hover:text-fg"
          >
            {theme === "dark" ? (
              <Sun className="size-4" aria-hidden="true" />
            ) : (
              <Moon className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <ScrollProgress />
    </header>
  );
}
