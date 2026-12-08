"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useExperience } from "@/components/layout/ExperienceProvider";
import { cn } from "@/lib/utils";

/** Four-point star that turns with the scroll. Decorative. */
export function ScrollSpark({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reduceMotion } = useExperience();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useSpring(useTransform(scrollYProgress, [0, 1], [-120, 240]), { stiffness: 120, damping: 20 });
  return (
    <span ref={ref} aria-hidden className={cn("block", className)}>
      <motion.svg viewBox="0 0 100 100" className="block w-full" style={reduceMotion ? undefined : { rotate }}>
        <path d="M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z" fill="currentColor" />
      </motion.svg>
    </span>
  );
}
