"use client";

import { Fragment, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useExperience } from "@/components/layout/ExperienceProvider";
import { useInViewAttr } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

/** "More than code. It's about what we create." -> bold first part, serif italic answer. */
function splitTone(text: string): [string, string] {
  const sentence = text.match(/^(.+?[.!?])\s+(.+)$/);
  if (sentence) return [sentence[1], sentence[2]];
  const words = text.split(" ");
  const tail = words.length > 4 ? 2 : 1;
  return [words.slice(0, -tail).join(" "), words.slice(-tail).join(" ")];
}

const masked = (text: string, from: number) =>
  text.split(" ").map((w, i, all) => (
    // The space must sit outside the inline-block word, or it collapses.
    <Fragment key={i}>
      <span className="split-word">
        <span className="split-inner" style={{ "--w": from + i } as React.CSSProperties}>
          {w}
        </span>
      </span>
      {i < all.length - 1 ? " " : null}
    </Fragment>
  ));

/**
 * Section headline in two voices: heavy grotesque, then serif italic. Pass one string
 * (CMS copy is split automatically) or a [bold, serif] pair. Words rise out of a mask in view.
 */
export function TwoTone({ as: Tag = "h2", text, id, className }: { as?: "h1" | "h2"; text: string | [string, string]; id?: string; className?: string }) {
  const ref = useInViewAttr<HTMLHeadingElement>();
  const [a, b] = typeof text === "string" ? splitTone(text) : text;
  return (
    <Tag ref={ref} id={id} className={cn("split-heading display text-[length:var(--step-big)] text-balance", className)}>
      {masked(a, 0)} <span className="serif-answer">{masked(b, a.split(" ").length)}</span>
    </Tag>
  );
}

/** Oversized outlined word behind a section; slides sideways as the section passes. Decorative. */
export function Ghost({ children = "AI/PM", className }: { children?: string; className?: string }) {
  const section = useRef<HTMLElement | null>(null);
  const { reduceMotion } = useExperience();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-26%"]);
  return (
    <motion.span
      ref={(el) => {
        section.current = el?.closest<HTMLElement>("section, header") ?? null;
      }}
      aria-hidden
      className={cn("ghost", className)}
      style={reduceMotion ? undefined : { x }}
    >
      {children}
    </motion.span>
  );
}
