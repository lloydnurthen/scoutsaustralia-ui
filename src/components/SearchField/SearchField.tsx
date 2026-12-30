import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { IconSearch } from "../../icons/icons";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  /** The question, in sentence case: "Your Group or formation". */
  label: ReactNode;
  /** 36px and rounded, to sit beside filter pills. The label is read out but not shown. */
  compact?: boolean;
  /** Help under the box. */
  hint?: ReactNode;
  /** What to fix, in plain words. Turns the edge red. */
  error?: ReactNode;
}

/**
 * A TextField box with a search icon at the start. Compact makes it a small
 * pill that matches the filter pills beside it. The browser's own clear button is hidden so every
 * browser looks the same; Escape still clears the box.
 */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, compact, hint, error, id, className, "aria-describedby": describedBy, ...rest },
  ref,
) {
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error, describedBy);
  return (
    <div className={["sa-field", error && "sa-field--error", className].filter(Boolean).join(" ")}>
      <label className={compact ? "sa-visually-hidden" : "sa-field__label"} htmlFor={controlId}>
        {label}
      </label>
      <span className={compact ? "sa-search sa-search--compact" : "sa-search"}>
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
      {error ? <FieldError id={errorId}>{error}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
    </div>
  );
});
