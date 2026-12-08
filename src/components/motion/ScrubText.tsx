"use client";

import { useEffect, useRef } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useExperience } from "@/components/layout/ExperienceProvider";
import { cn } from "@/lib/utils";

/**
 * Paragraph whose words ink in as it is scrolled through. The scroll position is one CSS variable
 * (--p); until it is set, every word is fully visible, so no-JS and reduced motion read normally.
 */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { reduceMotion } = useExperience();
  const words = text.split(" ");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 55%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!reduceMotion) ref.current?.style.setProperty("--p", (v * (words.length + 3)).toFixed(2));
  });
  useEffect(() => {
    if (reduceMotion) ref.current?.style.removeProperty("--p");
  }, [reduceMotion]);
  return (
    <p ref={ref} className={cn("scrub-text", className)}>
      {words.map((w, i) => (
        <span key={i} style={{ "--w": i } as React.CSSProperties}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
