"use client";

import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { Mascot } from "./Mascot";
import { Ghost, TwoTone } from "@/components/ui/TwoTone";
import { cn } from "@/lib/utils";

/**
 * How he works, told by a face. The stage sticks while the visitor scrolls through the steps;
 * the mascot's expression follows. Without JS or with reduced motion it is a plain list.
 */
export function Process({ steps }: { steps: { title: string; body: string }[] }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length)));
    setActive((cur) => (cur === next ? cur : next));
  });

  // The mascot climbs into the stage as it arrives. A CSS variable, so the static list is unaffected.
  const { scrollYProgress: arrival } = useScroll({ target: ref, offset: ["start end", "start start"] });
  useMotionValueEvent(arrival, "change", (v) => ref.current?.style.setProperty("--below", (1 - v).toFixed(3)));

  return (
    <section ref={ref} aria-labelledby="process-title" className="process bg-denim text-ink" style={{ "--steps": steps.length } as React.CSSProperties}>
      <div className="process-stage relative isolate overflow-hidden">
        <Ghost className="-z-10 [--ghost-ink:var(--ink)]" />
        <div className="process-head">
          <TwoTone id="process-title" text={["Full stack,", "with a plan."]} className="max-w-[7ch] text-[clamp(3rem,8.4vw,8rem)]" />
        </div>
        <Mascot step={active} className="process-mascot" />
        <ol className="process-steps">
          {steps.map((s, i) => (
            <li key={s.title} data-active={i === active || undefined}>
              <h3 className="text-[clamp(1.5rem,2.9vw,2.6rem)] font-extrabold leading-[1.04] tracking-[-0.035em]">{s.title}</h3>
              <p className="mt-2 max-w-[34ch] font-medium">{s.body}</p>
            </li>
          ))}
        </ol>
        <div aria-hidden className="process-ticks">
          {steps.map((s, i) => (
            <span key={s.title} className={cn("block h-2 rounded-full border-[1.5px] border-ink transition-[width,background-color] duration-300", i === active ? "w-10 bg-ochre" : i < active ? "w-5 bg-ink" : "w-5")} />
          ))}
        </div>
      </div>
    </section>
  );
}
