"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

type ThemeProviderProps = ComponentProps<typeof NextThemesProvider>;

/**
 * App-wide theme provider. Uses the `class` strategy so Tailwind's `.dark`
 * variant works, detects system preference, and persists the choice.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange={false}
      storageKey="haseeb-theme"
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
