"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, X } from "lucide-react";
import { navItems, socialLinks } from "@/constants/nav";
import { siteConfig } from "@/constants/site";
import { Button } from "@/components/ui/button";
import { staggerContainer, fadeUp } from "@/animations/variants";

interface MobileNavProps {
  open: boolean;
  activeId: string;
  onClose: () => void;
}

export function MobileNav({ open, activeId, onClose }: MobileNavProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <button
            aria-label="Close menu"
            onClick={onClose}
            className="absolute inset-0 bg-background/60 backdrop-blur-sm"
          />

          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="glass absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm text-muted">{"// menu"}</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close menu"
                onClick={onClose}
              >
                <X className="size-5" />
              </Button>
            </div>

            <motion.ul
              variants={staggerContainer(0.06, 0.1)}
              initial="hidden"
              animate="visible"
              className="mt-10 flex flex-col gap-1"
            >
              {navItems.map((item) => {
                const isActive = activeId === item.href.slice(1);
                return (
                  <motion.li key={item.href} variants={fadeUp}>
                    <a
                      href={item.href}
                      onClick={onClose}
                      className="flex items-baseline justify-between rounded-2xl px-4 py-3 text-2xl font-medium transition-colors hover:bg-foreground/5"
                    >
                      <span className={isActive ? "text-primary" : "text-foreground"}>
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-muted">/{item.tag}</span>
                    </a>
                  </motion.li>
                );
              })}
            </motion.ul>

            <div className="mt-auto space-y-4">
              <Button asChild variant="primary" size="lg" className="w-full">
                <a href={siteConfig.resumeUrl} download>
                  <Download className="size-4" />
                  Download résumé
                </a>
              </Button>
              <div className="flex items-center justify-center gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-border/10 text-foreground/80 transition-colors hover:bg-foreground/5 hover:text-foreground"
                  >
                    <Icon className="size-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
