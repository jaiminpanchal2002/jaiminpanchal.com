"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useExperience } from "@/components/layout/ExperienceProvider";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

// The request path of FeedbackIQ (a real project): accept fast, queue, classify, store.
const boxes = [
  { label: "POST /feedback", who: 0, at: "left-[7%] top-[57%]" },
  { label: "redis queue", who: 1, at: "right-[17%] top-[17%]" },
  { label: "llm classify", who: 0, at: "right-[6%] top-[39%]" },
  { label: "mysql", who: 1, at: "right-[27%] bottom-[8%]" },
];
const cursors = [
  { name: "developer", color: "bg-ochre" },
  { name: "project manager", color: "bg-denim" },
];

/** Two cursors, his two jobs, sketching a system behind the portrait. Decorative, desktop only. */
export function SystemSketch() {
  const root = useRef<HTMLDivElement>(null);
  const { reduceMotion } = useExperience();

  useGSAP(
    () => {
      const el = root.current;
      if (!el || reduceMotion || !window.matchMedia("(min-width: 1280px)").matches) return;
      const nodes = gsap.utils.toArray<HTMLElement>("[data-box]");
      const pos = (b: HTMLElement, end: boolean) => () => ({ x: b.offsetLeft + (end ? b.offsetWidth : 0), y: b.offsetTop + (end ? b.offsetHeight : 0) });
      gsap.set("[data-cursor]", { opacity: 1 });
      gsap.set(nodes, { opacity: 0 });
      cursors.forEach((_, c) => {
        const cur = `[data-cursor="${c}"]`;
        const mine = nodes.filter((_, i) => boxes[i].who === c);
        gsap.set(cur, { x: el.offsetWidth * (c ? 0.9 : 0.1), y: el.offsetHeight * 0.95 });
        const tl = gsap.timeline({ repeat: -1, delay: 1.4 + c * 1.6, repeatDelay: 0.8 });
        for (const b of mine) {
          tl.to(cur, { x: () => pos(b, false)().x, y: () => pos(b, false)().y, duration: 1.5, ease: "power2.inOut" })
            .set(b, { opacity: 1 })
            .fromTo(b, { clipPath: "inset(0% 100% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power2.inOut" })
            .to(cur, { x: () => pos(b, true)().x, y: () => pos(b, true)().y, duration: 0.9, ease: "power2.inOut" }, "<")
            .to(cur, { x: "+=34", y: "+=26", duration: 1.1, ease: "sine.inOut" });
        }
        tl.to(mine, { opacity: 0, duration: 1 }, "+=1.6");
      });
    },
    { scope: root, dependencies: [reduceMotion] },
  );

  return (
    <div ref={root} aria-hidden className="pointer-events-none absolute inset-0 -z-10 hidden xl:block">
      {boxes.map((b) => (
        <div key={b.label} data-box className={cn("absolute grid h-24 w-44 place-items-center border-[1.5px] font-mono text-xs opacity-30", b.who ? "border-denim/50 text-denim/70" : "border-ochre/45 text-ochre/70", b.at)}>
          {b.label}
        </div>
      ))}
      {cursors.map((c, i) => (
        <div key={c.name} data-cursor={i} className="absolute left-0 top-0 opacity-0">
          <svg viewBox="0 0 24 24" className="size-5 fill-ink stroke-paper" strokeWidth="1.8" strokeLinejoin="round">
            <path d="M2 2l7 19 2.7-7.8L20 10.600z" />
          </svg>
          <span className={cn("absolute left-4 top-5 whitespace-nowrap px-2 py-0.5 text-xs font-bold text-ink", c.color)}>{c.name}</span>
        </div>
      ))}
    </div>
  );
}
