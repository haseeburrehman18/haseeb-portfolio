import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center">
      <div className="bg-dot-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="absolute left-1/2 top-1/3 -z-10 size-[36rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(var(--primary)/0.25),transparent_60%)] blur-3xl" />

      <p className="font-mono text-sm text-primary">{"// 404"}</p>
      <h1 className="mt-4 text-7xl font-semibold tracking-tight sm:text-8xl">
        <span className="text-gradient">Lost the thread</span>
      </h1>
      <p className="mt-5 max-w-md text-muted-foreground">
        This page doesn&apos;t exist — or it moved. Let&apos;s get you back to
        something real.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-[0_8px_30px_-8px_rgb(var(--primary)/0.6)] transition-transform hover:-translate-y-0.5"
      >
        <ArrowLeft className="size-4" />
        Back to home
      </Link>
    </main>
  );
}
