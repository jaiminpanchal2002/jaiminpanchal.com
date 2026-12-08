"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useExperience } from "@/components/layout/ExperienceProvider";

const MAP = "/images/jaimin-cutout-map.webp"; // small copy of the cutout, used for particle colours
const HOLE = 95; // radius in px of the hole the mouse opens
const STRIDE = 8; // homeX, homeY, x, y, vx, vy, scatterX, scatterY

/**
 * The owner's photo, cut out, on an ochre disc. Particles in the photo's own colours assemble
 * first and the photo fades in over them (CSS only, so it appears even if the canvas fails).
 * Scrolling away scatters them again, and the mouse opens a hole in the photo where they dodge it.
 * Reduced motion and no JS: just the photo.
 */
export function HeroPortrait({ name }: { name: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLSpanElement>(null);
  const { reduceMotion } = useExperience();

  useEffect(() => {
    const canvas = canvasRef.current;
    const figure = figureRef.current;
    const photo = photoRef.current;
    const ctx = canvas?.getContext("2d");
    const hero = canvas?.closest("section");
    if (!canvas || !figure || !photo || !ctx || !hero || reduceMotion) return;

    let raf = 0;
    let visible = true;
    let disposed = false;
    let awake = 90; // frames left to simulate; the loop idles once everything has settled
    let count = 0;
    let dot = 3;
    let dpr = 1;
    let data = new Float32Array(0);
    let groups: { to: number; color: string }[] = [];
    let built = "";
    const origin = { x: 0, y: 0, w: 0, h: 0 }; // the figure inside the hero
    let assembling = true; // until the photo has faded in over the dots
    let lastScatter = 0;
    const disc = discRef.current;
    // Pointer in hero coordinates; `hole` and the lean ease towards their targets every frame
    const mouse = { x: 0, y: 0, on: 0, hole: 0, tx: 0, ty: 0, lx: 0, ly: 0 };
    const img = new window.Image();

    const build = () => {
      if (!img.naturalWidth) return;
      const heroBox = hero.getBoundingClientRect();
      const box = figure.getBoundingClientRect();
      built = `${hero.clientWidth}x${hero.clientHeight}`;
      Object.assign(origin, { x: box.left - heroBox.left, y: box.top - heroBox.top, w: box.width, h: box.height });
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(hero.clientWidth * dpr);
      canvas.height = Math.round(hero.clientHeight * dpr);

      const W = img.naturalWidth;
      const H = img.naturalHeight;
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.drawImage(img, 0, 0);
      const px = octx.getImageData(0, 0, W, H).data;

      // Points grouped by quantised colour, so a frame needs few fillStyle changes.
      const buckets = new Map<string, number[]>();
      const step = box.width < 340 ? 3.4 : 4;
      dot = step * 0.78;
      for (let y = 0; y < box.height; y += step) {
        for (let x = 0; x < box.width; x += step) {
          const i = (Math.floor((y / box.height) * H) * W + Math.floor((x / box.width) * W)) * 4;
          // Solid here and two pixels to each side: dots never stick out past the photo's edge
          if (px[i + 3] < 200 || !(px[i - 5] > 200) || !(px[i + 11] > 200)) continue;
          const q = (v: number) => Math.min(255, Math.round(v / 36) * 36 + 8);
          const key = `rgb(${q(px[i])} ${q(px[i + 1])} ${q(px[i + 2])})`;
          const list = buckets.get(key);
          if (list) list.push(x, y);
          else buckets.set(key, [x, y]);
        }
      }
      count = [...buckets.values()].reduce((n, b) => n + b.length / 2, 0);
      data = new Float32Array(count * STRIDE);
      groups = [];
      let n = 0;
      for (const [color, list] of buckets) {
        for (let j = 0; j < list.length; j += 2, n++) {
          const o = n * STRIDE;
          data[o] = box.left - heroBox.left + list[j];
          data[o + 1] = box.top - heroBox.top + list[j + 1];
          data[o + 2] = data[o] + (Math.random() - 0.5) * 900;
          data[o + 3] = data[o + 1] + (Math.random() - 0.5) * 700;
          data[o + 6] = (Math.random() - 0.5) * 900;
          data[o + 7] = (Math.random() - 0.8) * 620;
        }
        groups.push({ to: n, color });
      }
      awake = 120;
      assembling = true;
    };

    const tick = () => {
      raf = 0;
      if (disposed || !visible) return;
      raf = requestAnimationFrame(tick);
      if (document.documentElement.hasAttribute("data-intro")) return; // wait behind the intro cover

      const top = hero.getBoundingClientRect().top;
      const scatter = Math.min(1, Math.max(0, (-top / window.innerHeight - 0.12) / 0.75));
      if (scatter !== lastScatter) awake = Math.max(awake, 60);
      lastScatter = scatter;
      const opening = mouse.on * (1 - Math.min(1, scatter * 5));
      mouse.hole += (opening - mouse.hole) * 0.12;
      mouse.lx += (mouse.tx - mouse.lx) * 0.07;
      mouse.ly += (mouse.ty - mouse.ly) * 0.07;
      const moving = mouse.hole > 0.01 || Math.abs(mouse.tx - mouse.lx) + Math.abs(mouse.ty - mouse.ly) > 0.02;
      if (moving) awake = Math.max(awake, 2);
      if (awake <= 0) return;
      awake--;
      if (awake === 0) assembling = false;

      photo.style.opacity = String(Math.max(0, 1 - scatter * 5));
      const px = mouse.lx * 10;
      const py = mouse.ly * 6;
      photo.style.translate = `${px.toFixed(2)}px ${py.toFixed(2)}px`;
      if (disc) disc.style.translate = `${(-px * 1.6).toFixed(2)}px ${(-py * 1.6).toFixed(2)}px`;
      const radius = mouse.hole * HOLE;
      const open = radius > 2 && !assembling;
      const mask = open ? `radial-gradient(circle ${radius.toFixed(1)}px at ${(mouse.x - origin.x - px).toFixed(1)}px ${(mouse.y - origin.y - py).toFixed(1)}px, transparent 55%, #000 100%)` : "";
      photo.style.maskImage = mask;
      photo.style.setProperty("-webkit-mask-image", mask);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, hero.clientWidth, hero.clientHeight);
      if (!assembling && scatter === 0 && !open) return; // the photo covers the dots
      ctx.globalAlpha = 1 - scatter * 0.9;
      let i = 0;
      for (const g of groups) {
        ctx.fillStyle = g.color;
        for (; i < g.to; i++) {
          const o = i * STRIDE;
          if (open) {
            const dx = data[o + 2] - mouse.x;
            const dy = data[o + 3] - mouse.y;
            const d = Math.hypot(dx, dy) || 1;
            if (d < radius) {
              const push = ((radius - d) / radius) * 2.6;
              data[o + 4] += (dx / d) * push;
              data[o + 5] += (dy / d) * push;
            }
          }
          data[o + 4] = (data[o + 4] + (data[o] + px + data[o + 6] * scatter - data[o + 2]) * 0.05) * 0.84;
          data[o + 5] = (data[o + 5] + (data[o + 1] + py + data[o + 7] * scatter - data[o + 3]) * 0.05) * 0.84;
          data[o + 2] += data[o + 4];
          data[o + 3] += data[o + 5];
          ctx.fillRect(data[o + 2], data[o + 3], dot, dot);
        }
      }
    };
    const play = () => {
      if (!raf && visible && count) raf = requestAnimationFrame(tick);
    };

    img.onload = () => {
      if (disposed) return;
      build();
      play();
    };
    img.src = MAP;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.tx = (mouse.x / r.width - 0.5) * 2;
      mouse.ty = (mouse.y / r.height - 0.5) * 2;
      mouse.on = mouse.x > origin.x && mouse.x < origin.x + origin.w && mouse.y > origin.y && mouse.y < origin.y + origin.h ? 1 : 0;
    };
    const leave = () => {
      mouse.on = mouse.tx = mouse.ty = 0;
    };
    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", leave);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      play();
    });
    io.observe(hero);

    let timer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      if (!built || built === `${hero.clientWidth}x${hero.clientHeight}`) return;
      clearTimeout(timer);
      timer = setTimeout(build, 200);
    });
    ro.observe(hero);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      io.disconnect();
      ro.disconnect();
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      photo.style.cssText = "";
      if (disc) disc.style.translate = "";
    };
  }, [reduceMotion]);

  return (
    <div className="hero-portrait">
      <div ref={figureRef} className="hero-figure">
        <span ref={discRef} aria-hidden className="hero-disc" />
        {/* The canvas is positioned against the hero section, so particles can fly past the figure */}
        <div ref={photoRef} className="relative -z-[1] size-full">
          <Image src="/images/jaimin-cutout.webp" alt={`${name} in sunglasses and a dark plum shirt, one hand in a jeans pocket`} width={968} height={1628} priority sizes="(min-width: 1024px) 560px, 60vw" className="hero-photo size-full object-contain" />
        </div>
      </div>
      <canvas ref={canvasRef} aria-hidden className="hero-particles" />
    </div>
  );
}
