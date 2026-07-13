"use client";

import { motion } from "framer-motion";
import type { ContributionDay } from "@/types";
import { cn } from "@/lib/utils";

const levelClass: Record<ContributionDay["level"], string> = {
  0: "bg-foreground/[0.06]",
  1: "bg-primary/25",
  2: "bg-primary/50",
  3: "bg-primary/75",
  4: "bg-primary",
};

interface ContributionGraphProps {
  weeks: ContributionDay[][];
  total: number;
}

export function ContributionGraph({ weeks, total }: ContributionGraphProps) {
  return (
    <div className="glass rounded-4xl p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{total.toLocaleString()}</span>{" "}
          contributions in the last year
        </p>
        <span className="hidden font-mono text-xs text-muted sm:inline">{"// activity"}</span>
      </div>

      <div className="mt-4 overflow-x-auto pb-1">
        <div className="flex gap-[3px]">
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px]">
              {week.map((day) => (
                <motion.span
                  key={day.date}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.25, delay: Math.min(wi * 0.006, 0.6) }}
                  title={`${day.count} on ${day.date}`}
                  className={cn("size-[11px] rounded-[3px]", levelClass[day.level])}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[11px] text-muted">
        <span>Less</span>
        {([0, 1, 2, 3, 4] as const).map((l) => (
          <span key={l} className={cn("size-[11px] rounded-[3px]", levelClass[l])} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
