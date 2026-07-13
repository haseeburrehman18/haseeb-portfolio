"use client";

import { ArrowUp, Download } from "lucide-react";
import { navItems, socialLinks } from "@/constants/nav";
import { siteConfig } from "@/constants/site";
import { cn } from "@/lib/utils";
import { RiReactjsLine } from "react-icons/ri";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-border/10">
      {/* faint aurora echo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(var(--primary)/0.18),transparent_60%)] blur-3xl"
      />

      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* brand */}
          <div className="max-w-sm">
            <a href="#hero" className="inline-flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground">
                <RiReactjsLine />
              </span>
              <span className="font-semibold">{siteConfig.name}</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {siteConfig.role} focused on {siteConfig.tagline.toLowerCase()}. Currently
              open to new opportunities.
            </p>
          </div>

          {/* nav */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-2.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* actions */}
          <div className="flex flex-col items-start gap-4">
            <a
              href={siteConfig.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border/15 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download className="size-4" /> Résumé
            </a>
            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="grid size-10 place-items-center rounded-full border border-border/12 text-foreground/80 transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/10 pt-6 sm:flex-row">
          <p className="font-mono text-xs text-muted">
            © {year} {siteConfig.name}. Built with Next.js & Tailwind.
          </p>
          <button
            type="button"
            onClick={scrollTop}
            className={cn(
              "group inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-foreground",
            )}
          >
            Back to top
            <span className="grid size-7 place-items-center rounded-full border border-border/12 transition-transform group-hover:-translate-y-0.5">
              <ArrowUp className="size-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
