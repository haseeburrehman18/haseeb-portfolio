"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

const INTERACTIVE =
  "a,button,[role=button],input,textarea,select,label,[data-cursor]";

export function CustomCursor() {
  const reduceMotion = useReducedMotion();

  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Main Ring
  const ringX = useSpring(x, {
    stiffness: 220,
    damping: 24,
    mass: 0.55,
  });

  const ringY = useSpring(y, {
    stiffness: 220,
    damping: 24,
    mass: 0.55,
  });

  // Glow Layer
  const glowX = useSpring(x, {
    stiffness: 140,
    damping: 22,
    mass: 0.8,
  });

  const glowY = useSpring(y, {
    stiffness: 140,
    damping: 22,
    mass: 0.8,
  });

  useEffect(() => {
    const mq = window.matchMedia("(pointer:fine)");

    if (!mq.matches || reduceMotion) return;

    setEnabled(true);
    document.body.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const over = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      setHover(Boolean(target?.closest(INTERACTIVE)));
    };

    window.addEventListener("pointermove", move, {
      passive: true,
    });

    window.addEventListener("pointerover", over, {
      passive: true,
    });

    window.addEventListener("pointerdown", () => setPressed(true));

    window.addEventListener("pointerup", () => setPressed(false));

    return () => {
      document.body.classList.remove("has-custom-cursor");

      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", () => setPressed(true));
      window.removeEventListener("pointerup", () => setPressed(false));
    };
  }, [reduceMotion, x, y]);

  if (!enabled) return null;

  return (
    <>
      {/* Soft Glow */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden lg:block mix-blend-screen"
      >
        <motion.div
          animate={{
            scale: hover ? 2 : 1,
            opacity: hover ? 0.45 : 0.22,
          }}
          transition={{
            duration: 0.35,
          }}
          className="-translate-x-1/2 -translate-y-1/2 h-20 w-20 rounded-full bg-gradient-to-r from-cyan-400 via-primary to-fuchsia-500 blur-2xl"
        />
      </motion.div>

      {/* Outer Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[91] hidden lg:block"
      >
        <motion.div
          animate={{
            scale: pressed ? 0.8 : hover ? 1.7 : 1,
            rotate: hover ? 90 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 250,
            damping: 18,
          }}
          className="-translate-x-1/2 -translate-y-1/2"
        >
          <div className="flex items-center justify-center h-10 w-10 rounded-full border border-white/60 backdrop-blur-md shadow-[0_0_35px_rgba(59,130,246,0.35)]">
            <div className="absolute inset-0 rounded-full border border-primary/70 animate-pulse" />
          </div>
        </motion.div>
      </motion.div>

      {/* Center Dot */}
      <motion.div
        style={{
          x,
          y,
        }}
        className="pointer-events-none fixed left-0 top-0 z-[92] hidden lg:block"
      >
        <motion.div
          animate={{
            scale: pressed ? 0.7 : hover ? 1.5 : 1,
          }}
          transition={{
            duration: 0.15,
          }}
          className="-translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative">
            <span className="block h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_15px_var(--color-primary)]" />

            <span className="absolute inset-0 rounded-full bg-primary blur-md opacity-80" />
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}