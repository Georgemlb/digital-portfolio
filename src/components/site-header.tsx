"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { Moon, Sun, Terminal } from "lucide-react";
import { profile } from "@/data/portfolio";
import { toggleColorScheme, useResolvedTheme } from "@/lib/theme";
import { ScrollProgress } from "@/components/scroll-progress";
import { BrandMark } from "@/components/brand-mark";

interface SiteHeaderProps {
  onOpenCommandPalette: () => void;
}

const navLinks = [
  { id: "projects", href: "/#projects", num: "01", label: "work" },
  { id: "stack", href: "/#stack", num: "02", label: "stack" },
  { id: "experience", href: "/#experience", num: "03", label: "exp" },
  { id: "contact", href: "/#contact", num: "04", label: "contact" },
];

export function SiteHeader({ onOpenCommandPalette }: SiteHeaderProps) {
  const pathname = usePathname();
  const theme = useResolvedTheme();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      if (pathname !== "/") return;
      if (window.scrollY < 180) {
        setActiveSection(null);
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveSection("contact");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const elements = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 180) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const displayedActiveSection = pathname === "/" ? activeSection : null;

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
            <span className="inline-flex size-8 items-center justify-center rounded-lg border border-subtle bg-card text-fg transition-colors group-hover:border-accent/50">
              <BrandMark className="size-[22px] transition-transform duration-200 group-hover:scale-105" />
            </span>
            <span className="text-sm font-semibold">{profile.name}</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-2 md:flex"
          >
            {navLinks.map((link) => {
              const isActive = displayedActiveSection === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`group relative inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-xs transition-colors ${
                    isActive ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full border border-accent/30 bg-accent-soft"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 text-accent">{link.num}</span>
                  <span className="relative z-10 text-subtle-strong">
                    {"//"}
                  </span>
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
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
