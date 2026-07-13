"use client";

import { motion, useTransform } from "framer-motion";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { cn } from "@/lib/utils";

export function AuroraBackground({
  className,
}: {
  className?: string;
}) {
  const { x, y } = useMousePosition(40, 18);

  const ax = useTransform(x, (v) => v * 80);
  const ay = useTransform(y, (v) => v * 80);

  const bx = useTransform(x, (v) => v * -60);
  const by = useTransform(y, (v) => v * -60);

  const cx = useTransform(x, (v) => v * 35);
  const cy = useTransform(y, (v) => v * -35);

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden -z-10",
        className
      )}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-background" />

      {/* Mesh Gradient */}
      <div
        className="
        absolute
        inset-0
        opacity-60
        bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,.12),transparent_30%),
             radial-gradient(circle_at_80%_20%,rgba(168,85,247,.10),transparent_30%),
             radial-gradient(circle_at_50%_80%,rgba(56,189,248,.10),transparent_35%)]
      "
      />

      {/* Grid */}
      <div className="absolute inset-0 bg-dot-grid opacity-35 [mask-image:radial-gradient(circle_at_center,black_30%,transparent_90%)]" />

      {/* Cursor Spotlight */}
      <motion.div
        style={{
          x: ax,
          y: ay,
        }}
        className="
          absolute
          left-1/2
          top-1/2
          h-[32rem]
          w-[32rem]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-primary/15
          blur-[140px]
        "
      />

      {/* Aurora 1 */}
      <motion.div
        style={{
          x: ax,
          y: ay,
        }}
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          -top-40
          right-[-12%]
          h-[52rem]
          w-[52rem]
          rounded-full
          opacity-70
          blur-[130px]
        "
      >
        <div className="h-full w-full rounded-full bg-gradient-to-r from-violet-500/40 via-fuchsia-500/20 to-cyan-400/20" />
      </motion.div>

      {/* Aurora 2 */}
      <motion.div
        style={{
          x: bx,
          y: by,
        }}
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 80,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          absolute
          bottom-[-25%]
          left-[-12%]
          h-[44rem]
          w-[44rem]
          rounded-full
          opacity-60
          blur-[120px]
        "
      >
        <div className="h-full w-full rounded-full bg-gradient-to-r from-sky-500/30 via-primary/30 to-violet-500/30" />
      </motion.div>

      {/* Aurora 3 */}
      <motion.div
        style={{
          x: cx,
          y: cy,
        }}
        animate={{
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="
          absolute
          top-[45%]
          left-[40%]
          h-[22rem]
          w-[22rem]
          rounded-full
          bg-primary/15
          blur-[90px]
        "
      />

      {/* Noise */}
      <div
        className="
        absolute
        inset-0
        opacity-[0.03]
        mix-blend-soft-light
        bg-[url('/noise.png')]
      "
      />

      {/* Top Glow */}
      <div className="absolute inset-x-0 top-0 h-60 bg-gradient-to-b from-primary/10 to-transparent" />

      {/* Bottom Fade */}
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}