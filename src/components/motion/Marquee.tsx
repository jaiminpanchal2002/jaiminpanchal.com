"use client";

import { useRef } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from "motion/react";
import { useExperience } from "@/components/layout/ExperienceProvider";
import { cn } from "@/lib/utils";

/**
 * Endless strip that speeds up with the scroll and follows its direction. Decorative (aria-hidden).
 * `items` must be long enough to fill the screen once; the strip renders them twice.
 */
export function Marquee({ items, className, itemClassName, speed = 1.4 }: { items: string[]; className?: string; itemClassName?: string; speed?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root);
  const { reduceMotion } = useExperience();
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 300, damping: 50 });
  const pos = useMotionValue(0);
  const x = useTransform(pos, (v) => `${v}%`);
  const dir = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (!inView || reduceMotion) return;
    const v = velocity.get();
    if (Math.abs(v) > 60) dir.current = v > 0 ? -1 : 1;
    const boost = 1 + Math.min(7, Math.abs(v) / 260);
    pos.set(wrap(-50, 0, pos.get() + dir.current * speed * boost * (Math.min(delta, 50) / 1000)));
  });

  return (
    <div ref={root} aria-hidden className={cn("overflow-hidden", className)}>
      <motion.div className="flex w-max" style={{ x }}>
        {[0, 1].map((k) => (
          <span key={k} className="flex shrink-0">
            {items.map((t, i) => (
              <span key={i} className={itemClassName}>
                {t}
              </span>
            ))}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
