"use client";

import { motion, useScroll } from "motion/react";
import { useRef } from "react";
import { useExperience } from "@/components/layout/ExperienceProvider";

/** Ordered list with a line that fills as the visitor scrolls through the stops. */
export function JourneyLine({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { reduceMotion } = useExperience();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  return (
    <div ref={ref} className="relative pl-7 md:pl-10">
      <span aria-hidden className="absolute bottom-2 left-1 top-2 w-[3px] overflow-hidden rounded-full bg-paper/25">
        <motion.span className="block h-full w-full origin-top bg-ochre" style={reduceMotion ? undefined : { scaleY: scrollYProgress }} />
      </span>
      <ol className="grid gap-5">{children}</ol>
    </div>
  );
}
