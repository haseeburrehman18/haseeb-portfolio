"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TypingTextProps {
  words: string[];
  className?: string;
  typeSpeed?: number;
  deleteSpeed?: number;
  holdTime?: number;
}

/**
 * Typewriter effect that cycles through `words`. When the user prefers reduced
 * motion, it renders the first word statically with no animation.
 */
export function TypingText({
  words,
  className,
  typeSpeed = 70,
  deleteSpeed = 35,
  holdTime = 1600,
}: TypingTextProps) {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("typing");
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (reduceMotion) return;
    const current = words[index % words.length] ?? "";

    const step = () => {
      if (phase === "typing") {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1));
        } else {
          setPhase("holding");
        }
      } else if (phase === "holding") {
        setPhase("deleting");
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1));
        } else {
          setIndex((i) => i + 1);
          setPhase("typing");
        }
      }
    };

    const delay =
      phase === "holding" ? holdTime : phase === "deleting" ? deleteSpeed : typeSpeed;
    timeout.current = setTimeout(step, delay);
    return () => clearTimeout(timeout.current);
  }, [text, phase, index, words, reduceMotion, typeSpeed, deleteSpeed, holdTime]);

  if (reduceMotion) {
    return <span className={className}>{words[0]}</span>;
  }

  return (
    <span className={cn("inline-flex items-baseline", className)} aria-live="polite">
      <span>{text}</span>
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.1em] animate-pulse bg-primary" />
    </span>
  );
}
