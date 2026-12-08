"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const KEY = "jp-intro-seen";
const DURATION = 1500;

/**
 * Optional opening sequence (home page, once per session).
 * The name rises letter by letter beside a counter, then the cover lifts off the page,
 * which is already rendered underneath.
 *
 * Never blocks: Skip button, Escape or any click ends it; reduced motion never starts it;
 * a boot-script safety timeout removes the cover even if this component fails to load.
 */
export function Intro({ enabled }: { enabled: boolean }) {
  const [active, setActive] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const counter = useRef<HTMLSpanElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    setLeaving(true);
    setTimeout(() => {
      document.documentElement.removeAttribute("data-intro");
      setActive(false);
    }, 850);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.hasAttribute("data-intro")) return;
    if (!enabled) {
      root.removeAttribute("data-intro");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActive(true);
  }, [enabled]);

  useEffect(() => {
    if (!active || leaving) return;
    skipRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && finish();
    window.addEventListener("keydown", onKey);
    const t = setTimeout(finish, DURATION);

    // The counter writes text directly: no React render per frame.
    let raf = 0;
    const start = performance.now();
    const count = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - start) / (DURATION - 250)));
      if (counter.current) counter.current.textContent = `${Math.round(p * 100)}%`;
      if (p < 1) raf = requestAnimationFrame(count);
    };
    raf = requestAnimationFrame(count);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
    };
  }, [active, leaving, finish]);

  if (!active) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Intro animation"
      onClick={finish}
      data-leaving={leaving || undefined}
      className="intro fixed inset-0 z-[var(--z-intro)] grid place-items-center bg-ink text-paper transition-[clip-path] delay-200 duration-[650ms] ease-[var(--ease-in-out)]"
      style={{ clipPath: leaving ? "inset(0 0 100% 0)" : "inset(0 0 0 0)" }}
    >
      <p className="flex overflow-hidden px-[0.06em] pb-[0.1em] text-[clamp(5rem,20vw,17rem)] font-extrabold leading-none tracking-[-0.06em]">
        <span className="sr-only">Jaimin</span>
        {[..."Jaimin"].map((ch, i) => (
          <span key={i} aria-hidden className="intro-letter" style={{ "--i": i } as React.CSSProperties}>
            {ch}
          </span>
        ))}
      </p>
      <span ref={counter} aria-hidden className="absolute bottom-8 left-[var(--gutter)] font-mono text-sm text-ochre">
        0%
      </span>
      <button
        ref={skipRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
        className="pressable absolute bottom-6 right-[var(--gutter)] z-10 h-11 rounded-full border-[1.5px] border-paper/70 px-5 font-bold hover:bg-paper hover:text-ink"
      >
        Skip intro
      </button>
    </div>
  );
}
