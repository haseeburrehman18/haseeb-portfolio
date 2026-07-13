"use client";

import { PageLoader } from "@/components/shared/page-loader";
import { CustomCursor } from "@/components/shared/cursor";
import { CommandPalette } from "@/components/command-palette";

/** Bundles the client-only "experience" enhancements mounted at the app root. */
export function ExperienceLayer() {
  return (
    <>
      <PageLoader />
      <CustomCursor />
      <CommandPalette />
    </>
  );
}
