"use client";

import { useRef } from "react";
import { motion, useSpring } from "motion/react";
import { useExperience } from "@/components/layout/ExperienceProvider";

const spring = { stiffness: 260, damping: 16, mass: 0.5 };

/** Pulls its child a few pixels towards the mouse and springs back. Wrap one button or link. */
export function Magnetic({ children, className = "inline-block", pull = 0.2 }: { children: React.ReactNode; className?: string; pull?: number }) {
  const { reduceMotion } = useExperience();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  return (
    <span
      ref={ref}
      className={className}
      onPointerMove={(e) => {
        if (reduceMotion || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * pull);
        y.set((e.clientY - r.top - r.height / 2) * pull);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.span className="inline-block" style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  );
}

/** Handlers that write tilt (--rx, --ry) and position (--mx, --my) as CSS variables: no React render per move. */
export function usePointerVars(degrees = 7) {
  const { reduceMotion } = useExperience();
  const track = (e: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const s = e.currentTarget.style;
    const r = e.currentTarget.getBoundingClientRect();
    s.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * degrees).toFixed(2)}deg`);
    s.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * degrees).toFixed(2)}deg`);
    s.setProperty("--mx", `${e.clientX - r.left}px`);
    s.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const onPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return { onPointerMove: track, onPointerLeave };
}

/** Div that carries the pointer variables; what they do is decided in CSS. */
export function PointerCard({ degrees, ...props }: React.HTMLAttributes<HTMLDivElement> & { degrees?: number }) {
  return <div {...props} {...usePointerVars(degrees)} />;
}
