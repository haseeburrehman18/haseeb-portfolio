"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MarqueeProps {
  children: ReactNode;
  /** Reverse the scroll direction. */
  reverse?: boolean;
  className?: string;
}

/**
 * Seamless infinite marquee. Renders its children twice so the `-50%`
 * translate loops without a visible seam. Respects reduced-motion globally
 * (the keyframe is neutralised in globals.css).
 */
export function Marquee({ children, reverse = false, className }: MarqueeProps) {
  return (
    <div
      className={cn(
        "group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className,
      )}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn(
            "animate-marquee flex shrink-0 items-center gap-4 pr-4 group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
