import type { ReactNode } from "react";

export interface PageFrameProps {
  /** The page: PageHeading, then its sections. */
  children: ReactNode;
  /** A ManageMenu, for an area with more than seven pages or with groups. It shows from 900px; on a phone the area's landing page lists its pages. */
  menu?: ReactNode;
  /** The id of the main element, for the skip link. Defaults to "main". */
  mainId?: string;
}

/**
 * The page between the TopBar and the Footer: its width, its margins and the
 * main landmark, with an optional side menu on a computer. On a phone the
 * main places move to PhoneTabs, so put sa-has-phonetabs on the body.
 */
export function PageFrame({ children, menu, mainId = "main" }: PageFrameProps) {
  return (
    <div className={menu ? "sa-frame sa-frame--menu" : "sa-frame"}>
      {menu ? <div className="sa-frame__menu">{menu}</div> : null}
      <main className="sa-frame__main" id={mainId} tabIndex={-1}>
        {children}
      </main>
    </div>
  );
}
