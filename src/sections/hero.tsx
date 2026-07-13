"use client";

import Image from "next/image";
import { motion, useTransform } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { siteConfig, heroRoles } from "@/constants/site";
import { socialLinks } from "@/constants/nav";
import { useMousePosition } from "@/hooks/use-mouse-position";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { HeroScene } from "@/components/three/hero-scene";
import { TypingText } from "@/components/shared/typing-text";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { staggerContainer, fadeUp, blurReveal } from "@/animations/variants";

const socialIcons = { GitHub: Github, LinkedIn: Linkedin, Email: Mail } as const;

export function Hero() {
  const { x, y } = useMousePosition(50, 20);
  // Subtle 3D tilt on the portrait card driven by pointer position.
  const rotateY = useTransform(x, [-0.5, 0.5], [8, -8]);
  const rotateX = useTransform(y, [-0.5, 0.5], [-8, 8]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      <AuroraBackground />
      <HeroScene />

      <div className="container-px mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-12">
        {/* ── Left: intro ── */}
        <motion.div
          variants={staggerContainer(0.12, 0.15)}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7"
        >
          {/* availability badge */}
          <motion.div variants={fadeUp} className="mb-7">
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono">Open to Work</span>
            </span>
          </motion.div>

          <motion.h1
            variants={blurReveal}
            className="text-balance text-5xl font-semibold tracking-tight sm:text-6xl xl:text-7xl"
          >
            <span className="text-gradient">{siteConfig.name}</span>
          </motion.h1>

          <motion.div
            variants={fadeUp}
            className="mt-4 flex min-h-[2.2em] items-center text-2xl font-medium text-foreground/90 sm:text-3xl"
          >
            <TypingText words={heroRoles} className="font-medium" />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {siteConfig.summary}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={14}>
              <Button asChild variant="primary" size="lg">
                <a href={siteConfig.resumeUrl} download>
                  <Download className="size-4" />
                  Download Resume
                </a>
              </Button>
            </Magnetic>

            <div className="flex items-center gap-2">
              {socialLinks.map(({ label, href }) => {
                const Icon = socialIcons[label as keyof typeof socialIcons] ?? Mail;
                return (
                  <Magnetic key={label} strength={12}>
                    <a
                      href={href}
                      aria-label={label}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="inline-flex size-12 items-center justify-center rounded-full border border-border/15 text-foreground/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                    >
                      <Icon className="size-5" />
                    </a>
                  </Magnetic>
                );
              })}
            </div>
          </motion.div>

          {/* location line */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex items-center gap-2 font-mono text-sm text-muted"
          >
            <MapPin className="size-4" />
            {siteConfig.location}
          </motion.div>
        </motion.div>

        {/* ── Right: floating portrait card ── */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            style={{ rotateX, rotateY, transformPerspective: 1000 }}
            className="animate-float relative mx-auto aspect-[4/5] w-full max-w-sm [transform-style:preserve-3d]"
          >
            {/* glow behind card */}
            <div className="absolute inset-0 -z-10 rounded-4xl bg-primary/30 blur-3xl" />

            <div className="glass relative flex size-full flex-col overflow-hidden rounded-4xl p-3">
              {/* photo */}
              <div className="relative size-full overflow-hidden rounded-3xl">
                <Image
                  src={siteConfig.avatar}
                  alt={`Portrait of ${siteConfig.name}, ${siteConfig.role}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 24rem"
                  className="object-cover object-top"
                />

                {/* legibility gradient for the overlaid text */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-background/10" />

                {/* top meta chips */}
              
                {/* bottom spec */}
                <div className="absolute inset-x-4 bottom-4 space-y-1">
                  <p className="font-mono text-xs text-primary"></p>
                  <p className="text-sm font-medium text-foreground">
                    B.Sc. Software Engineering · Superior University
                  </p>
                  <a
                    href="#projects"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    View selected work
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll hint */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] text-muted md:flex"
      >
        scroll
        <span className="relative h-9 w-5 rounded-full border border-border/20">
          <motion.span
            animate={{ y: [3, 14, 3] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-0 size-1.5 -translate-x-1/2 rounded-full bg-primary"
          />
        </span>
      </motion.a>
    </section>
  );
}
