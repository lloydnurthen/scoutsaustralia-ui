import { forwardRef, useState } from "react";
import type { ChangeEvent, ReactNode, TextareaHTMLAttributes } from "react";
import { FieldFoot, useFieldIds } from "../Field/Field";

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** The question, in sentence case: "Notes for the committee". */
  label: ReactNode;
  /** Help under the box: "Anything people should know before they come". */
  hint?: ReactNode;
  /** What to fix, in plain words. Turns the edge red and marks the box invalid. */
  error?: ReactNode;
  /** How many lines tall it starts. Defaults to 4. People can drag it taller. */
  rows?: number;
}

/**
 * A text box for a few sentences or more, such as notes or a message. It
 * looks and behaves like TextField (label, hint, error under the box) and
 * starts four lines tall. People can drag it taller, never narrower than the
 * page. With maxLength, it shows how much of the limit is used, such as
 * "36 of 200"; without scripts the browser still stops at the limit.
 *
 * ```html
 * <div class="sa-field">
 *   <label class="sa-field__label" for="notes">Notes for the committee</label>
 *   <span class="sa-field__wrap sa-textarea__wrap">
 *     <textarea id="notes" name="notes" rows="4" class="sa-field__input sa-textarea" aria-describedby="notes-hint"></textarea>
 *   </span>
 *   <p class="sa-field__hint" id="notes-hint">Anything people should know before they come</p>
 * </div>
 * ```
 */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, hint, error, id, className, rows = 4, maxLength, onChange, value, defaultValue, "aria-describedby": describedBy, ...rest },
  ref,
) {
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error, describedBy);
  const start = String(value ?? defaultValue ?? "").length;
  const [length, setLength] = useState(start);
  const used = value !== undefined ? String(value).length : length;
  const countId = maxLength ? `${controlId}-count` : undefined;

  return (
    <div className={["sa-field", error && "sa-field--error", className].filter(Boolean).join(" ")}>
      <label className="sa-field__label" htmlFor={controlId}>
        {label}
      </label>
      <span className="sa-field__wrap sa-textarea__wrap">
        <textarea
          ref={ref}
          id={controlId}
          rows={rows}
          className="sa-field__input sa-textarea"
          aria-invalid={error ? true : undefined}
          aria-describedby={[describedByIds, countId].filter(Boolean).join(" ") || undefined}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => {
            setLength(event.target.value.length);
            onChange?.(event);
          }}
          {...rest}
        />
      </span>
      <FieldFoot hint={hint} hintId={hintId} error={error} errorId={errorId} count={maxLength && countId ? { id: countId, used, limit: maxLength } : undefined} />
    </div>
  );
});
