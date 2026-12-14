import type { ReactNode } from "react";
import { Breadcrumbs } from "../Breadcrumbs/Breadcrumbs";
import type { Crumb } from "../Breadcrumbs/Breadcrumbs";

export interface PageHeadingProps {
  /** The page's one h1, in sentence case: "National Calendar". */
  title: ReactNode;
  /** One or two sentences under it saying what's here: "National meetings, soonest first." */
  intro?: ReactNode;
  /** A short label above the title, such as a committee's code: "NOC". */
  eyebrow?: ReactNode;
  /** Where this page sits. On a phone they become one back link. */
  crumbs?: Crumb[];
  /** One or two buttons for the whole page, such as Add Meeting. They sit on the right on a computer and under the intro on a phone. */
  actions?: ReactNode;
}

/**
 * The top of every page: breadcrumbs, an optional eyebrow, the h1 and a
 * short intro, with page actions on the right from 768px. Use it once per
 * page, straight after the TopBar. No scripts.
 *
 * ```html
 * <header class="sa-page-heading">
 *   <nav class="sa-breadcrumbs" aria-label="Breadcrumb">...</nav>
 *   <div class="sa-page-heading__row">
 *     <div class="sa-page-heading__text">
 *       <p class="sa-page-heading__eyebrow">NOC</p>
 *       <h1 class="sa-page-heading__title">National Operations Committee</h1>
 *       <p class="sa-page-heading__intro">Saturday 14 March 2027</p>
 *     </div>
 *     <div class="sa-page-heading__actions"><a class="sa-button sa-button--primary" href="/meetings/new">Add Meeting</a></div>
 *   </div>
 * </header>
 * ```
 */
export function PageHeading({ title, intro, eyebrow, crumbs, actions }: PageHeadingProps) {
  return (
    <header className="sa-page-heading">
      {crumbs && crumbs.length > 0 ? <Breadcrumbs items={crumbs} /> : null}
      <div className="sa-page-heading__row">
        <div className="sa-page-heading__text">
          {eyebrow ? <p className="sa-page-heading__eyebrow">{eyebrow}</p> : null}
          <h1 className="sa-page-heading__title">{title}</h1>
          {intro ? <p className="sa-page-heading__intro">{intro}</p> : null}
        </div>
        {actions ? <div className="sa-page-heading__actions">{actions}</div> : null}
      </div>
    </header>
  );
}
