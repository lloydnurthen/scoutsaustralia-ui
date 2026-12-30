import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import type { ChangeEvent, ComponentType, InputHTMLAttributes, ReactNode } from "react";
import { IconClose, IconSearch } from "../../icons/icons";
import type { IconProps } from "../../icons/icons";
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
  /** One button at the end of a compact search, such as Filters. Clear takes its place while there's something typed. */
  action?: { label: string; icon: ComponentType<IconProps>; onClick: () => void };
}

/**
 * A TextField box with a search icon at the start. Compact makes it a small
 * pill that matches the filter pills beside it, with a Clear button once
 * something is typed. The browser's own clear button is hidden so every
 * browser looks the same; Escape still clears the box.
 */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, compact, hint, error, action, id, className, value, defaultValue, onChange, "aria-describedby": describedBy, ...rest },
  ref,
) {
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error, describedBy);
  const input = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => input.current as HTMLInputElement);
  const [typed, setTyped] = useState(Boolean(defaultValue));
  const filled = value !== undefined ? Boolean(value) : typed;
  const ActionIcon = action?.icon;

  // Empties the box the way typing would, so onChange hears about it.
  const clear = () => {
    const el = input.current;
    if (!el) return;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(el, "");
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.focus();
  };

  return (
    <div className={["sa-field", error && "sa-field--error", className].filter(Boolean).join(" ")}>
      <label className={compact ? "sa-visually-hidden" : "sa-field__label"} htmlFor={controlId}>
        {label}
      </label>
      <span className={compact ? "sa-search sa-search--compact" : "sa-search"}>
        <input
          ref={input}
          id={controlId}
          type="search"
          className="sa-field__input sa-search__input"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedByIds}
          value={value}
          defaultValue={defaultValue}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            setTyped(event.target.value !== "");
            onChange?.(event);
          }}
          {...rest}
        />
        <IconSearch className="sa-search__icon" size={20} />
        {compact && filled && !rest.disabled ? (
          <button type="button" className="sa-search__end" aria-label="Clear" onClick={clear}>
            <IconClose size={16} />
          </button>
        ) : compact && action && ActionIcon ? (
          <button type="button" className="sa-search__end" aria-label={action.label} title={action.label} onClick={action.onClick}>
            <ActionIcon size={18} />
          </button>
        ) : null}
      </span>
      {error ? <FieldError id={errorId}>{error}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
    </div>
  );
});
