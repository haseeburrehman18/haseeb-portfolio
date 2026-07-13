"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import { education, certifications } from "@/constants/site";
import { Section, SectionHeading } from "@/components/shared/section";
import { Counter } from "@/components/shared/counter";
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportOnce } from "@/animations/variants";

/** Small animated ring showing CGPA out of 4.0. */
function CgpaRing({ value, max }: { value: number; max: number }) {
  const fraction = Math.min(value / max, 1);
  const radius = 34;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative grid size-24 shrink-0 place-items-center">
      <svg viewBox="0 0 80 80" className="size-24 -rotate-90">
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          strokeWidth="6"
          className="stroke-border/15"
        />
        <motion.circle
          cx="40"
          cy="40"
          r={radius}
          fill="none"
          strokeWidth="6"
          strokeLinecap="round"
          className="stroke-primary"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: circumference * (1 - fraction) }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-xl font-semibold">
          <Counter value={value} decimals={1} />
        </span>
        <span className="font-mono text-[10px] text-muted">/ {max.toFixed(1)}</span>
      </div>
    </div>
  );
}

export function Education() {
  return (
    <Section id="education" glow="right">
      <SectionHeading
        eyebrow="// education"
        title="Academic background"
        description="Formal software engineering foundations, plus credentials earned along the way."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-5">
        {/* education */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-3"
        >
          {education.map((edu) => (
            <motion.div
              key={edu.institution}
              variants={fadeLeft}
              className="glass h-full rounded-4xl p-7"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary/12 text-primary">
                    <GraduationCap className="size-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{edu.degree}</h3>
                  <p className="mt-1 text-primary">{edu.institution}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{edu.location}</p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-border/12 px-3 py-1 font-mono text-xs text-muted-foreground">
                    {edu.start} — {edu.end}
                    <span className="text-primary">· expected {edu.end}</span>
                  </span>
                </div>
                <CgpaRing value={3.7} max={4} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* certifications */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-2"
        >
          <motion.p variants={fadeUp} className="mb-4 font-mono text-sm text-muted">
            {"// certifications"}
          </motion.p>
          <div className="space-y-4">
            {certifications.map((cert) => (
              <motion.div
                key={cert.credentialId}
                variants={fadeRight}
                className="group glass flex items-start gap-4 rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-[0_8px_24px_-8px_rgb(var(--primary)/0.7)]">
                  <Award className="size-5" strokeWidth={1.75} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                  <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-muted">
                    <ShieldCheck className="size-3.5 text-primary" />
                    {cert.credentialId}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
