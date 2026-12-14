import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { IconChevronDown, IconSliders } from "../../icons/icons";
import { safeAction, safeHref } from "../../hooks/safeUrl";

export interface FiltersProps {
  /** Names the group: "Filter applications". */
  label: string;
  /** The filter fields: Select, SearchField, ChoiceGroup and so on. */
  children: ReactNode;
  /** How many filters are set, shown on the phone button: "Filters (2 set)". */
  activeCount?: number;
  /** Shows Clear Filters when anything is set. */
  onClear?: () => void;
  /** How many results match, read out politely when it changes: "18 applications". */
  resultText?: string;
  /** Starts with the fields showing on a phone. Phones start closed unless filters are set. */
  defaultOpen?: boolean;
  /**
   * For apps with no page scripts: the fields become a GET form to this
   * address, with a Show Results button, so the filters go in the page's
   * address and the server does the filtering.
   */
  action?: string;
  /** The form's button. Defaults to "Show Results". */
  submitLabel?: string;
  /** Clear Filters as a link, such as the page with no filters in its address. Used with action. */
  clearHref?: string;
}

const COMPUTER = "(min-width: 768px)";

/**
 * Filters above a list or table. On a computer the fields sit in a row on
 * the soft grey panel. Under 768px they fold into one Filters button that
 * opens them, so the list stays near the top of the screen.
 *
 * Built on details and summary, so the button opens with no page scripts.
 * On computers the fields always show: browsers that can style a details'
 * contents show them with CSS alone, and with React the details is opened.
 * Older browsers with no scripts keep the Filters button on computers too.
 *
 * With `action`, the fields are a GET form with a Show Results button, for
 * apps whose server does the filtering and that run no page scripts.
 *
 * ```html
 * <section class="sa-filters" aria-labelledby="f-label">
 *   <h2 id="f-label" class="sa-visually-hidden">Filter applications</h2>
 *   <details class="sa-filters__drop">
 *     <summary class="sa-button sa-button--secondary sa-filters__toggle"><svg>...</svg> Filters <span class="sa-filters__count">(2 set)</span> <svg>...</svg></summary>
 *     <div class="sa-filters__fields">...fields...</div>
 *   </details>
 *   <p class="sa-filters__result" role="status">18 applications</p>
 * </section>
 * ```
 */
export function Filters({
  label,
  children,
  activeCount = 0,
  onClear,
  resultText,
  defaultOpen,
  action,
  submitLabel = "Show Results",
  clearHref,
}: FiltersProps) {
  const id = useId().replace(/:/g, "");
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const details = ref.current;
    if (!details || typeof window.matchMedia !== "function") return;
    const query = window.matchMedia(COMPUTER);
    const sync = () => {
      if (query.matches) details.open = true;
    };
    sync();
    query.addEventListener?.("change", sync);
    return () => query.removeEventListener?.("change", sync);
  }, []);

  return (
    <section className="sa-filters" aria-labelledby={`${id}-label`}>
      <h2 id={`${id}-label`} className="sa-visually-hidden">
        {label}
      </h2>
      <details ref={ref} className="sa-filters__drop" open={defaultOpen || undefined}>
        <summary className="sa-button sa-button--secondary sa-filters__toggle">
          <IconSliders size={20} />
          Filters
          {activeCount ? <span className="sa-filters__count">({activeCount} set)</span> : null}
          <IconChevronDown className="sa-filters__chevron" size={20} />
        </summary>
        {action ? (
          <form className="sa-filters__fields" method="get" action={safeAction(action)}>
            {children}
            <div className="sa-filters__go">
              <button type="submit" className="sa-button sa-button--primary">
                {submitLabel}
              </button>
              {clearHref && activeCount ? (
                <a className="sa-button sa-button--text sa-filters__clear" href={safeHref(clearHref)}>
                  Clear Filters
                </a>
              ) : null}
            </div>
          </form>
        ) : (
          <div className="sa-filters__fields">
            {children}
            {onClear && activeCount ? (
              <button type="button" className="sa-button sa-button--text sa-filters__clear" onClick={onClear}>
                Clear Filters
              </button>
            ) : null}
          </div>
        )}
      </details>
      {resultText !== undefined ? (
        <p className="sa-filters__result" role="status">
          {resultText}
        </p>
      ) : null}
    </section>
  );
}
