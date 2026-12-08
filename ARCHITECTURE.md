# Architecture & art direction

## Design read

Developer + product-lead portfolio for recruiters, founders and CTOs. Playful, personal desk language. Dials: **variance 8, motion 7, density 3**.

### Art direction: "Open desk" (redesign, 2026-12-08)

The owner's reference is dhvl.in. The section sequence and type pairing follow it; the code, palette, illustration and images are our own.

- **Hero:** the owner's photo cut out on an ochre disc (`HeroPortrait.tsx`). Particles in the photo's colours (sampled from `jaimin-cutout-map.webp`) assemble first and scatter on scroll. Two cursors, "developer" and "project manager", sketch the request path of FeedbackIQ behind it.
- **About:** polaroid of the owner. **Process:** sticky stage with an SVG mascot whose expression follows the step and whose eyes follow the pointer. **Journey:** roles, tools, certificates, metrics. **Work:** 7/5, 4/4/4, 5/7 grid. **Contact.** **Desk:** draggable stickers, the round ones are links.
- **Colour sequence:** ink, paper, denim, plum, paper, blush, ink. Coloured sections are the same in both themes, so the home page order is fixed; the CMS `sections` list controls visibility only.
- **Project pictures:** `src/content/previews.ts`. A CMS image always wins. Otherwise a stand-in from `public/images/projects`: real screenshots for Hiral and FlowBoard, credited Unsplash photos for the rest (labelled on the project page as illustrative and left out of structured data).
- **Fallbacks:** without JS or with reduced motion the process stage is a plain list and the portrait is the plain photo.

### Design tokens (`src/app/globals.css`, section styles in `home.css`)

- **Colour:** taken from the owner's photo: Ink `#17120f`, Paper `#fbf7ee`, Ochre `#f6b42c` (accent), Plum `#3b1d2a`, Denim `#cfdfec`, Blush `#f0dcd6`, Sand, Blueprint. `--accent-ink` is the accent for text on paper.
- **Type:** Bricolage Grotesque; Instrument Serif italic for the second line of headlines (`ui/TwoTone.tsx`); Caveat for handwriting; Geist Mono for code and dates.
- **Radius rule:** interactive = pill, panels = 20/28px, inputs = 10px.
- **Motion tokens:** `--ease-out cubic-bezier(.23,1,.32,1)`, `--ease-in-out cubic-bezier(.77,0,.175,1)`; press 140ms, UI 220ms, reveal 700ms.
- **z-index scale:** canvas 0, column rules 0, content 1–10, header 40, menu 50, intro 60, grain 70.

## Sitemap

```
/                     home (sections ordered + toggled from CMS)
/about  /experience  /skills  /now  /contact  /resume
/work  /work/[slug]
/case-studies  /case-studies/[slug]
/blog  /blog/[slug]   /feed.xml
/universe             optional 3D exploration (never the only path to content)
/studio               Sanity Studio (Sanity auth)
/api/contact  /api/revalidate  /api/draft-mode/{enable,disable}
/sitemap.xml  /robots.txt  /opengraph-image
```

## Rendering & data

- `src/content/api.ts` is the only data entry point. Each getter is `'use cache'` + `cacheLife('hours')` + `cacheTag(<sanity _type>)`. The Sanity webhook calls `revalidateTag(type)`.
- Sanity configured → GROQ (`src/sanity/queries.ts`); otherwise → seed. Draft Mode switches to the `drafts` perspective with a server-only token and enables Visual Editing.
- **Publishing gate:** every factual record has `verified`. Unverified records are filtered out unless previewing (`src/content/visibility.ts`), excluded from the sitemap and marked `noindex`.
- Dynamic routes read `params` inside `<Suspense>` (Cache Components requirement) and return a `__none` sentinel from `generateStaticParams` when nothing is published.

## Motion system (who owns what)

| Layer | Tool | Used for |
| --- | --- | --- |
| Entrances | CSS (`.rise`, `[data-reveal]`, `SplitHeading`) | Server-rendered text; visible without JS; one shared IntersectionObserver |
| In-view entrances | `Reveal` variants `left`, `right`, `tilt`, `drop`, `stagger` | Cards, polaroid, chips, form fields. `TwoTone` headlines rise word by word |
| Scroll progress | Motion `useScroll` | Process steps, journey line, sliding ghost words, `ScrubText`, `ScrollSpark`, project picture parallax, `Marquee` speed. Pinning uses CSS `sticky` |
| Hero | GSAP SplitText + ScrollTrigger, canvas | Letters scatter with the particles; the mouse opens a hole in the photo |
| Hover | CSS (`.btn-pop`, `.beat`, `.chip-pop`, `.stop-card`), `Pointer.tsx` | Lift and twist, colour flood from the pointer, 3D tilt, magnetic buttons. Mouse only |
| UI transitions | Motion for React, GSAP | Menu clip-path, desk drag and springs, project filters, universe panels; GSAP drives the mascot and hero cursors |
| 3D | R3F `useFrame` | Universe. Paused off-screen / hidden tab |
| Smooth scroll | Lenis | On by default for mouse wheels, can be turned off in settings; synced to the GSAP ticker; glides to same-page links |

Reduced motion: OS preference or the in-site setting (`html[data-motion]`) collapses CSS animation, disables GSAP/parallax/magnetic effects, skips the intro and freezes 3D motion.

## Adaptive quality

`ExperienceProvider` detects WebGL, device memory, CPU cores, save-data and coarse pointers → tier `none | low | high`. Users can override (Auto/Low/High/Off). The tiers now only affect the Universe page.

## Component map

- `layout/`: Header, FullScreenMenu (Radix Dialog), SettingsPanel (theme, motion, quality, smooth scroll, sound), Footer, PageHeader/EmptyState, ScrollRail, ExperienceProvider, Providers, Wordmark
- `motion/`: Reveal, SplitHeading, ScrubText, Marquee, ScrollSpark, Pointer (Magnetic, PointerCard), MetricCounter, SmoothScroll, AmbientSound
- `three/`: UniverseScene, UniverseExperience
- `home/`: Intro, Hero (HeroLetters, HeroPortrait, SystemSketch), About, Process (Mascot), Journey (JourneyLine), Work (WorkGrid), Writing, ContactFinale, Desk; Timeline is used by /experience
- `content/`: RichText (Portable Text), CodeBlock (Shiki, server), CopyButton, TableOfContents, PostIndex, BeforeAfter
- `work/`: ProjectLibrary (search, filters, sort, grid/list), ProjectArt
- `contact/`: ContactForm

## CMS model (`src/sanity/schemaTypes`)

Singletons: `siteSettings`, `navigation`, `personalProfile`, `homePage`, `nowPage`.
Documents: `project`, `projectCategory`, `caseStudy`, `blogPost`, `blogCategory`, `blogTag`, `experience`, `education`, `certification`, `skill`, `skillCategory`, `achievement`, `testimonial`, `socialLink`, `reusableCTA`, `contactSubmission` (leads).
Objects: `seo`, `accessibleImage` (alt, caption, hotspot), `cta`, `richText` (no HTML block type; embeds limited to YouTube/Vimeo).

## Security

CSP + security headers (`next.config.ts`), server-only tokens, Origin check on the contact POST, Zod validation, honeypot + minimum fill time, rate limiting, HTML escaping in emails, JSON-LD escaping, protocol-checked links, embed allow-list, leads stored under a private Sanity id path, signed revalidation webhook, Studio protected by Sanity auth, `robots` blocks `/studio` and `/api`, previews never indexed.
