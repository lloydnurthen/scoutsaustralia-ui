import { useId, useState } from "react";
import type { ReactNode } from "react";
import { IconSliders } from "../../icons/icons";

export interface FiltersProps {
  /** Names the group: "Filter applications". */
  label: string;
  /** The filter fields: Select, SearchField, ChoiceGroup and so on. */
  children: ReactNode;
  /** How many filters are set, shown on the phone button: "Filters (2)". */
  activeCount?: number;
  /** Shows Clear Filters when anything is set. */
  onClear?: () => void;
  /** How many results match, read out politely when it changes: "18 applications". */
  resultText?: string;
}

/**
 * Filters above a list or table. On a computer the fields sit in a row on
 * the soft grey panel. Under 768px they fold into one Filters button that
 * opens them, so the list stays near the top of the screen.
 */
export function Filters({ label, children, activeCount = 0, onClear, resultText }: FiltersProps) {
  const id = useId().replace(/:/g, "");
  const [open, setOpen] = useState(false);
  return (
    <section className="sa-filters" aria-labelledby={`${id}-label`}>
      <h2 id={`${id}-label`} className="sa-visually-hidden">
        {label}
      </h2>
      <button
        type="button"
        className="sa-button sa-button--secondary sa-filters__toggle"
        aria-expanded={open}
        aria-controls={`${id}-fields`}
        onClick={() => setOpen(!open)}
      >
        <IconSliders size={20} />
        Filters
        {activeCount ? <span className="sa-filters__count">({activeCount} set)</span> : null}
      </button>
      <div id={`${id}-fields`} className={["sa-filters__fields", open && "sa-filters__fields--open"].filter(Boolean).join(" ")}>
        {children}
        {onClear && activeCount ? (
          <button type="button" className="sa-button sa-button--text sa-filters__clear" onClick={onClear}>
            Clear Filters
          </button>
        ) : null}
      </div>
      {resultText !== undefined ? (
        <p className="sa-filters__result" role="status">
          {resultText}
        </p>
      ) : null}
    </section>
  );
}
