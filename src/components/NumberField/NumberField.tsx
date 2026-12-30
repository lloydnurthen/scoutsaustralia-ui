import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { useReady } from "../../hooks/useReady";
import { IconMinus, IconPlus } from "../../icons/icons";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";
import { IconButton } from "../IconButton/IconButton";

export interface NumberFieldProps {
  /** In sentence case: "People". */
  label: ReactNode;
  name?: string;
  id?: string;
  min?: number;
  max?: number;
  step?: number;
  defaultValue?: number;
  /** null while the box is empty. */
  onValueChange?: (value: number | null) => void;
  /** Say the range: "From 1 to 40". */
  hint?: ReactNode;
  /** What to fix: "Enter a number from 1 to 40." */
  error?: ReactNode;
  required?: boolean;
  disabled?: boolean;
}

/**
 * For small numbers people nudge up or down. They can type it too. For a
 * number nobody would nudge, such as a member number, use TextField.
 *
 * It's the browser's own number input, so it works with no page scripts.
 * The two buttons appear once React is running.
 */
export function NumberField({ label, name, id, min, max, step = 1, defaultValue, onValueChange, hint, error, required, disabled }: NumberFieldProps) {
  const ready = useReady();
  const input = useRef<HTMLInputElement>(null);
  const [text, setText] = useState(defaultValue === undefined ? "" : String(defaultValue));
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error);
  const value = text.trim() === "" || Number.isNaN(Number(text)) ? null : Number(text);
  const change = (next: string) => {
    setText(next);
    onValueChange?.(next.trim() === "" || Number.isNaN(Number(next)) ? null : Number(next));
  };
  const nudge = (by: number) => {
    const from = value ?? (by > 0 ? (min ?? 0) - by : (max ?? 0) - by);
    change(String(Math.min(max ?? Infinity, Math.max(min ?? -Infinity, from + by))));
  };
  return (
    <div className={error ? "sa-field sa-field--error" : "sa-field"}>
      <label className="sa-field__label" htmlFor={controlId}>
        {label}
      </label>
      <div className={["sa-box sa-box--number", error && "sa-box--error", disabled && "sa-box--disabled"].filter(Boolean).join(" ")}>
        {ready ? <IconButton label="One fewer" icon={IconMinus} variant="text" disabled={disabled || (value !== null && min !== undefined && value <= min)} onClick={() => nudge(-step)} /> : null}
        <input
          ref={input}
          id={controlId}
          name={name}
          type="number"
          inputMode="numeric"
          className="sa-box__input"
          min={min}
          max={max}
          step={step}
          value={text}
          onChange={(e) => change(e.target.value)}
          // Scrolling the page with the pointer over the box must not change it.
          onWheel={(e) => e.currentTarget.blur()}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedByIds}
        />
        {ready ? <IconButton label="One more" icon={IconPlus} variant="text" disabled={disabled || (value !== null && max !== undefined && value >= max)} onClick={() => nudge(step)} /> : null}
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
    </div>
  );
}
