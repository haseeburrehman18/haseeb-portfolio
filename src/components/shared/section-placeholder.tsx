"use client";

import { motion } from "framer-motion";
import { fadeUp, viewportOnce } from "@/animations/variants";

interface SectionPlaceholderProps {
  id: string;
  label: string;
  title: string;
  phase: string;
}

/**
 * Temporary section shell used during phased development. It reserves the
 * anchor id (so the navbar scroll-spy works) and communicates what's coming.
 * Each of these is replaced by a real section in a later phase.
 */
export function SectionPlaceholder({
  id,
  label,
  title,
  phase,
}: SectionPlaceholderProps) {
  return (
    <section
      id={id}
      className="container-px mx-auto flex min-h-[60vh] max-w-7xl scroll-mt-24 flex-col justify-center py-24"
    >
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <p className="font-mono text-sm text-primary">{label}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 max-w-md font-mono text-sm text-muted">
          {phase} — building this section next.
        </p>
      </motion.div>
    </section>
  );
}
