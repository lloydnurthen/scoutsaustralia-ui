import type { ReactNode } from "react";

export interface DetailsItem {
  /** A short label, in sentence case: "When", "Where". */
  label: ReactNode;
  /** The value: words, a Tag, a link, or a few lines. */
  value: ReactNode;
}

export interface DetailsListProps {
  items: DetailsItem[];
  /** "side" (default) puts labels beside values from 480px; "stacked" always puts each label above its value. */
  layout?: "side" | "stacked";
}

/**
 * Labels and values for one thing, such as a meeting's When, How and Where,
 * or a member's details. Labels are bold navy; a value can hold words, Tags
 * or links. On narrow phones each label sits above its value; from 480px
 * they sit side by side. A description list, so screen readers pair each
 * label with its value. No scripts.
 *
 * ```html
 * <dl class="sa-details">
 *   <div class="sa-details__row"><dt>When</dt><dd>Saturday 14 March 2027<br>10:00 am to 4:00 pm</dd></div>
 *   <div class="sa-details__row"><dt>Where</dt><dd>Scout Place, Sydney</dd></div>
 * </dl>
 * ```
 */
export function DetailsList({ items, layout = "side" }: DetailsListProps) {
  return (
    <dl className={layout === "stacked" ? "sa-details sa-details--stacked" : "sa-details"}>
      {items.map((item, i) => (
        <div key={i} className="sa-details__row">
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
