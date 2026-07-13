"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  LayoutTemplate,
  Server,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { skillGroups } from "@/constants/site";
import { Section, SectionHeading } from "@/components/shared/section";
import { Marquee } from "@/components/shared/marquee";
import { staggerContainer, fadeUp, scaleIn, viewportOnce } from "@/animations/variants";
import { cn } from "@/lib/utils";

/** Maps a résumé skill category to its icon. */
const categoryIcon: Record<string, LucideIcon> = {
  Languages: Code2,
  Frontend: LayoutTemplate,
  Backend: Server,
  Databases: Database,
  Tools: Wrench,
};

const allSkills = skillGroups.flatMap((group) => group.items);

export function Skills() {
  return (
    <Section id="skills" glow="right">
      <SectionHeading
        eyebrow="// skills"
        title="Tools of the trade"
        description="The full stack I reach for — grouped the way I actually use it, straight from the résumé."
      />

      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skillGroups.map((group, i) => {
          const Icon = categoryIcon[group.category] ?? Code2;
          return (
            <motion.div
              key={group.category}
              variants={fadeUp}
              className={cn(
                "group relative overflow-hidden rounded-3xl border border-border/10 bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30",
                i === 0 && "lg:col-span-2",
              )}
            >
              {/* hover glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-primary/12 text-primary">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="font-mono text-sm text-muted">
                  {group.category.toLowerCase()}
                </h3>
              </div>

              <motion.ul
                variants={staggerContainer(0.05)}
                className="mt-5 flex flex-wrap gap-2"
              >
                {group.items.map((item) => (
                  <motion.li
                    key={item}
                    variants={scaleIn}
                    className="rounded-full border border-border/12 bg-foreground/[0.03] px-3.5 py-1.5 text-sm font-medium text-foreground/85 transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          );
        })}
      </motion.div>

      {/* tech marquee */}
      <div className="mt-10">
        <Marquee>
          {allSkills.map((skill) => (
            <span
              key={skill}
              className="flex items-center gap-3 whitespace-nowrap font-mono text-sm text-muted"
            >
              {skill}
              <span className="size-1 rounded-full bg-primary/50" />
            </span>
          ))}
        </Marquee>
      </div>
    </Section>
  );
}
