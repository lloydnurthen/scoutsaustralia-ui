import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { IconError } from "../../icons/icons";

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** The question, in sentence case: "Preferred name". */
  label: ReactNode;
  /** A short hint under the label: "What people call you at Scouts". */
  hint?: ReactNode;
  /**
   * What to fix, in plain words: "Enter a 10-digit Australian mobile number,
   * starting with 04." Turns the edge red and marks the box invalid.
   */
  error?: ReactNode;
}

/**
 * A label, an optional hint, a 52px white text box and, when something is
 * wrong, a red line under the box that says how to fix it.
 * States: rest, hover, focus, filled, error and disabled.
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, hint, error, id, className, type = "text", "aria-describedby": describedBy, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? `sa-field-${autoId}`;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  // The error comes first so screen readers say what to fix before the hint.
  const describedByIds = [errorId, hintId, describedBy].filter(Boolean).join(" ") || undefined;

  return (
    <div className={["sa-field", error && "sa-field--error", className].filter(Boolean).join(" ")}>
      <label className="sa-field__label" htmlFor={inputId}>
        {label}
      </label>
      {hint ? (
        <p className="sa-field__hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      <input
        ref={ref}
        id={inputId}
        type={type}
        className="sa-field__input"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedByIds}
        {...rest}
      />
      {error ? (
        <p className="sa-field__error" id={errorId}>
          <IconError className="sa-field__error-icon" size={20} />
          <span>
            <span className="sa-visually-hidden">Error: </span>
            {error}
          </span>
        </p>
      ) : null}
    </div>
  );
});
