import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { Ghost, TwoTone } from "@/components/ui/TwoTone";
import { buttonClass } from "@/components/ui/styles";
import type { HomePage, Profile } from "@/content/types";

export function About({ home, profile }: { home: HomePage; profile: Profile }) {
  return (
    <section aria-labelledby="about-title" className="relative isolate overflow-hidden section-y">
      <Ghost className="-z-10" />
      <div className="container-site grid items-center gap-x-20 gap-y-16 lg:grid-cols-[5fr_6fr]">
        <Reveal className="relative mx-auto w-full max-w-[25rem] lg:mx-0">
          <figure className="polaroid relative -rotate-3">
            <Image src="/images/jaimin-desk.webp" alt={`${profile.name} in sunglasses and an aubergine shirt, leaning on a stone fountain`} width={495} height={660} sizes="(min-width: 480px) 400px, 88vw" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="font-hand pt-2 text-3xl leading-none text-ink">that&apos;s me, off duty</figcaption>
            {/* Selection handles, as if the photo were still being placed */}
            <span aria-hidden className="selection-frame">
              <i />
              <i />
              <i />
              <i />
            </span>
          </figure>
          <div aria-hidden className="max-sm:hidden">
            <span className="sticker -right-14 top-10 rotate-6 bg-ochre">dev + PM</span>
            <span className="sticker -left-6 -top-5 -rotate-6 bg-denim">Ahmedabad, India</span>
            <span className="sticker -right-20 bottom-28 -rotate-3 bg-blush font-mono text-sm font-medium">202 Accepted</span>
          </div>
        </Reveal>
        <div>
          <TwoTone id="about-title" text={home.storyHeadline} />
          <p className="mt-8 max-w-[38ch] text-[length:var(--step-2)] font-medium leading-[1.28] tracking-[-0.015em]">{profile.shortBio}</p>
          <Link href="/about" className={buttonClass("secondary", "lg", "mt-9")}>
            More about me
          </Link>
        </div>
      </div>
      <ul className="container-site mt-20 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {home.storyBeats.map((b, i) => (
          <Reveal as="li" key={b.title} delay={i * 70}>
            <h3 className="text-xl font-extrabold leading-tight tracking-[-0.02em]">{b.title}</h3>
            <p className="mt-2 text-fg-2">{b.body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
