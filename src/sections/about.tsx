"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig, stats } from "@/constants/site";
import { values, journey } from "@/constants/about";
import { Section, SectionHeading } from "@/components/shared/section";
import { Counter } from "@/components/shared/counter";
import {
  staggerContainer,
  fadeUp,
  fadeLeft,
  fadeRight,
  viewportOnce,
} from "@/animations/variants";

export function About() {
  return (
    <Section id="about" glow="left">
      <SectionHeading
        eyebrow="// about"
        title={
          <>
            Engineer who ships <span className="text-gradient">real systems</span>
          </>
        }
        description="Full-stack development from database to interface — with a bias toward maintainable, secure, and fast software."
      />

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* portrait */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="relative mx-auto w-full max-w-sm lg:col-span-5"
        >
          <div className="absolute inset-6 -z-10 rounded-4xl bg-primary/25 blur-3xl" />
          <div className="glass rounded-4xl p-3">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={siteConfig.avatar}
                alt={`Portrait of ${siteConfig.name}`}
                fill
                sizes="(max-width: 1024px) 24rem, 24rem"
                className="object-cover object-top"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between font-mono text-xs text-white/90">
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* story + values */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:col-span-7"
        >
          <motion.p
            variants={fadeRight}
            className="text-lg leading-relaxed text-foreground/90"
          >
            I&apos;m a full-stack software engineer based in Lahore, focused on
            building responsive web applications end to end. My hands-on experience
            spans a multi-tenant SaaS platform and production features built with
            Next.js, NestJS, Node.js, React.js, PostgreSQL, and SQL Server.
          </motion.p>
          <motion.p
            variants={fadeRight}
            className="mt-4 leading-relaxed text-muted-foreground"
          >
            I&apos;m comfortable in team environments — troubleshooting issues,
            integrating third-party APIs, and turning design specs into
            maintainable features across the frontend and backend.
          </motion.p>

          {/* values */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, description }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="group glass rounded-3xl p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-primary/12 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* journey */}
      <motion.div
        variants={staggerContainer(0.12)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="relative mt-16"
      >
        <div
          aria-hidden
          className="absolute left-0 right-0 top-[13px] hidden h-px bg-gradient-to-r from-primary/40 via-border/20 to-transparent md:block"
        />
        <ol className="grid gap-8 md:grid-cols-3">
          {journey.map((step) => (
            <motion.li key={step.year} variants={fadeUp} className="relative">
              <div className="flex items-center gap-3">
                <span className="relative z-10 size-3.5 rounded-full bg-primary shadow-[0_0_0_4px_rgb(var(--primary)/0.15)]" />
                <span className="font-mono text-sm text-primary">{step.year}</span>
              </div>
              <h3 className="mt-4 font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {step.detail}
              </p>
            </motion.li>
          ))}
        </ol>
      </motion.div>

      {/* stats */}
      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-16 grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {stats.map((stat) => {
          const decimals = Number.isInteger(stat.value) ? 0 : 1;
          return (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className="glass rounded-3xl p-6 text-center sm:text-left"
            >
              <div className="text-3xl font-semibold tracking-tight sm:text-4xl">
                <Counter value={stat.value} decimals={decimals} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
