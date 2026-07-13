"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { experience } from "@/constants/site";
import { Section, SectionHeading } from "@/components/shared/section";
import { fadeUp, staggerContainer, viewportOnce } from "@/animations/variants";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <Section id="experience" glow="left">
      <SectionHeading
        eyebrow="// experience"
        title="Where I've worked"
        description="Real, shipped work in a collaborative, agile team."
      />

      <div ref={ref} className="relative mt-14 pl-8 sm:pl-10">
        {/* rail track */}
        <div className="absolute left-[11px] top-2 bottom-2 w-px bg-border/12 sm:left-[15px]" />
        {/* animated rail fill */}
        <motion.div
          style={{ scaleY: lineScale }}
          className="absolute left-[11px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-primary via-accent to-secondary sm:left-[15px]"
        />

        <motion.ol
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="space-y-8"
        >
          {experience.map((job) => (
            <motion.li key={`${job.company}-${job.start}`} variants={fadeUp} className="relative">
              {/* node */}
              <span className="absolute -left-8 top-1 grid size-6 place-items-center rounded-full bg-background ring-1 ring-border/15 sm:-left-10 sm:size-8">
                <span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground sm:size-8">
                  <Briefcase className="size-3 sm:size-4" strokeWidth={2} />
                </span>
              </span>

              <div className="glass rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {job.role}
                      <span className="text-primary"> · {job.company}</span>
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="size-3.5" />
                      {job.location}
                    </p>
                  </div>
                  <span className="glass rounded-full px-3 py-1 font-mono text-xs text-muted-foreground">
                    {job.start} — {job.end}
                  </span>
                </div>

                <ul className="mt-5 space-y-3">
                  {job.highlights.map((point, idx) => (
                    <li key={idx} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </Section>
  );
}
