import { Wordmark } from "./Wordmark";
import { FullScreenMenu } from "./FullScreenMenu";
import { SettingsPanel } from "./SettingsPanel";
import { ScrollRail } from "./ScrollRail";
import type { NavItem, SocialLink } from "@/content/types";

/** Name top left (scrolls away with the page), floating round menu button top right. */
export function Header({ links, socials, email }: { links: NavItem[]; socials: SocialLink[]; email?: string }) {
  return (
    <>
      <div className="no-print absolute left-[var(--gutter)] top-5 z-[var(--z-header)] brand">
        <Wordmark />
      </div>
      <header className="no-print fixed right-[var(--gutter)] top-3 z-[var(--z-header)]">
        <FullScreenMenu links={links} socials={socials} email={email} />
      </header>
      <ScrollRail />
      <div className="no-print fixed bottom-4 right-[var(--gutter)] z-[var(--z-header)]">
        <SettingsPanel />
      </div>
    </>
  );
}
