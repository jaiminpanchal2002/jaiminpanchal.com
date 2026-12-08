import Link from "next/link";
import { HeroLetters } from "./HeroLetters";
import { HeroPortrait } from "./HeroPortrait";
import { SystemSketch } from "./SystemSketch";
import { Magnetic } from "@/components/motion/Pointer";
import { Ghost } from "@/components/ui/TwoTone";
import type { HomePage, Profile } from "@/content/types";

/** Always dark, in both themes. The introduction is the h1; the portrait stands beside it (between text blocks on small screens). */
export function Hero({ home, profile }: { home: HomePage; profile: Profile }) {
  const [role, second] = profile.title.split(/\s*\/\s*/);
  const city = profile.location.split(",")[0];
  const line = (i: number) => ({ className: "rise block", style: { "--i": i } as React.CSSProperties });

  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <Ghost className="-bottom-[0.16em] top-auto -z-10 [--ghost-ink:var(--paper)]" />
      <SystemSketch />

      <HeroLetters id="hero-title" className="relative px-[var(--gutter)] pt-[clamp(6rem,21svh,13rem)] text-[clamp(1.9rem,3.6vw,4rem)] font-medium leading-[1.1] tracking-[-0.045em] text-paper/70 max-lg:pt-24">
        <span {...line(0)}>hi, i&apos;m </span>
        <b {...line(1)} className="rise block font-extrabold text-paper">
          {profile.name}{" "}
        </b>
        <span {...line(2)} className="rise block lowercase">
          {role}{" "}
        </span>
        {second && (
          <span {...line(3)} className="rise block lowercase">
            &amp; {second}
          </span>
        )}
      </HeroLetters>

      <HeroPortrait name={profile.name} />

      <div className="relative mt-auto grid gap-6 px-[var(--gutter)] pb-6 max-lg:bg-ink max-lg:pt-5 xl:grid-cols-[1fr_19rem] xl:items-end lg:pb-8">
        <div className="rise order-2 flex flex-wrap gap-2 pr-14 sm:gap-3 xl:order-1 lg:pr-0" style={{ "--i": 6 } as React.CSSProperties}>
          <Magnetic>
            <Link href="#work" className="pressable btn-pop inline-flex h-13 items-center rounded-full border-[1.5px] border-ochre bg-ochre px-5 font-bold sm:px-7 text-ink hover:border-paper hover:bg-paper">
              See my work
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="#contact" className="pressable btn-pop inline-flex h-13 items-center rounded-full border-[1.5px] border-paper bg-ink/60 px-5 font-bold sm:px-7 text-paper hover:bg-paper hover:text-ink">
              {home.secondaryCta.label}
            </Link>
          </Magnetic>
        </div>
        <p className="rise order-1 max-w-[34ch] font-medium leading-snug xl:order-2 xl:mb-16" style={{ "--i": 5 } as React.CSSProperties}>
          {home.heroSupporting} Based in {city}.
        </p>
      </div>
    </section>
  );
}
