import Link from "next/link";
import { WorkGrid, type WorkCard } from "./WorkGrid";
import { Magnetic } from "@/components/motion/Pointer";
import { Ghost, TwoTone } from "@/components/ui/TwoTone";
import { buttonClass } from "@/components/ui/styles";
import { projectImage } from "@/content/previews";
import type { Project } from "@/content/types";

/** Featured projects first, then the rest. The grid itself is a small client island. */
export function Work({ projects, featured }: { projects: Project[]; featured: Project[] }) {
  if (projects.length === 0) return null;
  const ordered = [...featured, ...projects.filter((p) => !featured.includes(p))];
  const cards: WorkCard[] = ordered.map((p) => ({ slug: p.slug, title: p.title, category: p.category, summary: p.summary, image: projectImage(p) }));
  return (
    <section aria-labelledby="work-title" className="relative isolate overflow-hidden section-y">
      <Ghost className="-z-10" />
      <div className="container-site">
        <TwoTone id="work-title" text={["Projects", "and products"]} />
        <WorkGrid cards={cards} />
        <div className="mt-14 text-center">
          <Magnetic>
            <Link href="/work" className={buttonClass("primary", "lg")}>
              All {projects.length} projects
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
