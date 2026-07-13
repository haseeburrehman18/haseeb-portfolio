"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Search, SlidersHorizontal } from "lucide-react";
import { projects } from "@/constants/site";
import type { ProjectItem } from "@/types";
import { Section, SectionHeading } from "@/components/shared/section";
import { ProjectCover } from "@/components/shared/project-cover";
import { TiltCard } from "@/components/ui/tilt-card";
import { Modal } from "@/components/ui/modal";
import { staggerContainer, fadeUp, viewportOnce } from "@/animations/variants";
import { cn } from "@/lib/utils";

const filters = ["All", "SaaS", "Security", "Systems"] as const;
type Filter = (typeof filters)[number];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<ProjectItem | null>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesFilter = filter === "All" || p.category === filter;
      const matchesQuery =
        q === "" ||
        [p.title, p.label, p.summary, ...p.stack].some((s) =>
          s.toLowerCase().includes(q),
        );
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <Section id="projects" glow="right">
      <SectionHeading
        eyebrow="// projects"
        title={
          <>
            Things I&apos;ve <span className="text-gradient">designed & built</span>
          </>
        }
        description="A few systems I've shipped end to end — filter by focus or search the stack."
      />

      {/* controls */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal className="size-4 text-muted" />
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                filter === f ? "text-primary-foreground" : "text-muted hover:text-foreground",
              )}
            >
              {filter === f && (
                <motion.span
                  layoutId="project-filter"
                  transition={{ type: "spring", stiffness: 340, damping: 30 }}
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                />
              )}
              {f}
            </button>
          ))}
        </div>

        <label className="group flex items-center gap-2 rounded-full border border-border/12 bg-surface/50 px-4 py-2 transition-colors focus-within:border-primary/50 sm:w-64">
          <Search className="size-4 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects…"
            aria-label="Search projects"
            className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
          />
        </label>
      </motion.div>

      {/* grid */}
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {results.map((project) => (
            <motion.div
              key={project.slug}
              layout
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.2 } }}
            >
              <TiltCard className="h-full">
                <article className="group glass flex h-full flex-col overflow-hidden rounded-4xl p-4 transition-shadow duration-300 hover:shadow-glow">
                  <div className="[transform:translateZ(30px)]">
                    <ProjectCover variant={project.coverVariant} />
                  </div>

                  <div className="flex flex-1 flex-col p-2 pt-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-primary">
                        {project.category.toLowerCase()}
                      </span>
                    </div>

                    <h3 className="mt-2 text-lg font-semibold tracking-tight">
                      {project.label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border/12 bg-foreground/[0.03] px-2.5 py-1 font-mono text-[11px] text-foreground/75"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-2 pt-4">
                      <button
                        type="button"
                        onClick={() => setActive(project)}
                        className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
                      >
                        View details
                        <ArrowUpRight className="size-4" />
                      </button>
                      {project.links.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.label} on GitHub`}
                          className="ml-auto grid size-9 place-items-center rounded-full border border-border/12 text-muted transition-colors hover:text-foreground"
                        >
                          <Github className="size-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <div className="mt-10 rounded-4xl border border-dashed border-border/15 p-12 text-center">
          <p className="font-mono text-sm text-muted">{"// no matches"}</p>
          <p className="mt-2 text-muted-foreground">
            Nothing for “{query}”. Try a different term or clear the filter.
          </p>
        </div>
      )}

      {/* detail modal */}
      <Modal
        open={active !== null}
        onClose={() => setActive(null)}
        label={active ? `${active.label} details` : "Project details"}
      >
        {active && (
          <div className="p-5 sm:p-7">
            <ProjectCover variant={active.coverVariant} />
            <span className="mt-5 inline-block font-mono text-xs text-primary">
              {active.category.toLowerCase()}
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">{active.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {active.description}
            </p>

            <p className="mt-6 font-mono text-xs text-muted">{"// what it does"}</p>
            <ul className="mt-3 space-y-2.5">
              {active.features.map((f, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-foreground/90">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 font-mono text-xs text-muted">{"// built with"}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {active.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border/12 bg-foreground/[0.03] px-3 py-1 font-mono text-xs text-foreground/80"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(active.links.demo || active.links.github) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {active.links.demo && (
                  <a
                    href={active.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                  >
                    Live demo <ArrowUpRight className="size-4" />
                  </a>
                )}
                {active.links.github && (
                  <a
                    href={active.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border/15 px-5 py-2.5 text-sm font-medium text-foreground hover:border-primary/50"
                  >
                    <Github className="size-4" /> Source
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </Section>
  );
}
