"use client";

import { ThemeProvider } from "next-themes";
import { ExperienceProvider } from "./ExperienceProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { AmbientSound } from "@/components/motion/AmbientSound";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem disableTransitionOnChange>
      <ExperienceProvider>
        <SmoothScroll />
        <AmbientSound />
        {children}
      </ExperienceProvider>
    </ThemeProvider>
  );
}
