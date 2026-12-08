import Link from "next/link";
import { Marquee } from "@/components/motion/Marquee";
import { cacheLife } from "next/cache";
import type { NavItem, Profile } from "@/content/types";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer({ links, profile }: { links: NavItem[]; profile: Profile }) {
  const link = "link-sweep hover:text-ochre";
  return (
    <footer className="no-print relative z-[1] overflow-hidden bg-ink text-paper">
      <Marquee items={Array(4).fill("Let's build something real")} className="pt-14" itemClassName="sign-off" speed={2} />
      <div className="container-site grid gap-12 pt-14 pb-10 md:grid-cols-[1.2fr_1.6fr]">
        <div className="grid content-start gap-4">
          <p className="font-display text-[length:var(--step-2)] font-extrabold leading-tight tracking-[-0.03em]">{profile.headline}</p>
          <p className="text-paper/70">
            {profile.title}, {profile.location}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-bold">
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className="underline underline-offset-4 hover:text-ochre">
                  Email
                </a>
              </li>
            )}
            {profile.socialLinks.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer me" className="underline underline-offset-4 hover:text-ochre">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3">
            {links.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container-site flex flex-wrap gap-x-6 gap-y-2 pb-8 pr-20 text-sm text-paper/70">
        <p>
          © <CopyrightYear /> {profile.name}
        </p>
        <Link href="/feed.xml" className={link}>
          RSS
        </Link>
        <Link href="/sitemap.xml" className={link}>
          Sitemap
        </Link>
      </div>
    </footer>
  );
}
