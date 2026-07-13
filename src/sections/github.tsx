"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitFork, Github, Star, Users } from "lucide-react";
import type { GitHubData } from "@/types";
import { siteConfig } from "@/constants/site";
import { Section, SectionHeading } from "@/components/shared/section";
import { Counter } from "@/components/shared/counter";
import { ContributionGraph } from "@/components/shared/contribution-graph";
import { staggerContainer, fadeUp, viewportOnce } from "@/animations/variants";

/** A tiny colour map for the most likely languages in this résumé's stack. */
const languageColor: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  "C++": "#f34b7d",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  Shell: "#89e051",
};

function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: typeof Star;
  value: number;
  label: string;
}) {
  return (
    <motion.div variants={fadeUp} className="glass rounded-3xl p-5">
      <Icon className="size-5 text-primary" strokeWidth={1.75} />
      <div className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
        <Counter value={value} />
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </motion.div>
  );
}

function Skeleton() {
  return (
    <div className="mt-12 space-y-6">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="glass h-28 animate-pulse rounded-3xl" />
        ))}
      </div>
      <div className="glass h-40 animate-pulse rounded-4xl" />
    </div>
  );
}

export function GitHubSection() {
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch("/api/github")
      .then((r) => r.json() as Promise<GitHubData>)
      .then((d) => mounted && setData(d))
      .catch(() => mounted && setData({ configured: false }))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Section id="github" glow="left">
      <SectionHeading
        eyebrow="// open source"
        title={
          <>
            Life on <span className="text-gradient">GitHub</span>
          </>
        }
        description="Public activity and repositories, pulled live from the GitHub API."
      />

      {loading && <Skeleton />}

      {!loading && data && !data.configured && (
        <div className="mt-12 flex flex-col items-center gap-4 rounded-4xl border border-dashed border-border/15 p-12 text-center">
          <Github className="size-8 text-muted" />
          <p className="max-w-md text-muted-foreground">
            Live GitHub stats appear here automatically once the real profile URL is
            set in{" "}
            <code className="rounded bg-foreground/5 px-1.5 py-0.5 font-mono text-xs">
              src/constants/site.ts
            </code>
            .
          </p>
        </div>
      )}

      {!loading && data?.configured && data.profile && (
        <>
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            <StatCard icon={Github} value={data.profile.publicRepos} label="Public repos" />
            <StatCard icon={Star} value={data.totalStars ?? 0} label="Total stars" />
            <StatCard icon={Users} value={data.profile.followers} label="Followers" />
            <StatCard icon={GitFork} value={data.profile.following} label="Following" />
          </motion.div>

          {data.contributions && data.contributions.weeks.length > 0 && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-6"
            >
              <ContributionGraph
                weeks={data.contributions.weeks}
                total={data.contributions.total}
              />
            </motion.div>
          )}

          {data.repos && data.repos.length > 0 && (
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {data.repos.map((repo) => (
                <motion.a
                  key={repo.id}
                  variants={fadeUp}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group glass flex flex-col rounded-3xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
                >
                  <div className="flex items-center gap-2">
                    <Github className="size-4 text-muted" />
                    <span className="truncate font-medium text-foreground group-hover:text-primary">
                      {repo.name}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
                    {repo.description ?? "No description provided."}
                  </p>
                  <div className="mt-4 flex items-center gap-4 font-mono text-xs text-muted">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className="size-2.5 rounded-full"
                          style={{
                            backgroundColor:
                              languageColor[repo.language] ?? "rgb(var(--muted))",
                          }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star className="size-3.5" /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="size-3.5" /> {repo.forks}
                    </span>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          )}

          <motion.a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noreferrer"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="mt-8 inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline"
          >
            <Github className="size-4" />
            View full profile →
          </motion.a>
        </>
      )}
    </Section>
  );
}
