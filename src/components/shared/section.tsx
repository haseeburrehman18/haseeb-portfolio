"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/animations/variants";
import { cn } from "@/lib/utils";

interface SectionProps {
  id: string;
  children: ReactNode;
  className?: string;
  /** Optional decorative corner glow ("left" | "right" | "none"). */
  glow?: "left" | "right" | "none";
}

/** Consistent vertical rhythm + anchor offset for every content section. */
export function Section({ id, children, className, glow = "none" }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative scroll-mt-24 overflow-hidden py-24 sm:py-28",
        className,
      )}
    >
      {glow !== "none" && (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-1/4 -z-10 size-[32rem] rounded-full opacity-30 blur-3xl",
            glow === "left"
              ? "left-[-12rem] bg-[radial-gradient(circle,rgb(var(--primary)/0.5),transparent_60%)]"
              : "right-[-12rem] bg-[radial-gradient(circle,rgb(var(--secondary)/0.5),transparent_60%)]",
          )}
        />
      )}
      <div className="container-px mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className="font-mono text-sm text-primary">{eyebrow}</p>
      <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.1]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </motion.div>
  );
}
