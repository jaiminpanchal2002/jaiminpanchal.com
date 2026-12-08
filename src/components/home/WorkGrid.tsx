"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useExperience } from "@/components/layout/ExperienceProvider";
import { usePointerVars } from "@/components/motion/Pointer";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import type { projectImage } from "@/content/previews";

export type WorkCard = { slug: string; title: string; category: string; summary: string; image: ReturnType<typeof projectImage> };

const VISIBLE = 7;
// Twelfths: 7 + 5, then 4 + 4 + 4, then 5 + 7
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4", "md:col-span-5", "md:col-span-7"];

export function WorkGrid({ cards }: { cards: WorkCard[] }) {
  const [filter, setFilter] = useState<string | null>(null);
  // Only categories with enough projects to be worth filtering by.
  const filters = useMemo(() => {
    const count = new Map<string, number>();
    for (const c of cards) count.set(c.category, (count.get(c.category) ?? 0) + 1);
    return [...count].filter(([, n]) => n > 1).map(([name]) => name);
  }, [cards]);
  const shown = filter ? cards.filter((c) => c.category === filter).slice(0, 6) : cards.slice(0, VISIBLE);

  return (
    <>
      <Reveal variant="stagger" role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
        {[null, ...filters].map((f) => (
          <button
            key={f ?? "all"}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn("pressable h-11 rounded-full border-[1.5px] border-line-strong px-4 font-bold", filter === f ? "bg-fg text-bg" : "bg-bg hover:bg-ochre hover:text-ink")}
          >
            {f ?? "All"}
          </button>
        ))}
      </Reveal>
      <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-12">
        {shown.map((c, i) => {
          const span = filter ? (shown.length % 3 === 0 ? "md:col-span-4" : "md:col-span-6") : spans[i % spans.length];
          const height = filter ? "" : i < 2 || i > 4 ? "md:aspect-auto md:h-[clamp(17rem,31vw,27rem)]" : "md:aspect-auto md:h-[clamp(13rem,21vw,19rem)]";
          return (
            <Reveal as="li" key={`${filter}-${c.slug}`} variant={i % 2 ? "right" : "left"} delay={(i % 3) * 70} className={cn("min-w-0", span)}>
              <Card card={c} wide={span !== "md:col-span-4"} height={height} />
            </Reveal>
          );
        })}
      </ul>
    </>
  );
}

function Card({ card, wide, height }: { card: WorkCard; wide: boolean; height: string }) {
  const { reduceMotion } = useExperience();

  const pointer = usePointerVars();
  const frame = useRef<HTMLDivElement>(null);
  // The picture is a little taller than its frame and slides inside it
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <Link href={`/work/${card.slug}`} {...pointer} className="work-card group">
      <div ref={frame} className={cn("work-frame relative aspect-[3/2]", height)}>
        {card.image ? (
          <motion.div className="absolute inset-x-0 -inset-y-[6%]" style={reduceMotion ? undefined : { y }}>
            <Image
              src={card.image.src}
              alt={card.image.alt}
              fill
              sizes={wide ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
              className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.04]"
            />
          </motion.div>
        ) : (
          <span aria-hidden className="display absolute inset-0 grid place-items-center bg-sand p-6 text-center text-5xl text-ink">
            {card.title}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-[clamp(1.35rem,2vw,1.85rem)] font-extrabold leading-tight tracking-[-0.03em]">{card.title}</h3>
      <p className="mt-1 text-fg-2">{card.summary}</p>
      <span aria-hidden className="work-view">
        View
      </span>
    </Link>
  );
}
