import { useId } from "react";
import type { ReactNode } from "react";

export interface PageSectionProps {
  /** In sentence case: "What to bring". */
  title: ReactNode;
  /** One line that explains the section. Leave it out if the heading is enough. */
  intro?: ReactNode;
  /** The section's id, so SectionLinks can jump to it. */
  id?: string;
  children?: ReactNode;
}

/**
 * Part of a page: a heading, an optional line of explanation, then its
 * content or a few SectionGroups side by side. Space sets sections apart, so
 * there are no boxes or lines around them.
 */
export function PageSection({ title, intro, id, children }: PageSectionProps) {
  const auto = useId();
  const titleId = `${id ?? auto}-title`;
  return (
    <section className="sa-page-section" id={id} aria-labelledby={titleId}>
      <h2 className="sa-page-section__title" id={titleId}>
        {title}
      </h2>
      {intro ? <p className="sa-page-section__intro">{intro}</p> : null}
      {children ? <div className="sa-page-section__body">{children}</div> : null}
    </section>
  );
}

/** Groups in two columns, or one on a phone. Put SectionGroups in it. */
export function SectionGroups({ children }: { children: ReactNode }) {
  return <div className="sa-page-section__groups">{children}</div>;
}

/** A small heading and what belongs under it. */
export function SectionGroup({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div className="sa-page-section__group">
      <h3 className="sa-page-section__group-title">{title}</h3>
      {children}
    </div>
  );
}
