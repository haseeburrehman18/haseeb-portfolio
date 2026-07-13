"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
} from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { navItems } from "@/constants/nav";
import { siteConfig } from "@/constants/site";
import { cn } from "@/lib/utils";

interface Command {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Links";
  icon: ReactNode;
  keywords?: string;
  perform: () => void;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const { setTheme, resolvedTheme } = useTheme();

  const close = useCallback(() => setOpen(false), []);

  const go = useCallback(
    (hash: string) => {
      close();
      const el = document.getElementById(hash);
      el?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", `#${hash}`);
    },
    [close],
  );

  const commands: Command[] = useMemo(() => {
    const nav: Command[] = navItems.map((item) => ({
      id: `nav-${item.href}`,
      label: `Go to ${item.label}`,
      group: "Navigate",
      icon: <ArrowRight className="size-4" />,
      keywords: item.tag,
      perform: () => go(item.href.slice(1)),
    }));

    const actions: Command[] = [
      {
        id: "theme",
        label: resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        group: "Actions",
        icon: resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />,
        keywords: "theme dark light mode toggle",
        perform: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          close();
        },
      },
      {
        id: "resume",
        label: "Download résumé",
        group: "Actions",
        icon: <Download className="size-4" />,
        keywords: "cv pdf",
        perform: () => {
          const a = document.createElement("a");
          a.href = siteConfig.resumeUrl;
          a.download = "";
          a.click();
          close();
        },
      },
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        icon: <Copy className="size-4" />,
        keywords: "mail contact",
        perform: () => {
          navigator.clipboard?.writeText(siteConfig.email).catch(() => {});
          close();
        },
      },
    ];

    const links: Command[] = [
      {
        id: "github",
        label: "Open GitHub",
        group: "Links",
        icon: <Github className="size-4" />,
        perform: () => {
          window.open(siteConfig.socials.github, "_blank", "noreferrer");
          close();
        },
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        group: "Links",
        icon: <Linkedin className="size-4" />,
        perform: () => {
          window.open(siteConfig.socials.linkedin, "_blank", "noreferrer");
          close();
        },
      },
      {
        id: "email",
        label: "Send an email",
        group: "Links",
        icon: <Mail className="size-4" />,
        perform: () => {
          window.location.href = `mailto:${siteConfig.email}`;
          close();
        },
      },
    ];

    return [...nav, ...actions, ...links];
  }, [go, close, setTheme, resolvedTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.keywords ?? ""}`.toLowerCase().includes(q),
    );
  }, [commands, query]);

  // Global open shortcut + custom event from the navbar trigger.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("command-palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("command-palette:open", onOpen);
    };
  }, []);

  // Focus management + scroll lock while open.
  useEffect(() => {
    if (!open) return;
    restoreFocus.current = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setQuery("");
    setActiveIndex(0);
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => {
      document.body.style.overflow = prev;
      cancelAnimationFrame(raf);
      restoreFocus.current?.focus?.();
    };
  }, [open]);

  useEffect(() => setActiveIndex(0), [query]);

  const onKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[activeIndex]?.perform();
    }
  };

  let runningIndex = -1;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-start justify-center p-4 pt-[12vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onKeyDown={onKeyDown}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="absolute inset-0 bg-background/70 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="glass relative z-10 w-full max-w-xl overflow-hidden rounded-3xl shadow-soft"
          >
            <div className="flex items-center gap-3 border-b border-border/10 px-4">
              <Search className="size-4 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                className="h-14 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
              />
              <kbd className="hidden rounded border border-border/15 px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
                ESC
              </kbd>
            </div>

            <ul className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center text-sm text-muted">
                  No matching commands.
                </li>
              )}
              {(["Navigate", "Actions", "Links"] as const).map((group) => {
                const groupItems = filtered.filter((c) => c.group === group);
                if (groupItems.length === 0) return null;
                return (
                  <li key={group} className="mb-1">
                    <p className="px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                      {group}
                    </p>
                    <ul>
                      {groupItems.map((cmd) => {
                        runningIndex += 1;
                        const index = runningIndex;
                        const isActive = index === activeIndex;
                        return (
                          <li key={cmd.id}>
                            <button
                              type="button"
                              onMouseMove={() => setActiveIndex(index)}
                              onClick={() => cmd.perform()}
                              className={cn(
                                "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                                isActive ? "bg-primary/15 text-foreground" : "text-muted-foreground",
                              )}
                            >
                              <span className={cn("shrink-0", isActive ? "text-primary" : "text-muted")}>
                                {cmd.icon}
                              </span>
                              {cmd.label}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
