import type { HTMLAttributes, ReactNode } from "react";

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** The card's heading. Cards start with a heading. */
  title: ReactNode;
  /** h2 for cards on a page, h3 for cards inside a section. Defaults to 2. */
  level?: 2 | 3;
  /** Makes the whole card a link to this address, through its heading. */
  href?: string;
  /** Something small above the heading, such as a Pill. */
  top?: ReactNode;
  children?: ReactNode;
}

/**
 * A soft grey panel holding one topic: no outline, no shadow, 24px corners,
 * 24px inside on a phone and 32px on a computer. Text boxes inside stay
 * white. With href, the heading is the link and the whole card is the
 * target, so there's one tab stop and one name for screen readers.
 */
export function Card({ title, level = 2, href, top, children, className, ...rest }: CardProps) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <section className={["sa-card", href && "sa-card--link", className].filter(Boolean).join(" ")} {...rest}>
      {top ? <div className="sa-card__top">{top}</div> : null}
      <H className="sa-card__title">{href ? <a href={href}>{title}</a> : title}</H>
      {children ? <div className="sa-card__body">{children}</div> : null}
    </section>
  );
}

/** Cards in a grid: one column on a phone, two from 768px, three from 1280px. */
export function CardGrid({ children, className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={["sa-card-grid", className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </div>
  );
}
