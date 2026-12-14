import { forwardRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import { IconClock } from "../../icons/icons";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";

export interface TimeFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  /** The question, in sentence case: "Start time". */
  label: ReactNode;
  /** Defaults to "For example, 2:30 pm". */
  hint?: ReactNode;
  /** What to fix, in plain words. */
  error?: ReactNode;
}

/**
 * A time box: the browser's own time input (type="time"), so phones show
 * their own time wheel and it works with no page scripts. The value is sent
 * as 24-hour HH:MM ("14:30"), whatever the screen shows. The browser's own
 * clock button is hidden and our clock icon sits on the shared right
 * centre line, so it looks the same in every browser.
 *
 * ```html
 * <div class="sa-field sa-time">
 *   <label class="sa-field__label" for="start">Start time</label>
 *   <p class="sa-field__hint" id="start-hint">For example, 2:30 pm</p>
 *   <span class="sa-time__box">
 *     <input id="start" name="start" type="time" class="sa-field__input sa-time__input" aria-describedby="start-hint">
 *     <svg class="sa-time__icon" aria-hidden="true">...</svg>
 *   </span>
 * </div>
 * ```
 */
export const TimeField = forwardRef<HTMLInputElement, TimeFieldProps>(function TimeField(
  { label, hint = "For example, 2:30 pm", error, id, className, "aria-describedby": describedBy, ...rest },
  ref,
) {
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error, describedBy);
  return (
    <div className={["sa-field", "sa-time", error && "sa-field--error", className].filter(Boolean).join(" ")}>
      <label className="sa-field__label" htmlFor={controlId}>
        {label}
      </label>
      {hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
      <span className="sa-time__box">
        <input
          ref={ref}
          id={controlId}
          type="time"
          className="sa-field__input sa-time__input"
          aria-invalid={error ? true : undefined}
          aria-describedby={describedByIds}
          {...rest}
        />
        <IconClock className="sa-time__icon" size={20} />
      </span>
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </div>
  );
});
