"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useExperience } from "./ExperienceProvider";
import { Wordmark } from "./Wordmark";
import { cn } from "@/lib/utils";
import type { NavItem, SocialLink } from "@/content/types";

const disc =
  "grid size-[4.5rem] place-items-center rounded-full bg-ochre font-display text-[0.95rem] font-extrabold text-ink transition-transform duration-300 ease-[var(--ease-out)] active:scale-95 [@media(hover:hover)]:hover:-rotate-6 [@media(hover:hover)]:hover:scale-110 max-sm:size-16";
// The panel opens as a circle growing out of the menu button.
const origin = "calc(100% - var(--gutter) - 2.25rem) 3rem";

export function FullScreenMenu({ links, socials, email }: { links: NavItem[]; socials: SocialLink[]; email?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { reduceMotion } = useExperience();

  // Close on route change (covers browser back/forward too).
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className={disc} aria-label="Open menu">
        Menu
      </Dialog.Trigger>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Content asChild forceMount aria-describedby={undefined}>
              <motion.div
                data-lenis-prevent
                className="fixed inset-0 z-[var(--z-menu)] overflow-y-auto overscroll-contain bg-plum text-paper"
                initial={reduceMotion ? { opacity: 0 } : { clipPath: `circle(0% at ${origin})` }}
                animate={reduceMotion ? { opacity: 1 } : { clipPath: `circle(150% at ${origin})` }}
                exit={reduceMotion ? { opacity: 0 } : { clipPath: `circle(0% at ${origin})`, transition: { duration: 0.45, ease: [0.77, 0, 0.175, 1] } }}
                transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1] }}
              >
                <Dialog.Title className="sr-only">Site menu</Dialog.Title>
                <div className="absolute left-[var(--gutter)] top-5">
                  <Wordmark />
                </div>
                <Dialog.Close className={cn(disc, "fixed right-[var(--gutter)] top-3")} aria-label="Close menu">
                  Close
                </Dialog.Close>
                {/* 1px taller than the panel, so the panel always takes the wheel and the page behind stays put */}
                <div className="flex min-h-[calc(100%+1px)] flex-col justify-center gap-10 px-[var(--gutter)] pb-10 pt-28">
                  <nav aria-label="Site">
                    <ul className="grid gap-x-16 md:w-fit md:grid-flow-col md:grid-rows-[repeat(6,auto)]">
                      {links.map((item, i) => (
                        <motion.li
                          key={item.href}
                          initial={reduceMotion ? false : { opacity: 0, y: 48 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.22 + i * 0.035, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                        >
                          <Link
                            href={item.href}
                            aria-current={pathname === item.href ? "page" : undefined}
                            onClick={() => pathname === item.href && setOpen(false)}
                            className={cn(
                              "font-display block py-1 text-[clamp(2rem,min(6vw,9.4vh),5rem)] font-extrabold leading-[1.02] tracking-[-0.045em] transition-[color,transform] duration-300 ease-[var(--ease-out)] hover:translate-x-3 hover:text-ochre",
                              pathname === item.href && "text-ochre",
                            )}
                          >
                            {item.label}
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  </nav>
                  <div className="flex flex-wrap gap-x-8 gap-y-3 font-bold">
                    {email && (
                      <a href={`mailto:${email}`} className="underline underline-offset-4 hover:text-ochre">
                        {email}
                      </a>
                    )}
                    {socials.map((s) => (
                      <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ochre">
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
