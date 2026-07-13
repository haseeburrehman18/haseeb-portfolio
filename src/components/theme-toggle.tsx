"use client";

import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = resolvedTheme === "dark";

  const base = cn(
    "relative inline-flex size-10 items-center justify-center rounded-full",
    "border border-border/10 text-foreground/80",
    "transition-colors hover:text-foreground hover:bg-foreground/5",
    "focus-visible:outline-2 focus-visible:outline-ring",
    className,
  );

  // Render a stable placeholder until mounted to avoid a hydration mismatch.
  if (!mounted) {
    return <span aria-hidden className={base} />;
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={base}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "moon" : "sun"}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.25 }}
          className="absolute inline-flex"
        >
          {isDark ? (
            <Moon className="size-[18px]" strokeWidth={1.75} />
          ) : (
            <Sun className="size-[18px]" strokeWidth={1.75} />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
