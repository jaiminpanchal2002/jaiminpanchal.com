import { cn } from "@/lib/utils";

// Radius rule: interactive controls are full pills; panels use --radius-lg; inputs --radius-md.
export function buttonClass(variant: "primary" | "secondary" | "ghost" = "primary", size: "md" | "lg" = "md", extra?: string) {
  return cn(
    variant !== "ghost" && "btn-pop",
    "pressable font-display inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border-[1.5px] font-bold select-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    size === "lg" ? "h-13 px-7 text-base" : "h-11 px-5 text-[0.95rem]",
    variant === "primary" && "border-ink bg-accent text-accent-contrast hover:bg-accent-strong",
    variant === "secondary" && "border-line-strong text-fg hover:bg-fg hover:text-bg",
    variant === "ghost" && "border-transparent text-fg-2 hover:text-fg",
    extra,
  );
}

