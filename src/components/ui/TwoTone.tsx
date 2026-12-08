import { Fragment } from "react";
import { cn } from "@/lib/utils";

/** "More than code. It's about what we create." -> bold first part, serif italic answer. */
function splitTone(text: string): [string, string] {
  const sentence = text.match(/^(.+?[.!?])\s+(.+)$/);
  if (sentence) return [sentence[1], sentence[2]];
  const words = text.split(" ");
  const tail = words.length > 4 ? 2 : 1;
  return [words.slice(0, -tail).join(" "), words.slice(-tail).join(" ")];
}

/**
 * Section headline in two voices: heavy grotesque, then serif italic. Pass one string
 * (CMS copy is split automatically) or a [bold, serif] pair.
 */
export function TwoTone({ as: Tag = "h2", text, id, className }: { as?: "h1" | "h2"; text: string | [string, string]; id?: string; className?: string }) {
  const [a, b] = typeof text === "string" ? splitTone(text) : text;
  return (
    <Tag id={id} className={cn("display text-[length:var(--step-big)] text-balance", className)}>
      <Fragment>{a} </Fragment>
      <span className="serif-answer">{b}</span>
    </Tag>
  );
}

/** Oversized outlined word behind a section. Decorative. */
export function Ghost({ children = "AI/PM", className }: { children?: string; className?: string }) {
  return (
    <span aria-hidden className={cn("ghost", className)}>
      {children}
    </span>
  );
}
