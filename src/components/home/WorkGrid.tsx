"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useExperience } from "@/components/layout/ExperienceProvider";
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
      <div role="group" aria-label="Filter projects" className="mt-8 flex flex-wrap gap-2">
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
      </div>
      <ul className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-12">
        {shown.map((c, i) => {
          const span = filter ? (shown.length % 3 === 0 ? "md:col-span-4" : "md:col-span-6") : spans[i % spans.length];
          const height = filter ? "" : i < 2 || i > 4 ? "md:aspect-auto md:h-[clamp(17rem,31vw,27rem)]" : "md:aspect-auto md:h-[clamp(13rem,21vw,19rem)]";
          return (
            <li key={`${filter}-${c.slug}`} className={cn("card-in min-w-0", span)} style={{ "--i": i } as React.CSSProperties}>
              <Card card={c} wide={span !== "md:col-span-4"} height={height} />
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Card({ card, wide, height }: { card: WorkCard; wide: boolean; height: string }) {
  const { reduceMotion } = useExperience();

  // Writes CSS variables on the element: no React render per pointer move.
  const move = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${(-((e.clientY - r.top) / r.height - 0.5) * 7).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(((e.clientX - r.left) / r.width - 0.5) * 7).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  const leave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <Link href={`/work/${card.slug}`} onPointerMove={move} onPointerLeave={leave} className="work-card group">
      <div className={cn("work-frame relative aspect-[3/2]", height)}>
        {card.image ? (
          <Image
            src={card.image.src}
            alt={card.image.alt}
            fill
            sizes={wide ? "(min-width: 768px) 58vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
            className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out)] [@media(hover:hover)]:group-hover:scale-[1.04]"
          />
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
