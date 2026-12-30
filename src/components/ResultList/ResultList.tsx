import type { ReactNode } from "react";
import { IconChevronRight } from "../../icons/icons";
import { safeHref } from "../../hooks/safeUrl";

export interface ResultListProps {
  /** Names the list for screen readers: "Search results" or "Team members". */
  label: string;
  children: ReactNode;
  className?: string;
}

/**
 * Search results and lists of people as rows in one white card, with thin
 * lines between them. Shows more people per screen on a phone than a card
 * for each result.
 */
export function ResultList({ label, children, className }: ResultListProps) {
  return (
    <ul className={["sa-results", className].filter(Boolean).join(" ")} aria-label={label}>
      {children}
    </ul>
  );
}

export interface ResultRowProps {
  /** Where the row goes. */
  href: string;
  /** The person's or item's name, shown bold. */
  title: string;
  /** One short line under the name: role, Group or section. */
  detail?: ReactNode;
  /**
   * A photo. It's decorative because the name is beside it, so it has no alt
   * text. Without one, the row shows initials from the title.
   */
  imageSrc?: string;
  /** Something on the right before the chevron, such as a status pill. */
  aside?: ReactNode;
  /** The row that's open beside the list. */
  current?: boolean;
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .filter((ch): ch is string => Boolean(ch))
    .slice(0, 2)
    .join("")
    .toUpperCase();

/** One row: photo or initials, a bold name, one line of detail and a chevron. The whole row is the link. */
export function ResultRow({ href, title, detail, imageSrc, aside, current }: ResultRowProps) {
  return (
    <li className="sa-results__item">
      <a className="sa-results__row" href={safeHref(href)} aria-current={current ? "true" : undefined}>
        {imageSrc ? (
          <img className="sa-results__avatar" src={imageSrc} alt="" width={44} height={44} />
        ) : (
          <span className="sa-results__avatar sa-results__avatar--initials" aria-hidden="true">
            {initialsOf(title)}
          </span>
        )}
        <span className="sa-results__text">
          <span className="sa-results__title">{title}</span>
          {detail ? <span className="sa-results__detail">{detail}</span> : null}
        </span>
        {aside ? <span className="sa-results__aside">{aside}</span> : null}
        <IconChevronRight className="sa-results__chevron" size={20} />
      </a>
    </li>
  );
}
