import Image from "next/image";
import Link from "next/link";

import { Magnetic, PointerCard } from "@/components/motion/Pointer";
import { Reveal } from "@/components/motion/Reveal";
import { ScrubText } from "@/components/motion/ScrubText";
import { Ghost, TwoTone } from "@/components/ui/TwoTone";
import { buttonClass } from "@/components/ui/styles";

import { PERSON } from "@/lib/site";

import type { HomePage, Profile } from "@/content/types";

export function About({
  home,
  profile,
}: {
  home: HomePage;
  profile: Profile;
}) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden section-y"
    >
      <Ghost className="-z-10" />

      <div className="container-site grid items-center gap-x-20 gap-y-16 lg:grid-cols-[5fr_6fr]">

        {/* Personal photograph */}
        <div className="relative mx-auto w-full max-w-[25rem] lg:mx-0">
          <Reveal variant="drop">
            <PointerCard degrees={10}>
              <figure className="polaroid relative -rotate-3">

                <Image
                  src="/images/jaimin-desk.webp"
                  alt={`${PERSON.name} wearing sunglasses and an aubergine shirt, leaning on a stone fountain`}
                  width={495}
                  height={660}
                  sizes="(min-width: 480px) 400px, 88vw"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />

                <figcaption className="font-hand pt-2 text-3xl leading-none text-ink">
                  that&apos;s me, off duty
                </figcaption>

                <span
                  aria-hidden="true"
                  className="selection-frame"
                >
                  <i />
                  <i />
                  <i />
                  <i />
                </span>

              </figure>
            </PointerCard>
          </Reveal>

          {/* Decorative stickers */}
          <Reveal
            variant="stagger"
            delay={450}
            aria-hidden="true"
            className="max-sm:hidden"
          >
            <span className="sticker -right-14 top-10 rotate-6 bg-ochre">
              dev + PM
            </span>

            <span className="sticker -left-6 -top-5 -rotate-6 bg-denim">
              {PERSON.city}, India
            </span>

            <span className="sticker -right-20 bottom-28 -rotate-3 bg-blush font-mono text-sm font-medium">
              202 Accepted
            </span>
          </Reveal>
        </div>

        {/* Professional introduction */}
        <div>
          <TwoTone
            id="about-title"
            text={home.storyHeadline}
          />

          <ScrubText
            text={profile.shortBio}
            className="mt-8 max-w-[38ch] text-[length:var(--step-2)] font-medium leading-[1.28] tracking-[-0.015em]"
          />

          {/* Professional identity */}
          <p className="mt-5 max-w-[55ch] text-base leading-relaxed">
            I&apos;m {PERSON.name}, an AI Full Stack Developer
            and Project Manager based in {PERSON.city}, {PERSON.region},
            India. I work across backend engineering, software
            development, AI-enabled applications and technical
            project delivery.
          </p>

          <Magnetic className="mt-9 inline-block">
            <Link
              href="/about"
              className={buttonClass("secondary", "lg")}
              aria-label={`Learn more about ${PERSON.name}, professional experience and technical expertise`}
            >
              More about me
            </Link>
          </Magnetic>
        </div>
      </div>

      {/* Professional highlights */}
      <ul className="container-site mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {home.storyBeats.map((b, i) => (
          <Reveal
            as="li"
            key={b.title}
            variant="tilt"
            delay={i * 90}
          >
            <div className="beat">
              <h3 className="text-xl font-extrabold leading-tight tracking-[-0.02em]">
                {b.title}
              </h3>

              <p className="mt-2">{b.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}