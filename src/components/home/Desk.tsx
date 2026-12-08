"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { animate, inView, motion, motionValue, type MotionValue } from "motion/react";
import { useExperience } from "@/components/layout/ExperienceProvider";
import { TwoTone } from "@/components/ui/TwoTone";
import { cn } from "@/lib/utils";
import type { Profile } from "@/content/types";

type Item = { id: string; x: number; y: number; r: number; className: string; node: React.ReactNode; href?: string };

const matButton = "pressable btn-pop h-11 rounded-full border-[1.5px] border-paper/70 px-5 font-bold hover:bg-paper hover:text-ink";
const card = "rounded-md px-5 py-4 font-extrabold leading-none tracking-[-0.03em]";
const pill = "rounded-full px-4 py-2.5 font-bold";
const disc = "grid size-20 place-items-center rounded-full text-sm font-extrabold sm:size-24 sm:text-base";
const note = "font-hand w-28 px-3 pb-6 pt-3 text-xl leading-[1.05] sm:w-36 sm:text-2xl";

function items(profile: Profile): Item[] {
  const social = (platform: string) => profile.socialLinks.find((s) => s.platform === platform)?.url;
  const list: Item[] = [
    {
      id: "photo", x: 5, y: 9, r: -7, className: "w-28 bg-white p-2 pb-7 sm:w-48",
      node: <Image src="/images/jaimin-desk.webp" alt="" width={180} height={240} draggable={false} className="pointer-events-none aspect-[3/4] w-full object-cover" />,
    },
    { id: "role", x: 37, y: 7, r: 4, className: cn(card, "bg-ochre text-xl sm:text-4xl"), node: <>AI full stack<br />developer</> },
    { id: "pm", x: 34, y: 36, r: -5, className: cn(card, "bg-blush text-lg sm:text-3xl"), node: "& project manager" },
    { id: "todo", x: 68, y: 33, r: 5, className: cn(note, "bg-[#ffe27a]"), node: <>to do:<br />your idea</> },
    { id: "done", x: 80, y: 56, r: -6, className: cn(note, "bg-[#ffc9b5]"), node: <>done:<br />10,000+ orders a month</> },
    { id: "chai", x: 37, y: 58, r: 0, className: "w-24 rounded-full sm:w-32", node: <Chai /> },
    { id: "glasses", x: 5, y: 72, r: 9, className: "desk-flat w-32 sm:w-48", node: <Specs /> },
    { id: "laravel", x: 56, y: 60, r: -4, className: cn(pill, "bg-paper"), node: "Laravel" },
    { id: "python", x: 55, y: 79, r: 5, className: cn(pill, "bg-denim"), node: "Python" },
    { id: "node", x: 68, y: 86, r: -3, className: cn(pill, "bg-sand"), node: "Node.js" },
  ];
  const links: [string, string | undefined, number, number, number, string][] = [
    ["GitHub", social("github"), 77, 6, 8, "bg-paper"],
    ["LinkedIn", social("linkedin"), 88, 24, -6, "bg-denim"],
    ["Email", profile.email && `mailto:${profile.email}`, 24, 54, -8, "bg-ochre"],
  ];
  for (const [label, href, x, y, r, bg] of links) if (href) list.push({ id: label, x, y, r, className: cn(disc, bg), node: label, href });
  return list;
}

/** Drag-around desk mat. The round stickers are real links. */
export function Desk({ profile }: { profile: Profile }) {
  const mat = useRef<HTMLDivElement>(null);
  const { reduceMotion } = useExperience();
  const [things] = useState(() => items(profile).map((it) => ({ ...it, mx: motionValue(0), my: motionValue(0), mr: motionValue(it.r), mo: motionValue(1) })));
  const [dropped, setDropped] = useState(false);
  const [order, setOrder] = useState<string[]>([]);
  const dragged = useRef(false);

  const go = useCallback(
    (v: MotionValue<number>, to: number, bounce = 0.25) => {
      if (reduceMotion) v.set(to);
      else animate(v, to, { type: "spring", bounce, duration: 0.9 });
    },
    [reduceMotion],
  );

  const tidy = useCallback(() => {
    for (const t of things) {
      go(t.mx, 0);
      go(t.my, 0);
      go(t.mr, t.r);
    }
    setDropped(false);
  }, [things, go]);

  /** Runs `place` for every visible sticker with its element and the mat. */
  const each = (place: (t: (typeof things)[number], el: HTMLElement, box: HTMLElement) => void) => {
    const box = mat.current;
    if (!box) return;
    for (const t of things) {
      const el = box.querySelector<HTMLElement>(`[data-thing="${t.id}"]`);
      if (el?.offsetWidth) place(t, el, box);
    }
  };

  const shuffle = () => {
    setDropped(false);
    each((t, el, box) => {
      go(t.mx, Math.random() * (box.clientWidth - el.offsetWidth) - el.offsetLeft);
      go(t.my, Math.random() * (box.clientHeight - el.offsetHeight) - el.offsetTop);
      go(t.mr, Math.random() * 24 - 12);
    });
  };

  const drop = () => {
    if (dropped) return tidy();
    setDropped(true);
    each((t, el, box) => {
      go(t.my, box.clientHeight - el.offsetHeight - 6 - el.offsetTop, 0.55);
      go(t.mr, Math.random() * 30 - 15);
    });
  };

  // Everything falls onto the mat the first time it comes into view.
  useEffect(() => {
    const box = mat.current;
    if (!box || reduceMotion || box.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    let stop = () => {};
    let lifted = false;
    // A frame later: the reduced motion preference is only known after hydration, and then this is cancelled.
    const raf = requestAnimationFrame(() => {
      lifted = true;
      for (const t of things) {
        t.my.set(-320);
        t.mo.set(0);
      }
      stop = inView(
        box,
        () => {
          things.forEach((t, i) => {
            const delay = i * 0.06;
            animate(t.mo, 1, { duration: 0.2, delay });
            animate(t.my, 0, { type: "spring", bounce: 0.45, duration: 1.1, delay });
            animate(t.mr, [t.r + (i % 2 ? 24 : -24), t.r], { type: "spring", bounce: 0.5, duration: 1.2, delay });
          });
        },
        { amount: 0.25 },
      );
    });
    return () => {
      cancelAnimationFrame(raf);
      stop();
      if (!lifted) return;
      for (const t of things) {
        t.my.jump(0);
        t.mr.jump(t.r);
        t.mo.jump(1);
      }
    };
  }, [things, reduceMotion]);

  // Offsets are in pixels, so a resize could strand a sticker outside the mat.
  useEffect(() => {
    let w = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === w) return;
      w = window.innerWidth;
      tidy();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [tidy]);

  return (
    <section aria-labelledby="desk-title" className="relative bg-ink pb-8 pt-[var(--space-section)] text-paper">
      <div className="container-site">
        <TwoTone id="desk-title" text={["My desk", "is open."]} />
        <div ref={mat} className="desk-mat mt-12">
          {things.map((t) => (
            <motion.div
              key={t.id}
              data-thing={t.id}
              drag
              dragConstraints={mat}
              dragElastic={0.08}
              dragMomentum={!reduceMotion}
              onPointerDown={() => {
                dragged.current = false;
                setOrder((o) => [...o.filter((x) => x !== t.id), t.id]);
              }}
              onDragStart={() => {
                dragged.current = true;
              }}
              whileHover={reduceMotion ? undefined : { scale: 1.05 }}
              whileDrag={{ scale: 1.08 }}
              className={cn("desk-thing", t.className)}
              style={{ left: `calc(${t.x}% * var(--desk-k, 1))`, top: `${t.y}%`, x: t.mx, y: t.my, rotate: t.mr, opacity: t.mo, zIndex: order.indexOf(t.id) + 1 }}
            >
              {t.href ? (
                <a
                  href={t.href}
                  draggable={false}
                  onClick={(e) => {
                    if (dragged.current) e.preventDefault(); // a drag is not a click
                  }}
                  {...(t.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid size-full place-items-center rounded-full"
                >
                  {t.node}
                </a>
              ) : (
                t.node
              )}
            </motion.div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 pr-16">
          <p className="mr-auto text-paper/80">Pick things up and move them around.</p>
          <button type="button" onClick={shuffle} className={matButton}>
            Shuffle
          </button>
          <button type="button" onClick={drop} className={matButton}>
            {dropped ? "Tidy up" : "Drop everything"}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Cup of chai from above. */
function Chai() {
  return (
    <svg viewBox="0 0 120 120" className="block w-full" aria-hidden>
      <circle cx="60" cy="60" r="59" fill="#f4ede0" />
      <circle cx="60" cy="60" r="46" fill="#e2d7c4" />
      <path d="M92 46c18-4 24 22 4 24" fill="none" stroke="#fffaf0" strokeWidth="9" strokeLinecap="round" />
      <circle cx="58" cy="60" r="37" fill="#fffaf0" />
      <circle cx="58" cy="60" r="31" fill="#b9753d" />
      <path d="M40 52c8-12 28-14 36-2" fill="none" stroke="#d79a63" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function Specs() {
  return (
    <svg viewBox="0 0 200 92" className="block w-full" aria-hidden fill="none" stroke="#0e0b0a" strokeWidth="11" strokeLinejoin="round" strokeLinecap="round">
      <path d="M10 34L26 8M190 34L174 8" strokeWidth="7" />
      <rect x="9" y="28" width="78" height="56" rx="17" fill="#fff" fillOpacity=".22" />
      <rect x="113" y="28" width="78" height="56" rx="17" fill="#fff" fillOpacity=".22" />
      <path d="M87 48q13-11 26 0" />
    </svg>
  );
}
