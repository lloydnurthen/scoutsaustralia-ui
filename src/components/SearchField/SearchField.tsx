import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { IconSearch } from "../../icons/icons";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  /** The question, in sentence case: "Your Group or formation". */
  label: ReactNode;
  /** A short hint under the label. */
  hint?: ReactNode;
  /** What to fix, in plain words. Turns the edge red. */
  error?: ReactNode;
}

/**
 * A TextField box with a navy search icon. The icon sits on the same centre
 * line as the Select chevron, so a search box and a drop-down stacked in one
 * form line up exactly. The browser's own clear button is hidden so every
 * browser looks the same; Escape still clears the box.
 */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, hint, error, id, className, "aria-describedby": describedBy, ...rest },
  ref,
) {
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error, describedBy);
  return (
    <div className={["sa-field", error && "sa-field--error", className].filter(Boolean).join(" ")}>
      <label className="sa-field__label" htmlFor={controlId}>
        {label}
      </label>
      {hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
      <span className="sa-search">
        <input
          ref={ref}
          id={controlId}
          type="search"
          className="sa-field__input sa-search__input"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedByIds}
          {...rest}
        />
        <IconSearch className="sa-search__icon" size={20} />
      </span>
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </div>
  );
});
