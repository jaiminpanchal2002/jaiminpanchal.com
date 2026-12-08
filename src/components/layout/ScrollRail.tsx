"use client";

import { motion, useScroll } from "motion/react";

/** Short vertical page-progress line on the right edge. Motion value only, no re-renders. */
export function ScrollRail() {
  const { scrollYProgress } = useScroll();
  return (
    <div aria-hidden className="no-print fixed right-3 top-1/2 z-[var(--z-header)] hidden h-28 w-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-[#8a7f76]/40 md:block">
      <motion.div className="h-full w-full origin-top bg-ochre" style={{ scaleY: scrollYProgress }} />
    </div>
  );
}
