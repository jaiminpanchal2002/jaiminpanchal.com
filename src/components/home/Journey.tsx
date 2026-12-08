import Link from "next/link";
import { JourneyLine } from "./JourneyLine";
import { Marquee } from "@/components/motion/Marquee";
import { MetricCounter } from "@/components/motion/MetricCounter";
import { PointerCard } from "@/components/motion/Pointer";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollSpark } from "@/components/motion/ScrollSpark";
import { Ghost, TwoTone } from "@/components/ui/TwoTone";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { formatRange } from "@/lib/utils";
import type { Certification, Education, Experience, Metric, Skill, SkillCategory } from "@/content/types";

type Props = {
  experiences: Experience[];
  education: Education[];
  certifications: Certification[];
  metrics: Metric[];
  categories: SkillCategory[];
  skills: Skill[];
  showSkills: boolean;
};

/** Roles and study as a filling line, with tools and certificates on a card beside it. */
export function Journey({ experiences, education, certifications, metrics, categories, skills, showSkills }: Props) {
  const stops = [
    ...experiences.map((e) => ({ id: e._id, when: formatRange(e.startDate, e.endDate, e.current), title: e.role, where: e.company, body: e.summary, verified: e.verified })),
    ...education.map((e) => ({ id: e._id, when: e.endYear ? `${e.startYear ? `${e.startYear} - ` : ""}${e.endYear}` : null, title: `${e.degree}, ${e.field}`, where: e.institution, body: e.notes ?? "", verified: e.verified })),
  ];
  const groups = categories
    .map((c) => ({ ...c, names: skills.filter((s) => s.category === c.slug).slice(0, 5) }))
    .filter((g) => g.names.length > 0)
    .slice(0, 6);
  const tape = groups.flatMap((g) => g.names.slice(0, 2).map((s) => s.name));

  return (
    <section aria-labelledby="journey-title" className="relative isolate overflow-clip bg-plum pt-[var(--space-section)] text-paper">
      <Ghost className="-z-10 [--ghost-ink:var(--paper)]" />
      <div className="container-site">
        <div className="flex items-start justify-between gap-6">
          <TwoTone id="journey-title" text={["Where I've", "been building"]} />
          <ScrollSpark className="mr-[6%] mt-3 w-[clamp(3rem,7vw,6.5rem)] shrink-0 text-ochre" />
        </div>
        <div className="mt-14 grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <JourneyLine>
            {stops.map((s, i) => (
              <li key={s.id} className="stop relative">
                <span aria-hidden className="stop-dot" />
                <Reveal variant={i % 2 ? "right" : "left"}>
                  <PointerCard degrees={4}>
                    <article className="stop-card rounded-[var(--radius-xl)] border-[1.5px] border-paper/40 p-6 md:p-8">
                      <p className="font-mono text-sm">{s.when}</p>
                      <h3 className="mt-3 text-[length:var(--step-2)] font-extrabold leading-[1.05] tracking-[-0.03em]">{s.title}</h3>
                      <p className="mt-1.5 text-lg font-bold">{s.where}</p>
                      {s.body && <p className="mt-3 max-w-[56ch]">{s.body}</p>}
                      <VerificationBadge verified={s.verified} className="mt-3 bg-paper" />
                    </article>
                  </PointerCard>
                </Reveal>
              </li>
            ))}
          </JourneyLine>

          <aside aria-label="Tools and certifications" data-theme="light" className="h-fit rounded-[var(--radius-xl)] border-[1.5px] border-ink bg-paper p-6 text-ink shadow-[8px_8px_0_var(--ink)] md:p-8 lg:sticky lg:top-28">
            {showSkills && (
              <>
                <h3 className="text-2xl font-extrabold tracking-[-0.03em]">Tools I use</h3>
                <dl className="mt-5 grid gap-4">
                  {groups.map((g) => (
                    <div key={g._id}>
                      <dt className="text-sm text-fg-3">{g.title}</dt>
                      <dd className="mt-1.5">
                        <Reveal as="ul" variant="stagger" className="flex flex-wrap gap-1.5">
                          {g.names.map((s) => (
                            <li key={s.name} className="chip-pop rounded-full border-[1.5px] border-ink px-3 py-1 text-sm font-bold leading-snug">
                              {s.name}
                            </li>
                          ))}
                        </Reveal>
                      </dd>
                    </div>
                  ))}
                </dl>
                <Link href="/skills" className="mt-5 inline-block font-bold underline decoration-ochre decoration-[3px] underline-offset-4">
                  All skills, with projects
                </Link>
              </>
            )}
            {certifications.length > 0 && (
              <>
                <h3 className="mt-9 text-2xl font-extrabold tracking-[-0.03em] first:mt-0">Certifications</h3>
                <Reveal as="ul" variant="stagger" className="mt-4 grid gap-4">
                  {certifications.map((c) => (
                    <li key={c._id} className="cert">
                      <p className="font-bold leading-snug">
                        {c.url ? (
                          <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                            {c.name}
                          </a>
                        ) : (
                          c.name
                        )}
                      </p>
                      <p className="text-sm text-fg-3">
                        {c.issuer}
                        {c.issued ? `, ${c.issued}` : ""}
                      </p>
                    </li>
                  ))}
                </Reveal>
              </>
            )}
          </aside>
        </div>

        {metrics.length > 0 && (
          <dl className="mt-20 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {metrics.map((m, i) => (
              <Reveal key={m._id} delay={i * 110} className="grid content-start">
                <dt className="order-2 mt-3 text-xl font-bold leading-tight">{m.label}</dt>
                <dd className="display order-1 text-[clamp(3rem,6vw,5.6rem)] text-ochre">
                  <MetricCounter value={m.value} prefix={m.prefix} suffix={m.suffix} />
                </dd>
                <dd className="order-3 mt-2 max-w-[38ch] text-paper/80">{m.explanation}</dd>
              </Reveal>
            ))}
          </dl>
        )}
      </div>

      <Marquee items={[...tape, ...tape]} className="tape mt-20" itemClassName="tape-item" />
    </section>
  );
}
