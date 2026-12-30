import { forwardRef } from "react";
import type { ComponentType, InputHTMLAttributes, ReactNode } from "react";
import type { IconProps } from "../../icons/icons";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** The question, in sentence case: "Preferred name". */
  label: ReactNode;
  /** Adds "Optional" after the label. */
  optional?: boolean;
  /** Help under the box: "What people call you at Scouts". */
  hint?: ReactNode;
  /** An icon at the start of the box, such as a pin for a place. */
  icon?: ComponentType<IconProps>;
  /**
   * What to fix, in plain words: "Enter a 10-digit Australian mobile number,
   * starting with 04." Turns the edge red and marks the box invalid.
   */
  error?: ReactNode;
}

/**
 * A label above a 52px box, with help under it. When something is wrong, the
 * error takes the help's place and says how to fix it.
 * States: rest, hover, focus, filled, error and disabled.
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, optional, icon: Icon, hint, error, id, className, type = "text", "aria-describedby": describedBy, ...rest },
  ref,
) {
  const { controlId: inputId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error, describedBy);

  return (
    <div className={["sa-field", error && "sa-field--error", className].filter(Boolean).join(" ")}>
      <label className="sa-field__label" htmlFor={inputId}>
        {label}
        {optional ? <span className="sa-field__optional"> (optional)</span> : null}
      </label>
      <span className="sa-field__wrap">
        {Icon ? <Icon className="sa-field__icon" size={20} /> : null}
        <input
        ref={ref}
        id={inputId}
        type={type}
        className="sa-field__input"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedByIds}
        {...rest}
        />
      </span>
      {error ? <FieldError id={errorId}>{error}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
    </div>
  );
});
