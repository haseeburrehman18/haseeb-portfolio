"use client";

import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, Search } from "lucide-react";
import { navItems, sectionIds } from "@/constants/nav";
import { siteConfig } from "@/constants/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrollState } from "@/hooks/use-scroll-state";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { MobileNav } from "@/components/layout/mobile-nav";
import { cn } from "@/lib/utils";
import { RiReactjsLine } from "react-icons/ri";

export function Navbar() {
  const scrolled = useScrollState(24);
  const activeId = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        {/* scroll progress line */}
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-primary via-accent to-secondary"
        />

        <div
          className={cn(
            "container-px mx-auto flex max-w-7xl items-center justify-between transition-all duration-300",
            scrolled ? "py-3" : "py-5",
          )}
        >
          <div
            className={cn(
              "flex w-full items-center justify-between rounded-full transition-all duration-300",
              scrolled ? "glass px-4 py-2 shadow-soft" : "px-1 py-1",
            )}
          >
            {/* brand */}
            <a
              href="#hero"
              className="group inline-flex items-center gap-2.5 rounded-full px-2 py-1"
              aria-label={`${siteConfig.name} — home`}
            >
              <span className="grid size-8 place-items-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground shadow-[0_6px_20px_-6px_rgb(var(--primary)/0.8)]">
                <RiReactjsLine />
              </span>
              <span className="hidden font-mono text-sm text-muted transition-colors group-hover:text-foreground sm:inline">
                Haseeb Ur Rehman
              </span>
            </a>

            {/* desktop nav */}
            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 lg:flex"
            >
              {navItems.map((item) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-foreground/[0.06]"
                      />
                    )}
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* right cluster */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                aria-label="Open command palette"
                onClick={() =>
                  window.dispatchEvent(new Event("command-palette:open"))
                }
                className="hidden items-center gap-2 rounded-full border border-border/10 px-2.5 py-1.5 text-muted transition-colors hover:text-foreground md:inline-flex"
              >
                <Search className="size-3.5" />
                <kbd className="font-mono text-[11px]">⌘K</kbd>
              </button>

              <ThemeToggle />

              <Magnetic className="hidden sm:block" strength={10}>
                <Button asChild variant="secondary" size="sm">
                  <a href={siteConfig.resumeUrl} download>
                    <Download className="size-4" />
                    <span className="hidden md:inline">Résumé</span>
                  </a>
                </Button>
              </Magnetic>

              <Magnetic className="hidden lg:block" strength={10}>
                <Button asChild variant="primary" size="sm">
                  <a href="#contact">Get in touch</a>
                </Button>
              </Magnetic>

              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Open menu"
                onClick={() => setMenuOpen(true)}
              >
                <Menu className="size-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <MobileNav
        open={menuOpen}
        activeId={activeId}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}
