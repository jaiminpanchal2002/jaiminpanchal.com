"use client";

import { useEffect } from "react";
import { useExperience } from "@/components/layout/ExperienceProvider";

/**
 * Lenis smooth scrolling for mouse wheels (touch keeps its native scroll). On by default, can be
 * turned off in the settings panel, never runs under reduced motion. Synced with ScrollTrigger.
 */
export function SmoothScroll() {
  const { smoothScroll, reduceMotion } = useExperience();

  useEffect(() => {
    if (!smoothScroll || reduceMotion) return;
    let cancelled = false;
    let cleanup = () => {};
    (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new Lenis({
        lerp: 0.11,
        stopInertiaOnNavigate: true,
        respectReducedMotion: false, // already resolved above, including the visitor's own override
        // Hand the wheel back to the browser while the intro holds the page still (the menu uses data-lenis-prevent)
        prevent: () => document.documentElement.hasAttribute("data-intro"),
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Same-page links glide. Capture phase, so next/link sees defaultPrevented and does not jump first.
      const onClick = (e: MouseEvent) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']");
        if (!a || a.target === "_blank" || a.hash.length < 2 || a.hash === "#main" || a.origin !== location.origin || a.pathname !== location.pathname) return;
        const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
        if (!target) return;
        e.preventDefault();
        history.pushState(history.state, "", a.hash);
        // Keyboard users continue from the target, as with a native jump
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.style.outline = "none";
        target.focus({ preventScroll: true });
        lenis.scrollTo(target, { duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
      };
      window.addEventListener("click", onClick, true);

      cleanup = () => {
        window.removeEventListener("click", onClick, true);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    })();
    return () => {
      cancelled = true;
      cleanup();
    };
  }, [smoothScroll, reduceMotion]);

  return null;
}
