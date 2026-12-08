"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun, Terminal } from "lucide-react";
import { profile } from "@/data/portfolio";
import { toggleColorScheme, useResolvedTheme } from "@/lib/theme";
import { ScrollProgress } from "@/components/scroll-progress";

interface SiteHeaderProps {
  onOpenCommandPalette: () => void;
}

const navLinks = [
  { href: "/#projects", num: "01", label: "work" },
  { href: "/#stack", num: "02", label: "stack" },
  { href: "/#experience", num: "03", label: "exp" },
  { href: "/#contact", num: "04", label: "contact" },
];

export function SiteHeader({ onOpenCommandPalette }: SiteHeaderProps) {
  const theme = useResolvedTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <ScrollProgress />
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? "px-3 pt-3 sm:px-6" : ""
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "h-13 max-w-4xl rounded-full border border-subtle-strong bg-card/85 px-4 shadow-lg backdrop-blur-xl sm:px-5"
              : "h-16 max-w-6xl border-b border-subtle bg-canvas/85 px-4 backdrop-blur-md sm:px-6 lg:px-8"
          }`}
        >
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
            className="hidden items-center gap-5 md:flex"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-fg"
              >
                <span className="text-accent">{link.num}</span>
                <span className="text-subtle-strong">{"//"}</span>
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette and terminal"
              className={`inline-flex items-center gap-2 border border-subtle bg-card px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg ${
                scrolled ? "rounded-full" : "rounded-xl"
              }`}
            >
              <Terminal className="size-3.5 text-accent" aria-hidden="true" />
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
              className={`inline-flex size-9 items-center justify-center border border-subtle bg-card text-muted transition-colors hover:border-accent/50 hover:text-fg ${
                scrolled ? "rounded-full" : "rounded-xl"
              }`}
            >
              {theme === "dark" ? (
                <Sun className="size-4" aria-hidden="true" />
              ) : (
                <Moon className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
