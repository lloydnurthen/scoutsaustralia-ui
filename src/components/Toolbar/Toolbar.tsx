import { Children } from "react";
import type { CSSProperties, ReactNode } from "react";

export interface ToolbarProps {
  /** A SegmentedSwitch that changes the view, such as the year. */
  views?: ReactNode;
  /** Buttons, ButtonLinks and LinkMenus, at most three. Put several downloads in one LinkMenu. */
  children?: ReactNode;
  /** A FilterPills row. It sits beside the views on a computer and under them on a phone. */
  pills?: ReactNode;
  /** A Filters part. On a phone its button sits beside a single action, or on its own row with more; on a computer the fields sit underneath. */
  filters?: ReactNode;
}

/**
 * The controls between a page heading and its list: a view switch, the
 * Filters button and a few actions, with the same 12px gaps every time.
 *
 * On a phone the switch is full width and the buttons share the next row at
 * equal widths, two to a row. On a computer the switch sits on the left, the
 * actions on the right and the filter fields underneath. Layout only, so it
 * works with no page scripts.
 *
 * ```html
 * <div class="sa-toolbar" style="--sa-toolbar-cols: 2">
 *   <div class="sa-toolbar__views"><nav class="sa-segmented" aria-label="Year to show">...</nav></div>
 *   <div class="sa-toolbar__actions"><details class="sa-link-menu">...</details></div>
 *   <div class="sa-toolbar__filters"><section class="sa-filters">...</section></div>
 * </div>
 * ```
 */
export function Toolbar({ views, pills, children, filters }: ToolbarProps) {
  const cells = Children.toArray(children).length;
  const style = { "--sa-toolbar-cols": filters && cells === 1 ? 2 : Math.max(1, Math.min(cells, 2)) } as CSSProperties;
  return (
    <div className={filters && cells === 1 ? "sa-toolbar sa-toolbar--pair" : "sa-toolbar"} style={style}>
      {views ? <div className="sa-toolbar__views">{views}</div> : null}
      {pills ? <div className="sa-toolbar__pills">{pills}</div> : null}
      {children ? <div className="sa-toolbar__actions">{children}</div> : null}
      {filters ? <div className="sa-toolbar__filters">{filters}</div> : null}
    </div>
  );
}
