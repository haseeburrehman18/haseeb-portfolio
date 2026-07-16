"use client";

import { useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validations";
import { siteConfig } from "@/constants/site";
import { Section, SectionHeading } from "@/components/shared/section";
import { fadeUp, fadeLeft, fadeRight, staggerContainer, viewportOnce } from "@/animations/variants";
import { cn } from "@/lib/utils";

const contactMethods = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
  { icon: MapPin, label: "Location", value: siteConfig.location, href: null },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "", website: "" },
  });

  const onSubmit = async (values: ContactInput) => {
    setErrorMsg("");
    try {
      const res = await fetch("https://formspree.io/f/mgogaelj", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({email:values.email,message:values.message}),
      });
      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(body.error ?? "Something went wrong.");
      }
      setStatus("success");
      reset();
    } catch {
      window.location.href = buildMailto(values);
      setStatus("success");
      reset();
    }
  };

  return (
    <Section id="contact" glow="right">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* left: invitation + methods */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <SectionHeading
            eyebrow="// contact"
            title={
              <>
                Let&apos;s build <span className="text-gradient">something</span>
              </>
            }
            description="Open to internships, junior roles, and freelance work. Tell me what you're working on — I usually reply within a day."
          />

          <div className="mt-10 space-y-3">
            {contactMethods.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <div className="group glass flex items-center gap-4 rounded-2xl p-4 transition-colors hover:border-primary/30">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/12 text-primary">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-muted">{label.toLowerCase()}</p>
                    <p className="truncate text-sm font-medium text-foreground">{value}</p>
                  </div>
                  {href && (
                    <ArrowUpRight className="ml-auto size-4 text-muted transition-colors group-hover:text-primary" />
                  )}
                </div>
              );
              return (
                <motion.div key={label} variants={fadeLeft}>
                  {href ? (
                    <a href={href} className="block">
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div variants={fadeUp} className="mt-6 flex items-center gap-3">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid size-11 place-items-center rounded-full border border-border/12 text-foreground/80 transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Github className="size-5" />
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid size-11 place-items-center bg-blue-500 rounded-full border border-border/12 text-foreground/80 transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Linkedin className="size-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* right: form */}
        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="glass rounded-4xl p-6 sm:p-8"
        >
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex min-h-[22rem] flex-col items-center justify-center text-center"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                  className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow"
                >
                  <Check className="size-8" strokeWidth={2.5} />
                </motion.span>
                <h3 className="mt-6 text-xl font-semibold">Message sent</h3>
                <p className="mt-2 max-w-xs text-muted-foreground">
                  Thanks for reaching out — I&apos;ll get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm font-medium text-primary hover:underline"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-5"
              >
                <Field label="Name" error={errors.name?.message}>
                  <input
                    {...register("name")}
                    type="text"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    className={inputClass(!!errors.name)}
                  />
                </Field>

                <Field label="Email" error={errors.email?.message}>
                  <input
                    {...register("email")}
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    className={inputClass(!!errors.email)}
                  />
                </Field>

                <Field label="Message" error={errors.message?.message}>
                  <textarea
                    {...register("message")}
                    rows={5}
                    placeholder="Tell me about the role or project…"
                    className={cn(inputClass(!!errors.message), "resize-none")}
                  />
                </Field>

                {/* honeypot: hidden from humans + assistive tech */}
                <input
                  {...register("website")}
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[-9999px] size-0 opacity-0"
                />

                {status === "error" && (
                  <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-500">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground shadow-[0_8px_30px_-8px_rgb(var(--primary)/0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-6px_rgb(var(--primary)/0.75)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      Send message <Send className="size-4" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </Section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-foreground/90">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

function inputClass(hasError: boolean): string {
  return cn(
    "w-full rounded-xl border bg-surface/50 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted",
    hasError
      ? "border-red-500/50 focus:border-red-500"
      : "border-border/12 focus:border-primary/60",
  );
}

function buildMailto({ name, email, message }: ContactInput): string {
  const subject = `Portfolio message from ${name}`;
  const body = `${message}\n\nFrom: ${name} <${email}>`;

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
