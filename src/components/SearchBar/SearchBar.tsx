import type { FormEventHandler } from "react";
import { IconChevronDown, IconSearch } from "../../icons/icons";
import { safeAction } from "../../hooks/safeUrl";

export interface SearchBarProps {
  /** What it finds, read out and shown in the empty box: "Find an app or Scout site". */
  label: string;
  /** The form name of the words. Defaults to "q". */
  name?: string;
  defaultValue?: string;
  /** One filter with two to five short choices, starting on All. */
  filter?: {
    /** Names the filter: "Show". */
    label: string;
    name: string;
    options: { value: string; label: string }[];
    defaultValue?: string;
  };
  /** The results page. It's a GET form, so a search can be shared and works with no page scripts. */
  action?: string;
  /** For searching as people type, or without leaving the page. */
  onChange?: FormEventHandler<HTMLFormElement>;
  onSubmit?: FormEventHandler<HTMLFormElement>;
}

/**
 * The main search on a page, with one filter at its end. Use it once, near
 * the top, on a photo or on the page itself. For searching inside a list or
 * a form, use the smaller SearchField.
 */
export function SearchBar({ label, name = "q", defaultValue, filter, action, onChange, onSubmit }: SearchBarProps) {
  return (
    <form className="sa-searchbar" role="search" aria-label={label} method="get" action={safeAction(action)} onChange={onChange} onSubmit={onSubmit}>
      <label className="sa-searchbar__find">
        <IconSearch size={20} />
        <span className="sa-visually-hidden">{label}</span>
        <input type="search" name={name} placeholder={label} defaultValue={defaultValue} autoComplete="off" enterKeyHint="search" />
      </label>
      {filter ? (
        <span className="sa-searchbar__kind">
          <select name={filter.name} aria-label={filter.label} defaultValue={filter.defaultValue}>
            {filter.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
          <IconChevronDown size={18} />
        </span>
      ) : null}
    </form>
  );
}
