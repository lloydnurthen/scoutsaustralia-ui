import { forwardRef, useState } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { useReady } from "../../hooks/useReady";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";

export interface PasswordFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** Defaults to "Password". */
  label?: ReactNode;
  /** The rule, before they type: "At least 12 characters". */
  hint?: ReactNode;
  /** What to fix: "Use at least 12 characters." */
  error?: ReactNode;
  /** "current-password" to sign in (the default), "new-password" to choose one. */
  autoComplete?: "current-password" | "new-password";
}

/**
 * Hidden by default, with a way to check what was typed. People can paste,
 * and password managers can fill it. Show appears once React is running;
 * with no page scripts it's a plain password box.
 */
export const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(function PasswordField(
  { label = "Password", hint, error, id, className, disabled, autoComplete = "current-password", "aria-describedby": describedBy, ...rest },
  ref,
) {
  const ready = useReady();
  const [shown, setShown] = useState(false);
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error, describedBy);
  return (
    <div className={["sa-field", error && "sa-field--error", className].filter(Boolean).join(" ")}>
      <label className="sa-field__label" htmlFor={controlId}>
        {label}
      </label>
      <div className={["sa-box", error && "sa-box--error", disabled && "sa-box--disabled"].filter(Boolean).join(" ")}>
        <input
          ref={ref}
          id={controlId}
          type={shown ? "text" : "password"}
          className="sa-box__input"
          autoComplete={autoComplete}
          autoCapitalize="none"
          spellCheck={false}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedByIds}
          {...rest}
        />
        {ready && !disabled ? (
          <button type="button" className="sa-box__show" aria-controls={controlId} onClick={() => setShown(!shown)}>
            {shown ? "Hide" : "Show"}
            <span className="sa-visually-hidden"> password</span>
          </button>
        ) : null}
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
    </div>
  );
});
