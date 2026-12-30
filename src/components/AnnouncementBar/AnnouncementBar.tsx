import type { ReactNode } from "react";
import { IconClose, IconInfo, IconWarning } from "../../icons/icons";
import { IconButton } from "../IconButton/IconButton";

export interface AnnouncementBarProps {
  /** One sentence: "Offline for upkeep on Sunday 14 March, 6:00 am to 8:00 am." It may end with a link. */
  children: ReactNode;
  tone?: "info" | "warning";
  /** Shows a Dismiss button. The app remembers that the person dismissed it. */
  onDismiss?: () => void;
  /** On pages with no scripts, an address that dismisses it and comes back. */
  dismissHref?: string;
}

/**
 * One message for everyone, across the top of every page. Use it rarely, and
 * take it down when it's over. For a message about one page, use Notice.
 */
export function AnnouncementBar({ children, tone = "info", onDismiss, dismissHref }: AnnouncementBarProps) {
  const Icon = tone === "warning" ? IconWarning : IconInfo;
  return (
    <section className={`sa-announce sa-announce--${tone}`} aria-label="Announcement">
      <Icon size={20} />
      <p className="sa-announce__words">{children}</p>
      {onDismiss || dismissHref ? <IconButton label="Dismiss" icon={IconClose} variant="text" onClick={onDismiss} href={onDismiss ? undefined : dismissHref} /> : null}
    </section>
  );
}
