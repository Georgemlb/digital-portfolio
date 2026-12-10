"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileDown, Menu, Moon, Search, Sun, X } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 36);

      if (pathname !== "/") {
        setActiveSection(null);
        return;
      }

      if (scrollY < 160) {
        setActiveSection(null);
        return;
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveSection("contact");
        return;
      }

      const probeY = scrollY + 150;
      let current: string | null = null;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= probeY) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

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
          className={`mx-auto flex items-center justify-between gap-2 transition-all duration-300 ${
            scrolled
              ? "h-14 max-w-4xl rounded-full border border-subtle-strong bg-card/90 px-3.5 shadow-lg backdrop-blur-xl sm:px-5"
              : "h-16 max-w-6xl border-b border-subtle bg-canvas/90 px-4 backdrop-blur-md sm:px-6 lg:px-8"
          }`}
        >
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="group inline-flex min-h-10 shrink-0 items-center gap-2.5 whitespace-nowrap font-medium tracking-tight text-fg"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-lg border border-subtle bg-card text-fg transition-colors group-hover:border-accent/50">
              <BrandMark className="size-[22px] transition-transform duration-200 group-hover:scale-105" />
            </span>
            <span className="text-sm font-semibold">{profile.name}</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {navLinks.map((link) => {
              const isActive = displayedActiveSection === link.id;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex min-h-9 items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-xs transition-colors ${
                    isActive
                      ? "border border-accent/30 bg-accent-soft text-fg"
                      : "border border-transparent text-muted hover:text-fg"
                  }`}
                >
                  <span className="text-accent">{link.num}</span>
                  <span className="text-subtle-strong">{"//"}</span>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommandPalette();
              }}
              aria-label="Open command palette"
              className={`inline-flex h-10 items-center gap-2 whitespace-nowrap border border-subtle bg-card px-2.5 text-xs font-medium text-muted transition-colors hover:border-accent/50 hover:text-fg sm:px-3 ${
                scrolled ? "rounded-full" : "rounded-xl"
              }`}
            >
              <Search className="size-4 text-accent" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded bg-card-elevated px-1.5 py-0.5 font-mono text-[10px] text-fg lg:inline">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => toggleColorScheme()}
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : theme === "light"
                    ? "Switch to dark mode"
                    : "Toggle color scheme"
              }
              className={`inline-flex size-10 items-center justify-center border border-subtle bg-card text-muted transition-colors hover:border-accent/50 hover:text-fg ${
                scrolled ? "rounded-full" : "rounded-xl"
              }`}
            >
              {theme === "dark" ? (
                <Sun className="size-4" aria-hidden="true" />
              ) : theme === "light" ? (
                <Moon className="size-4" aria-hidden="true" />
              ) : (
                <span className="size-4 rounded-full border border-current opacity-60" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex size-10 items-center justify-center border border-subtle bg-card text-fg transition-colors hover:border-accent/50 md:hidden ${
                scrolled ? "rounded-full" : "rounded-xl"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="mx-auto mt-2 max-w-4xl rounded-2xl border border-subtle-strong bg-card p-3 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const isActive = displayedActiveSection === link.id;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-11 items-center gap-2 rounded-xl px-3 py-2 font-mono text-sm transition-colors ${
                      isActive
                        ? "bg-accent-soft text-fg font-semibold"
                        : "text-muted hover:bg-card-elevated hover:text-fg"
                    }`}
                  >
                    <span className="text-accent">{link.num}</span>
                    <span className="text-subtle-strong">{"//"}</span>
                    <span>{link.label}</span>
                  </Link>
                );
              })}

              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-1 flex min-h-11 items-center gap-2 rounded-xl border border-subtle bg-card-elevated px-3 py-2 text-sm font-medium text-fg transition-colors hover:border-subtle-strong"
                >
                  <FileDown className="size-4 text-accent" aria-hidden="true" />
                  <span>Resume PDF</span>
                </a>
              )}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
