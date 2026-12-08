"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { useExperience } from "@/components/layout/ExperienceProvider";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * The hero h1. Its letters drift apart with the portrait's particles on scroll and come back on the
 * way up. Split in the browser only: the server HTML stays plain text.
 */
export function HeroLetters({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { reduceMotion } = useExperience();

  useGSAP(
    (_, contextSafe) => {
      const el = ref.current;
      if (!el || reduceMotion || !contextSafe) return;
      let split: SplitText | undefined;
      let alive = true;
      const start = contextSafe(() => {
        if (!alive) return;
        split = SplitText.create(el, { type: "words,chars" }); // keeps the sentence as the h1's aria-label
        const { random } = gsap.utils;
        gsap.to(split.chars, {
          x: () => random(-140, 260),
          y: () => random(-320, 60),
          rotation: () => random(-120, 120),
          opacity: 0,
          ease: "power1.in",
          stagger: { each: 0.006, from: "random" },
          scrollTrigger: { trigger: el.closest("section"), start: "top top", end: "75% top", scrub: 0.5 },
        });
      });
      document.fonts.ready.then(() => start());
      return () => {
        alive = false;
        split?.revert();
      };
    },
    { scope: ref, dependencies: [reduceMotion], revertOnUpdate: true },
  );

  return (
    <h1 ref={ref} {...props}>
      {children}
    </h1>
  );
}
