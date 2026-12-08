"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useExperience } from "@/components/layout/ExperienceProvider";
import { cn } from "@/lib/utils";

/**
 * Face parameters. `open` eye height, `bl`/`br` brow lift, `tilt` brow rotation, `gx`/`gy` gaze,
 * mouth: half width `mw`, corner lift `mc`, opening `mo`, sideways `ms`; `head` tilt in degrees.
 */
type Face = { open: number; bl: number; br: number; tilt: number; gx: number; gy: number; mw: number; mc: number; mo: number; ms: number; head: number };
const faces: Face[] = [
  { open: 15, bl: -4, br: -4, tilt: -3, gx: 0, gy: 1, mw: 24, mc: 5, mo: 2, ms: 0, head: -5 }, // listening
  { open: 14, bl: 4, br: -15, tilt: 2, gx: 8, gy: -7, mw: 17, mc: -1, mo: 1, ms: 8, head: 4 }, // weighing options
  { open: 9, bl: 7, br: 7, tilt: 9, gx: 0, gy: 4, mw: 19, mc: -2, mo: 1, ms: 0, head: 0 }, // deep focus
  { open: 20, bl: -15, br: -15, tilt: -5, gx: 0, gy: 0, mw: 14, mc: 0, mo: 19, ms: 0, head: -3 }, // it works
  { open: 12, bl: -8, br: -8, tilt: -4, gx: 0, gy: 0, mw: 36, mc: 13, mo: 21, ms: 0, head: 4 }, // shipped
];
const notes = ["who is it for?", "scope, then code", "api > queue > db", "tests are green", "shipped"];
const SKIN = "#c98d63";
const SHADE = "#ad7249";
const HAIR = "#1d1512";

export function Mascot({ step, className }: { step: number; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const face = useRef<Face>({ ...faces[0] });
  const look = useRef({ x: 0, y: 0, blink: 1 });
  const { reduceMotion } = useExperience();

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = <T extends SVGElement>(s: string) => el.querySelector<T>(`[data-p="${s}"]`)!;
    const parts = { el: q("eyeL"), er: q("eyeR"), cl: q("clipL"), cr: q("clipR"), pl: q("pupL"), pr: q("pupR"), bl: q("browL"), br: q("browR"), m: q("mouth"), mc: q("mouthClip"), t: q("teeth"), h: q("head") };

    const render = () => {
      const f = face.current;
      const l = look.current;
      const ry = Math.max(0.8, f.open * l.blink);
      for (const p of [parts.el, parts.er, parts.cl, parts.cr]) p.setAttribute("ry", ry.toFixed(2));
      const gaze = `translate(${(f.gx + l.x * 10).toFixed(2)} ${(f.gy + l.y * 7).toFixed(2)})`;
      parts.pl.setAttribute("transform", gaze);
      parts.pr.setAttribute("transform", gaze);
      parts.bl.setAttribute("transform", `translate(194 ${203 + f.bl}) rotate(${f.tilt})`);
      parts.br.setAttribute("transform", `translate(286 ${203 + f.br}) rotate(${-f.tilt})`);
      const cx = 240 + f.ms;
      const y = 340;
      const d = `M${cx - f.mw} ${y - f.mc}Q${cx} ${y + f.mc * 0.7 - f.mo * 0.25} ${cx + f.mw} ${y - f.mc}Q${cx} ${y + f.mc * 0.7 + f.mo * 1.9} ${cx - f.mw} ${y - f.mc}Z`;
      parts.m.setAttribute("d", d);
      parts.mc.setAttribute("d", d);
      parts.t.setAttribute("y", String(y - f.mc - 6));
      parts.t.setAttribute("opacity", f.mc > 6 ? "1" : "0");
      parts.h.setAttribute("transform", `rotate(${(f.head + l.x * 3).toFixed(2)} 240 440) translate(${(l.x * 7).toFixed(2)} ${(l.y * 5).toFixed(2)})`);
    };

    const to = gsap.to(face.current, { ...faces[step % faces.length], duration: reduceMotion ? 0 : 0.7, ease: "back.out(1.6)", onUpdate: render, onComplete: render });
    render();
    if (reduceMotion) return () => void to.kill();

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      gsap.to(look.current, {
        x: gsap.utils.clamp(-1, 1, (e.clientX - r.left - r.width / 2) / (window.innerWidth / 2)),
        y: gsap.utils.clamp(-1, 1, (e.clientY - r.top - r.height * 0.45) / (window.innerHeight / 2)),
        duration: 0.5,
        ease: "power2.out",
        overwrite: "auto",
        onUpdate: render,
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    const blink = gsap.timeline({ repeat: -1, repeatDelay: 3.4, delay: 2, onUpdate: render }).to(look.current, { blink: 0.05, duration: 0.07, overwrite: false }).to(look.current, { blink: 1, duration: 0.11, overwrite: false });
    return () => {
      window.removeEventListener("pointermove", move);
      to.kill();
      blink.kill();
    };
  }, [step, reduceMotion]);

  return (
    <div ref={root} className={cn("relative", className)}>
      <span key={`disc-${step}`} aria-hidden className="mascot-disc absolute left-1/2 top-[7%] -z-10 aspect-square w-[88%] -translate-x-1/2 rounded-full bg-ochre" />
      <svg viewBox="0 0 480 560" role="img" aria-label="Illustration of Jaimin: short dark hair, beard and thick black glasses" className="block h-full w-full overflow-visible">
        <defs>
          <clipPath id="m-l"><ellipse data-p="clipL" cx="194" cy="252" rx="23" ry="15" /></clipPath>
          <clipPath id="m-r"><ellipse data-p="clipR" cx="286" cy="252" rx="23" ry="15" /></clipPath>
          <clipPath id="m-m"><path data-p="mouthClip" d="M216 340Q240 348 264 340Q240 352 216 340Z" /></clipPath>
        </defs>

        {/* Shirt, open collar */}
        <path d="M28 560C34 486 92 458 184 438L240 470L296 438C388 458 446 486 452 560Z" fill="#5d2b3f" />
        <path d="M92 560C92 528 98 506 108 488M388 560C388 528 382 506 372 488" stroke="#4a2032" strokeWidth="5" fill="none" strokeLinecap="round" />
        <path d="M192 380H288V440L240 520L192 440Z" fill={SKIN} />
        <path d="M192 398C210 430 270 430 288 398V424C268 450 212 450 192 424Z" fill={SHADE} />
        <path d="M190 430L240 520L206 548L158 452Z" fill="#6f3650" />
        <path d="M290 430L240 520L274 548L322 452Z" fill="#6f3650" />
        <path d="M240 520V560" stroke="#4a2032" strokeWidth="4" />
        <circle cx="248" cy="544" r="4" fill="#d8b7a6" />

        <g data-p="head" transform="rotate(-5 240 440)">
          <ellipse cx="142" cy="264" rx="19" ry="31" fill={SKIN} />
          <ellipse cx="338" cy="264" rx="19" ry="31" fill={SKIN} />
          <path d="M140 250c8 4 9 20 4 28M340 250c-8 4-9 20-4 28" stroke={SHADE} strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Hair behind the face, so no background shows at the temples */}
          <path d="M145 244C136 90 344 90 335 244Z" fill="#3a2b25" />
          <path d="M148 206C148 112 332 112 332 206L331 290C328 358 288 392 240 392C192 392 152 358 149 290Z" fill={SKIN} />

          {/* Beard and moustache in one shape, cut away around the mouth */}
          <path d="M147 240C152 272 158 300 176 318C190 326 204 314 222 309C232 306 248 306 258 309C276 314 290 326 304 318C322 300 328 272 333 240L333 292C330 364 290 402 240 402C190 402 150 364 147 292Z" fill={HAIR} />
          <path data-p="mouth" d="M216 340Q240 348 264 340Q240 352 216 340Z" fill="#7c2a2c" stroke="#c9806d" strokeWidth="6" strokeLinejoin="round" />
          <g clipPath="url(#m-m)">
            <rect data-p="teeth" x="190" y="326" width="100" height="20" fill="#fffaf2" opacity="0" />
          </g>

          <path d="M240 256C234 278 226 290 230 297C235 303 246 303 251 297" stroke={SHADE} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />

          {/* Hair: faded sides, brushed-up top */}
          <path d="M147 244C136 214 136 176 148 158L166 178C156 196 154 218 153 244ZM333 244C344 214 344 176 332 158L314 178C324 196 326 218 327 244Z" fill="#3a2b25" />
          <path d="M145 190C124 128 160 82 214 78C262 54 338 76 344 128C350 152 344 174 337 190C332 172 322 160 306 154C276 160 246 154 226 146C206 160 176 158 162 168C154 174 149 182 145 190Z" fill={HAIR} />
          <path d="M184 132C196 110 218 98 240 98M226 128C242 108 268 98 292 104M274 132C286 120 304 116 318 124" stroke="#4b3931" strokeWidth="5" fill="none" strokeLinecap="round" />

          <path data-p="browL" d="M-30 5Q-4 -9 29 2" transform="translate(194 199)" stroke={HAIR} strokeWidth="12" fill="none" strokeLinecap="round" />
          <path data-p="browR" d="M-29 2Q4 -9 30 5" transform="translate(286 199)" stroke={HAIR} strokeWidth="12" fill="none" strokeLinecap="round" />

          {[["L", 194, "m-l"], ["R", 286, "m-r"]].map(([k, x, clip]) => (
            <g key={k}>
              <ellipse data-p={`eye${k}`} cx={x} cy="252" rx="23" ry="15" fill="#fffaf2" />
              <g clipPath={`url(#${clip})`}>
                <g data-p={`pup${k}`}>
                  <circle cx={x} cy="252" r="11.5" fill="#4a2a1b" />
                  <circle cx={x} cy="252" r="6" fill="#120a07" />
                  <circle cx={Number(x) - 4} cy="247" r="3.200" fill="#fff" />
                </g>
              </g>
            </g>
          ))}

          {/* Glasses */}
          <g fill="none" stroke="#0e0b0a" strokeWidth="11" strokeLinejoin="round">
            <rect x="155" y="221" width="76" height="62" rx="17" fill="#fff" fillOpacity=".1" />
            <rect x="249" y="221" width="76" height="62" rx="17" fill="#fff" fillOpacity=".1" />
            <path d="M231 244Q240 236 249 244M155 238L140 242M325 238L340 242" />
          </g>
          <path d="M168 238L184 232M262 238L278 232" stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" />
        </g>
      </svg>
      <span key={step} aria-hidden className="mascot-note font-hand">
        {notes[step % notes.length]}
      </span>
    </div>
  );
}
