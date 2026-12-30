import { useId, useState } from "react";
import type { ReactNode } from "react";
import { safeHref } from "../../hooks/safeUrl";

export interface PopoverProps {
  /** The words on the button that opens it, in sentence case. */
  label: ReactNode;
  /** The bold first line. */
  title: string;
  /** One or two sentences. Keep it to words and links: it sits inside the text around it. */
  children: ReactNode;
  /** A link to more, such as the glossary page. */
  moreHref?: string;
  /** The link's words. Defaults to "More about this". */
  moreLabel?: string;
  /** The button's class. Defaults to a text button. */
  className?: string;
}

/**
 * Explains something where it is, and opens with a tap, a click or the
 * keyboard. It's the browser's own popover, so it works with no page
 * scripts. Never put something people must read in one.
 */
export function Popover({ label, title, children, moreHref, moreLabel = "More about this", className = "sa-button sa-button--text" }: PopoverProps) {
  const id = `sa-popover-${useId().replace(/:/g, "")}`;
  return (
    <>
      <button type="button" className={className} popoverTarget={id}>
        {label}
      </button>
      <span className="sa-popover" id={id} popover="auto" role="group" aria-label={title}>
        <span className="sa-popover__title">{title}</span>
        <span className="sa-popover__words">{children}</span>
        {moreHref ? (
          <a className="sa-link sa-popover__more" href={safeHref(moreHref)}>
            {moreLabel}
          </a>
        ) : null}
      </span>
    </>
  );
}

export interface GlossaryTermProps {
  /** The word as it reads in the sentence: "groundsheet". */
  term: string;
  /** What it means, in one or two plain sentences. */
  children: ReactNode;
  /** The word in the glossary. */
  moreHref?: string;
}

/**
 * A dotted underline means the word has a meaning to open here. A link takes
 * you to another page and has no dots. Mark a word the first time it appears
 * on a page, not every time, and leave headings and buttons alone.
 */
export function GlossaryTerm({ term, children, moreHref }: GlossaryTermProps) {
  return (
    <Popover className="sa-term" label={term} title={term.charAt(0).toUpperCase() + term.slice(1)} moreHref={moreHref} moreLabel="More in the glossary">
      {children}
    </Popover>
  );
}

export interface TooltipProps {
  /** Names the icon, in a word or two: "Share". It must match the button's own name. */
  text: string;
  /** One button or link with an icon and an aria-label. */
  children: ReactNode;
}

/**
 * Names an icon when it's hovered or focused. The words are for people who
 * can see them: the button inside needs its own aria-label, so nothing is
 * read out twice. Escape hides it. Phones don't show it, so never put
 * anything here that isn't said another way.
 */
export function Tooltip({ text, children }: TooltipProps) {
  const [dismissed, setDismissed] = useState(false);
  return (
    <span className="sa-tooltip" data-dismissed={dismissed || undefined} onKeyDown={(e) => (e.key === "Escape" ? setDismissed(true) : undefined)} onPointerLeave={() => setDismissed(false)} onBlur={() => setDismissed(false)}>
      {children}
      <span className="sa-tooltip__tip" aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
