import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { About } from "@/components/home/About";
import { Process } from "@/components/home/Process";
import { Journey } from "@/components/home/Journey";
import { Work } from "@/components/home/Work";
import { Writing } from "@/components/home/Writing";
import { ContactFinale } from "@/components/home/ContactFinale";
import { Desk } from "@/components/home/Desk";
import { getCertifications, getEducation, getExperiences, getHomePage, getMetrics, getPosts, getProfile, getProjects, getSiteSettings, getSkills } from "@/content/api";
import { jsonLd, siteJsonLd } from "@/lib/seo";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/lib/site";
import type { HomeSectionKey } from "@/content/types";

export const metadata: Metadata = {
  title: { absolute: DEFAULT_TITLE },
  description: DEFAULT_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, url: "/", type: "profile" },
};

export default async function HomePage() {
  const [settings, home, profile, experiences, education, certifications, projects, { categories, skills }, metrics, posts] = await Promise.all([
    getSiteSettings(),
    getHomePage(),
    getProfile(),
    getExperiences(),
    getEducation(),
    getCertifications(),
    getProjects(),
    getSkills(),
    getMetrics(),
    getPosts(),
  ]);

  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const featured = home.featuredProjectSlugs.length ? home.featuredProjectSlugs.map((s) => bySlug.get(s)).filter((p) => p !== undefined) : projects.filter((p) => p.featured);

  // The CMS decides which sections show. Their order is fixed, because the background colours
  // are designed as a sequence. "capabilities" and "impact" live inside the journey section.
  const on = (key: HomeSectionKey) => home.sections.some((s) => s.key === key && s.visible);

  return (
    <>
      <Intro enabled={settings.introEnabled} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteJsonLd(profile))} />
      <Hero home={home} profile={profile} />
      {on("story") && <About home={home} profile={profile} />}
      {on("process") && <Process steps={home.processSteps} />}
      {on("experience") && (
        <Journey
          experiences={experiences}
          education={education}
          certifications={certifications}
          metrics={on("impact") ? metrics : []}
          categories={categories}
          skills={skills}
          showSkills={on("capabilities")}
        />
      )}
      {on("work") && (
        <div id="work">
          <Work projects={projects} featured={featured} />
        </div>
      )}
      {on("writing") && <Writing posts={posts} />}
      {on("contact") && (
        <div id="contact">
          <ContactFinale home={home} profile={profile} />
        </div>
      )}
      <Desk profile={profile} />
    </>
  );
}
