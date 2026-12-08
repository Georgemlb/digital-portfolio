"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  FolderKanban,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  User,
  X,
} from "lucide-react";
import { profile, projects } from "@/data/portfolio";
import { toggleColorScheme, useResolvedTheme } from "@/lib/theme";

type CommandAction =
  | { type: "route"; path: string }
  | { type: "external"; url: string }
  | { type: "copy-email" }
  | { type: "toggle-theme" };

interface CommandItem {
  id: string;
  group: "Navigation" | "Projects" | "Quick Actions";
  label: string;
  hint: string;
  keywords: string;
  icon: React.ReactNode;
  action: CommandAction;
}

interface CommandPaletteProps {
  openSignal: number;
}

export function CommandPalette({ openSignal }: CommandPaletteProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const theme = useResolvedTheme();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const closeDialog = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, []);

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    setQuery("");
    setActiveIndex(0);
    if (!dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  };

  useEffect(() => {
    if (openSignal > 0) {
      openDialog();
    }
  }, [openSignal]);

  // Ensure dialog closes after client-side route transitions
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        const dialog = dialogRef.current;
        if (dialog?.open) {
          dialog.close();
        } else {
          openDialog();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Modern Web Guidance light-dismiss fallback for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      dialog.returnValue = "";
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-home",
        group: "Navigation",
        label: "Home & 3D Architecture",
        hint: "Top",
        keywords: "home hero 3d cube architecture",
        icon: <Terminal className="size-4" />,
        action: { type: "route", path: "/" },
      },
      {
        id: "nav-stack",
        group: "Navigation",
        label: "Tech Stack Layers",
        hint: "#stack",
        keywords: "stack skills frontend backend database",
        icon: <Layers className="size-4" />,
        action: { type: "route", path: "/#stack" },
      },
      {
        id: "nav-projects",
        group: "Navigation",
        label: "Featured Projects",
        hint: "#projects",
        keywords: "projects work case studies",
        icon: <FolderKanban className="size-4" />,
        action: { type: "route", path: "/#projects" },
      },
      {
        id: "nav-experience",
        group: "Navigation",
        label: "Experience & Education",
        hint: "#experience",
        keywords: "experience timeline background education",
        icon: <User className="size-4" />,
        action: { type: "route", path: "/#experience" },
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Contact & Socials",
        hint: "#contact",
        keywords: "contact email github linkedin",
        icon: <Mail className="size-4" />,
        action: { type: "route", path: "/#contact" },
      },
    ];

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: "Projects",
      label: project.title,
      hint: project.status,
      keywords: `${project.title} ${project.tagline} ${project.stack.join(" ")}`,
      icon: <ArrowUpRight className="size-4" />,
      action: { type: "route", path: `/projects/${project.slug}` },
    }));

    const actionItems: CommandItem[] = [
      {
        id: "action-copy-email",
        group: "Quick Actions",
        label: copied ? `Copied ${profile.email}` : `Copy Email (${profile.email})`,
        hint: "Clipboard",
        keywords: "copy email mail contact",
        icon: copied ? (
          <Check className="size-4 text-accent-emerald" />
        ) : (
          <Copy className="size-4" />
        ),
        action: { type: "copy-email" },
      },
      {
        id: "action-theme",
        group: "Quick Actions",
        label:
          theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Theme",
        keywords: "theme dark light mode appearance",
        icon:
          theme === "dark" ? (
            <Sun className="size-4" />
          ) : (
            <Moon className="size-4" />
          ),
        action: { type: "toggle-theme" },
      },
      {
        id: "action-resume",
        group: "Quick Actions",
        label: "Open / Download Resume PDF",
        hint: "PDF",
        keywords: "resume cv pdf download",
        icon: <FileDown className="size-4" />,
        action: { type: "external", url: profile.resumeUrl },
      },
      ...profile.socials.slice(0, 2).map((social) => ({
        id: `action-social-${social.label.toLowerCase()}`,
        group: "Quick Actions" as const,
        label: `Open ${social.label}`,
        hint: social.handle,
        keywords: `${social.label} ${social.handle} social`,
        icon: <ArrowUpRight className="size-4" />,
        action: { type: "external" as const, url: social.href },
      })),
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [copied, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const clampedIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const executeItem = useCallback(
    async (item: CommandItem) => {
      const closePalette = () => {
        const el = document.getElementById("command-palette");
        if (el instanceof HTMLDialogElement && el.open) {
          el.close();
        }
      };

      switch (item.action.type) {
        case "route":
          closePalette();
          router.push(item.action.path);
          break;
        case "external":
          closePalette();
          window.open(item.action.url, "_blank", "noopener,noreferrer");
          break;
        case "copy-email":
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
          } catch {
            window.location.assign(`mailto:${profile.email}`);
          }
          break;
        case "toggle-theme":
          toggleColorScheme();
          break;
      }
    },
    [router]
  );

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target = filtered[clampedIndex];
      if (target) {
        if (target.action.type === "route" || target.action.type === "external") {
          dialogRef.current?.close();
        }
        void executeItem(target);
      }
    }
  };

  const groups: CommandItem["group"][] = [
    "Navigation",
    "Projects",
    "Quick Actions",
  ];

  return (
    <dialog
      ref={dialogRef}
      id="command-palette"
      aria-labelledby="cmd-palette-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[min(92vw,36rem)] rounded-2xl border border-subtle-strong bg-card p-0 text-fg shadow-2xl"
    >
      <h1 id="cmd-palette-title" className="sr-only">
        Command Palette
      </h1>

      <div className="flex items-center gap-3 border-b border-subtle px-4 py-3">
        <Search className="size-4 shrink-0 text-muted" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={handleInputKeyDown}
          placeholder="Search projects, sections, or actions..."
          aria-label="Search commands"
          className="w-full bg-transparent text-sm text-fg placeholder:text-muted focus:outline-none"
        />
        <button
          type="button"
          onClick={closeDialog}
          aria-label="Close command palette"
          className="inline-flex size-7 items-center justify-center rounded-lg border border-subtle text-muted transition-colors hover:border-subtle-strong hover:text-fg"
        >
          <X className="size-3.5" />
        </button>
      </div>

      <div className="max-h-[min(60vh,24rem)] overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <p className="px-3 py-8 text-center text-sm text-muted">
            No matching commands for &ldquo;{query}&rdquo;.
          </p>
        ) : (
          groups.map((groupName) => {
            const groupItems = filtered.filter((item) => item.group === groupName);
            if (groupItems.length === 0) return null;

            return (
              <div key={groupName} className="mb-2 last:mb-0">
                <div className="px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  {groupName}
                </div>
                <div className="space-y-0.5">
                  {groupItems.map((item) => {
                    const flatIdx = filtered.indexOf(item);
                    const isActive = flatIdx === clampedIndex;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onMouseEnter={() => setActiveIndex(flatIdx)}
                        onClick={() => void executeItem(item)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          isActive
                            ? "bg-card-elevated text-fg"
                            : "text-muted hover:bg-card-elevated hover:text-fg"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="text-muted">{item.icon}</span>
                          <span className="font-medium text-fg">{item.label}</span>
                        </span>
                        <span className="font-mono text-xs text-muted">
                          {item.hint}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="flex items-center justify-between border-t border-subtle px-4 py-2 font-mono text-[11px] text-muted">
        <span>↑↓ Navigate · ↵ Select</span>
        <span>Esc to close</span>
      </div>
    </dialog>
  );
}
