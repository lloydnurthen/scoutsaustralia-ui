import type { ReactNode, SVGProps } from "react";

/**
 * Simple inline line icons, as the Scouts Design System asks: drawn as SVG,
 * 2px strokes with round ends, in the colour of the text beside them
 * (currentColor). No icon font and no emoji.
 *
 * They are decorative by default (aria-hidden), because the words next to
 * them carry the meaning. Pass `title` when an icon stands on its own.
 */
export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Width and height in pixels. Defaults to 24. */
  size?: number;
  /** Text for screen readers when the icon has no words beside it. */
  title?: string;
}

function makeIcon(displayName: string, paths: ReactNode) {
  function Icon({ size = 24, title, ...rest }: IconProps) {
    const labelled = Boolean(title);
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        focusable="false"
        aria-hidden={labelled ? undefined : true}
        role={labelled ? "img" : undefined}
        {...rest}
      >
        {labelled ? <title>{title}</title> : null}
        {paths}
      </svg>
    );
  }
  Icon.displayName = displayName;
  return Icon;
}

/** A tick in a circle: something worked. */
export const IconSuccess = makeIcon(
  "IconSuccess",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l2.7 2.7L16 9.8" />
  </>,
);

/** An exclamation mark in a circle: something needs fixing. */
export const IconError = makeIcon(
  "IconError",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5v5.5" />
    <path d="M12 16.5h.01" />
  </>,
);

/** An exclamation mark in a triangle: something to watch out for. */
export const IconWarning = makeIcon(
  "IconWarning",
  <>
    <path d="M10.3 4.3L2.9 17.2A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.8L13.7 4.3a2 2 0 0 0-3.4 0z" />
    <path d="M12 9.5v4" />
    <path d="M12 17h.01" />
  </>,
);

/** A letter i in a circle: neutral help. */
export const IconInfo = makeIcon(
  "IconInfo",
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5.5" />
    <path d="M12 7.5h.01" />
  </>,
);

/**
 * A spinning ring for a button that is busy. It turns only when the person
 * hasn't asked for reduced motion; the words beside it ("Saving") always say
 * what is happening.
 */
export const IconSpinner = makeIcon(
  "IconSpinner",
  <>
    <circle cx="12" cy="12" r="9" opacity="0.35" />
    <path d="M21 12a9 9 0 0 0-9-9" />
  </>,
);

/** A magnifying glass: search. */
export const IconSearch = makeIcon(
  "IconSearch",
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-4-4" />
  </>,
);

/** Two people: a team or a list of members. */
export const IconPeople = makeIcon(
  "IconPeople",
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" />
    <path d="M18 14a6.5 6.5 0 0 1 3.5 6" />
  </>,
);

/** A page with a folded corner and a line: a document or a list with nothing in it. */
export const IconDocument = makeIcon(
  "IconDocument",
  <>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5" />
    <path d="M9 14h6" />
  </>,
);

/** A cloud with a line through it: no connection. */
export const IconOffline = makeIcon(
  "IconOffline",
  <>
    <path d="M7 18h10a4 4 0 0 0 1.2-7.8A6 6 0 0 0 7.1 8.5 4.8 4.8 0 0 0 7 18z" />
    <path d="M3 3l18 18" />
  </>,
);

/** A chevron pointing right: this row opens something. */
export const IconChevronRight = makeIcon("IconChevronRight", <path d="M9 6l6 6-6 6" />);
