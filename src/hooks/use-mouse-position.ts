"use client";

import { useEffect } from "react";
import { useMotionValue, useSpring, type MotionValue } from "framer-motion";

interface Pointer {
  /** Normalized -0.5 … 0.5 relative to viewport centre, spring-smoothed. */
  x: MotionValue<number>;
  y: MotionValue<number>;
}

/**
 * Tracks the pointer as spring-smoothed motion values centred on the viewport.
 * Ideal for hero mouse-parallax. Disabled implicitly for touch (no pointermove).
 */
export function useMousePosition(stiffness = 60, damping = 20): Pointer {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness, damping });
  const y = useSpring(rawY, { stiffness, damping });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawX, rawY]);

  return { x, y };
}
