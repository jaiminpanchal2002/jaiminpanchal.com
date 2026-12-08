import Link from "next/link";
import { ArrowUpRight, MapPin, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { Ghost, TwoTone } from "@/components/ui/TwoTone";
import type { HomePage, Profile } from "@/content/types";

/** Contact, on blush in both themes (data-theme pins the light tokens for the form). */
export function ContactFinale({ home, profile, headingLevel = "h2" }: { home: HomePage; profile: Profile; headingLevel?: "h1" | "h2" }) {
  return (
    <section data-theme="light" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-blush text-ink section-y">
      <Ghost className="-z-10" />
      <div className="container-site grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div className="grid content-start gap-8">
          <TwoTone as={headingLevel} id="contact-title" text={home.contactHeadline} className="text-[length:var(--step-5)]" />
          <div className="grid gap-3 text-fg-2">
            <p className="flex items-center gap-3">
              <MapPin className="size-4 text-fg-2" aria-hidden /> {profile.location}
            </p>
            <p className="flex items-center gap-3">
              <Clock className="size-4 text-fg-2" aria-hidden /> India Standard Time (UTC+05:30)
            </p>
          </div>
          {home.collaborationInterests.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-fg">Open to</h3>
              <Reveal as="ul" variant="stagger" className="mt-3 flex flex-wrap gap-2">
                {home.collaborationInterests.map((i) => (
                  <li key={i} className="chip-pop rounded-full border border-line-strong px-3.5 py-1.5 font-medium">
                    {i}
                  </li>
                ))}
              </Reveal>
            </div>
          )}
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {profile.email && (
              <a href={`mailto:${profile.email}`} className="text-fg underline decoration-accent underline-offset-4">
                {profile.email}
              </a>
            )}
            {profile.socialLinks.map((s) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-fg-2 hover:text-fg">
                {s.label} <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            ))}
            <Link href={profile.resumeUrl ?? "/resume"} className="inline-flex items-center gap-1 text-fg-2 hover:text-fg">
              Resume <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>
        <div>
          <ContactForm fallbackEmail={profile.email} />
        </div>
      </div>
    </section>
  );
}
