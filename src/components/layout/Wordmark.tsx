import Link from "next/link";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Jaimin Panchal, home" className={cn("font-display inline-block text-2xl font-extrabold tracking-[-0.045em]", className)}>
      Jaimin
    </Link>
  );
}
