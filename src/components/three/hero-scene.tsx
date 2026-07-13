"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

// The 3D bundle (three/fiber/drei) is heavy, so it only loads client-side and
// only when the device can comfortably handle it.
const HeroCanvas = dynamic(
  () => import("./hero-canvas").then((m) => m.HeroCanvas),
  { ssr: false },
);

export function HeroScene() {
  const reduceMotion = useReducedMotion();
  const [capable, setCapable] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const update = () => setCapable(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (reduceMotion || !capable) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(55%_60%_at_50%_42%,black,transparent)]"
    >
      <HeroCanvas />
    </div>
  );
}
