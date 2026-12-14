import { createElement } from "react";
import type { ReactNode } from "react";

export interface SectionHeadingProps {
  /** The heading: "Members". */
  title: ReactNode;
  /** Heading level. Defaults to 2. */
  level?: 2 | 3 | 4;
  /** One to three IconButtons. */
  children?: ReactNode;
}

/**
 * A section heading with its small actions on the right, such as Sort and
 * Add Person, so they sit next to the list they change.
 *
 * ```html
 * <div class="sa-section-heading">
 *   <h2 class="sa-type-heading-2">Members</h2>
 *   <div class="sa-section-heading__actions">
 *     <a class="sa-icon-button sa-icon-button--secondary" href="/people/new" aria-label="Add Person" title="Add Person">...</a>
 *   </div>
 * </div>
 * ```
 */
export function SectionHeading({ title, level = 2, children }: SectionHeadingProps) {
  return (
    <div className="sa-section-heading">
      {createElement(`h${level}`, { className: level === 2 ? "sa-type-heading-2" : "sa-type-heading-3" }, title)}
      {children ? <div className="sa-section-heading__actions">{children}</div> : null}
    </div>
  );
}
