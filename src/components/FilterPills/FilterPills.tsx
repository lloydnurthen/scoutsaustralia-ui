import { useRef } from "react";
import type { ReactNode } from "react";
import { useDetailsMenu } from "../../hooks/useDetailsMenu";
import { safeAction, safeHref } from "../../hooks/safeUrl";
import { IconChevronDown } from "../../icons/icons";

export interface FilterPillsProps {
  /** Names the row: "Filter events". */
  label: string;
  /** FilterPill parts. */
  children: ReactNode;
  /** A compact SearchField, at the end of the row. */
  search?: ReactNode;
  /** Shows Clear all. Pass one of these only when a filter is in use. */
  onClear?: () => void;
  clearHref?: string;
  /** For pages with no scripts: the row is a GET form to this address, and each pill's panel ends with a button that applies it. */
  action?: string;
}

/**
 * Filters in one quiet row, in the same style as the small search beside
 * them. A pill in use turns soft blue and says how many are chosen. For
 * more than about four filters, use Filters, which folds away on a phone.
 */
export function FilterPills({ label, children, search, onClear, clearHref, action }: FilterPillsProps) {
  const inside = (
    <>
      {children}
      {clearHref ? (
        <a className="sa-button sa-button--text sa-button--small" href={safeHref(clearHref)}>
          Clear all
        </a>
      ) : onClear ? (
        <button type="button" className="sa-button sa-button--text sa-button--small" onClick={onClear}>
          Clear all
        </button>
      ) : null}
      {search ? <div className="sa-filter-pills__search">{search}</div> : null}
    </>
  );
  return action !== undefined ? (
    <form className="sa-filter-pills" aria-label={label} method="get" action={safeAction(action)}>
      {inside}
    </form>
  ) : (
    <div className="sa-filter-pills" role="group" aria-label={label}>
      {inside}
    </div>
  );
}

export interface FilterPillProps {
  /** One word in sentence case: "Place". */
  label: string;
  /** How many are chosen. */
  count?: number;
  /** The choices: a ChoiceGroup, or a few Checkboxes. */
  children: ReactNode;
  /** Shows Clear in the panel. */
  onClear?: () => void;
  /** The words on the panel's submit button, for a FilterPills with an action: "Show results". */
  submitLabel?: string;
  /** Can't be used right now, such as when nothing would match. */
  disabled?: boolean;
  /** Starts open. For stories. */
  defaultOpen?: boolean;
}

/** One filter: a pill that opens its choices. Built on details, so it opens with no page scripts. */
export function FilterPill({ label, count = 0, children, onClear, submitLabel, disabled, defaultOpen }: FilterPillProps) {
  const ref = useRef<HTMLDetailsElement>(null);
  useDetailsMenu(ref);
  if (disabled) {
    return (
      <button type="button" className="sa-filter-pill__button" disabled>
        {label}
        <IconChevronDown className="sa-filter-pill__chevron" size={16} />
      </button>
    );
  }
  return (
    <details ref={ref} className={count ? "sa-filter-pill sa-filter-pill--on" : "sa-filter-pill"} open={defaultOpen || undefined}>
      <summary className="sa-filter-pill__button">
        {label}
        {count ? (
          <span className="sa-filter-pill__count">
            {count}
            <span className="sa-visually-hidden"> chosen</span>
          </span>
        ) : null}
        <IconChevronDown className="sa-filter-pill__chevron" size={16} />
      </summary>
      <div className="sa-filter-pill__panel">
        {children}
        {submitLabel || (onClear && count) ? (
          <div className="sa-filter-pill__end">
            {submitLabel ? (
              <button type="submit" className="sa-button sa-button--primary sa-button--small">
                {submitLabel}
              </button>
            ) : null}
            {onClear && count ? (
              <button type="button" className="sa-button sa-button--text sa-button--small" onClick={onClear}>
                Clear
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </details>
  );
}
