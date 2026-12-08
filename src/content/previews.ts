import type { Project } from "./types";
import { imageUrl } from "@/sanity/image";

/**
 * Stand-in project images, used until a project gets its own thumbnail in the CMS.
 *
 * `screenshot` = the real product. `photo` = a free-licence Unsplash photo of the subject,
 * credited on the project page so nobody mistakes it for the product's interface.
 * Uploading a thumbnail or hero image in the Studio replaces the stand-in automatically.
 */
type Preview = { alt: string; kind: "screenshot" } | { alt: string; kind: "photo"; by: string; url: string };

const photo = (alt: string, by: string, id: string): Preview => ({ alt, kind: "photo", by, url: `https://unsplash.com/photos/${id}` });

const previews: Record<string, Preview> = {
  "hiral-international-courier": { kind: "screenshot", alt: "Home page of Hiral International Courier with the AWB tracking search" },
  flowboard: { kind: "screenshot", alt: "FlowBoard Kanban board with backlog, to do, in progress and done columns" },
  feedbackiq: photo("Five yellow rating stars on a pink and blue background", "Towfiqu barbhuiya", "0ZUoBtLw3y4"),
  "qa-management-platform": photo("Hand ticking items off a handwritten checklist", "Jakub Żerdzicki", "fXlL5I0IvK0"),
  "resolve-ai": photo("Support headset resting beside a laptop", "Petr Macháček", "BeVGrXEktIk"),
  "federal-forecasting-app": photo("United States Capitol against a blue sky", "Caleb Perez", "a6h5e59r15o"),
  "stock-saathi": photo("Candlestick stock chart on a dark screen", "Tötös Ádám", "3r8rcSy0Ffg"),
  "fastest-finger-first": photo("Colourful arcade push buttons", "Moises de Paula", "HPZZHJ-LuDI"),
  madigital: photo("Mixing console in a recording studio", "Marc Fanelli-Isla", "xo4ValczbuA"),
  "beauty-inkstitute": photo("Artist working with a tattoo machine", "benjamin lehman", "5t4qCgtaLGU"),
  "spot-it-now": photo("Deer standing beside a forest track in golden light", "Nick", "_EAW5WgV5Ec"),
  "kind-act": photo("Volunteers packing paper bags at a food distribution", "Ismael Paramo", "Cns0h4ypRyA"),
  "auction-platform": photo("Close-up of a vintage number plate", "nicola dowie", "kPOBoFmoAMA"),
  "documind-ai": photo("Stack of documents marked with coloured tabs", "Tanja Tepavac", "81ikZZG7_AA"),
  flowledger: photo("Calculator, receipts and a paper account book", "FIN", "0rHxkbcvQAE"),
  ordermesh: photo("Fulfilment warehouse filled with yellow order boxes", "Adrian Sulyok", "sczNLg6rrhQ"),
  "devlaunch-idp": photo("Stacked shipping containers in different colours", "Adem Percem", "gd8PLJiRTZk"),
  "production-rag-eval": photo("Wooden library card catalogue drawers", "Jan Antonin Kolar", "lRoX0shwjUQ"),
  "expense-manager": photo("Printing calculator on a pale yellow background", "StellrWeb", "djb1whucfBY"),
  nexcart: photo("Colourful shopping bags packed closely together", "Nigel Hoare", "5b5f8KrkDaU"),
};

export type ProjectImage = { src: string; alt: string; credit?: { by: string; url: string } };

/** CMS image first, then the stand-in, then null (callers draw abstract cover art). */
export function projectImage(p: Project, prefer: "thumbnail" | "heroImage" = "thumbnail", width = 1600): ProjectImage | null {
  const cms = prefer === "heroImage" ? (p.heroImage ?? p.thumbnail) : (p.thumbnail ?? p.heroImage);
  const src = imageUrl(cms, width);
  if (src) return { src, alt: cms?.alt ?? p.title };
  const stand = previews[p.slug];
  if (!stand) return null;
  return { src: `/images/projects/${p.slug}.webp`, alt: stand.alt, credit: stand.kind === "photo" ? { by: stand.by, url: stand.url } : undefined };
}
