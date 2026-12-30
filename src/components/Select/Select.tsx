import { forwardRef } from "react";
import type { ReactNode, SelectHTMLAttributes } from "react";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
  /** A heading over this choice and the ones after it with the same words: "Youth". */
  group?: string;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "children" | "multiple" | "size"> {
  /** The question, in sentence case: "Section". */
  label: ReactNode;
  hint?: ReactNode;
  /** What to fix, in plain words. Turns the edge red. */
  error?: ReactNode;
  options: SelectOption[];
  /**
   * The first, empty choice. Defaults to "Select…". The label already asks
   * the question, so keep it short. Pass null for no empty choice.
   */
  placeholder?: string | null;
}

/**
 * A drop-down that looks like a text box, with our own chevron set in
 * from the edge so it looks the same in every browser. Use it for more than
 * six options; for two to six, use ChoiceGroup.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, options, placeholder = "Select…", id, className, "aria-describedby": describedBy, defaultValue, value, ...rest },
  ref,
) {
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error, describedBy);
  // Start on the empty choice unless a value is given.
  const initial = value === undefined && defaultValue === undefined && placeholder !== null ? { defaultValue: "" } : {};

  return (
    <div className={["sa-field", error && "sa-field--error", className].filter(Boolean).join(" ")}>
      <label className="sa-field__label" htmlFor={controlId}>
        {label}
      </label>
      <span className="sa-select-wrap">
      <select
        ref={ref}
        id={controlId}
        className="sa-field__input sa-select"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedByIds}
        value={value}
        defaultValue={defaultValue}
        {...initial}
        {...rest}
      >
        {placeholder !== null ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {grouped(options).map(({ name, items }, i) =>
          name ? (
            <optgroup key={i} label={name}>
              {items.map(choice)}
            </optgroup>
          ) : (
            items.map(choice)
          ),
        )}
      </select>
      </span>
      {error ? <FieldError id={errorId}>{error}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
    </div>
  );
});

/** Choices next to each other with the same heading go under it together. */
function grouped(options: SelectOption[]) {
  const groups: { name?: string; items: SelectOption[] }[] = [];
  for (const option of options) {
    const last = groups[groups.length - 1];
    if (last && last.name === option.group) last.items.push(option);
    else groups.push({ name: option.group, items: [option] });
  }
  return groups;
}

const choice = (o: SelectOption) => (
  <option key={o.value} value={o.value} disabled={o.disabled}>
    {o.label}
  </option>
);
