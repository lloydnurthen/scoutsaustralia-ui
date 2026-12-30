import { useEffect, useId, useRef } from "react";
import type { ChangeEvent, InputHTMLAttributes, ReactNode } from "react";
import { FieldError, FieldHint } from "../Field/Field";

export interface Choice {
  value: string;
  label: ReactNode;
  /** A short line under the choice's words. */
  hint?: ReactNode;
  /** Shown at the end of the row, such as how many match: 12. */
  end?: ReactNode;
  disabled?: boolean;
}

export interface ChoiceGroupProps {
  /** radio: pick one (the default). checkbox: pick any. */
  type?: "radio" | "checkbox";
  /** The question, in sentence case: "How do people apply?" */
  legend: ReactNode;
  hint?: ReactNode;
  /** What to fix, in plain words. */
  error?: ReactNode;
  /** The form field name. */
  name: string;
  choices: Choice[];
  /** The chosen value (radio) or values (checkbox), when the app controls them. */
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: string | string[], event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  /** Draws each choice as a box, for choices that need a line of explanation. */
  boxed?: boolean;
  className?: string;
}

const asArray = (v: string | string[] | undefined) => (v === undefined ? undefined : Array.isArray(v) ? v : [v]);

/**
 * Radio buttons or tick boxes. The whole row is the target. Use for two to six options;
 * for more, use Select.
 */
export function ChoiceGroup({
  type = "radio",
  legend,
  hint,
  error,
  name,
  choices,
  value,
  defaultValue,
  onChange,
  required,
  boxed,
  className,
}: ChoiceGroupProps) {
  const base = `sa-choices-${useId().replace(/:/g, "")}`;
  const hintId = hint && !error ? `${base}-hint` : undefined;
  const errorId = error ? `${base}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;
  const selected = asArray(value);
  const initial = asArray(defaultValue);

  const handle = (choice: string) => (event: ChangeEvent<HTMLInputElement>) => {
    if (!onChange) return;
    if (type === "radio") return onChange(choice, event);
    const current = selected ?? [];
    onChange(event.target.checked ? [...current, choice] : current.filter((v) => v !== choice), event);
  };

  return (
    <fieldset
      className={["sa-choices", error && "sa-choices--error", boxed && "sa-choices--boxed", className].filter(Boolean).join(" ")}
      aria-describedby={describedBy}
      aria-invalid={type === "radio" && error ? true : undefined}
    >
      <legend className="sa-choices__legend">{legend}</legend>
      <div className="sa-choices__list">
        {choices.map((c, i) => {
          const id = `${base}-${i}`;
          const props: InputHTMLAttributes<HTMLInputElement> = {
            id,
            type,
            name,
            value: c.value,
            disabled: c.disabled,
            required: type === "radio" ? required : undefined,
            onChange: handle(c.value),
            "aria-describedby": c.hint ? `${id}-hint` : undefined,
          };
          if (selected) props.checked = selected.includes(c.value);
          else if (initial) props.defaultChecked = initial.includes(c.value);
          return (
            <label key={c.value} className="sa-choice" htmlFor={id}>
              <input className="sa-choice__input" {...props} />
              <span className="sa-choice__text">
                <span className="sa-choice__label">{c.label}</span>
                {c.hint ? (
                  <span className="sa-choice__hint" id={`${id}-hint`}>
                    {c.hint}
                  </span>
                ) : null}
              </span>
              {c.end !== undefined ? <span className="sa-choice__end">{c.end}</span> : null}
            </label>
          );
        })}
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
    </fieldset>
  );
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** The words beside the box: "I've read the code of conduct". */
  label: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** For a box that stands for several others: some are ticked, not all. Shows a dash. */
  mixed?: boolean;
}

/** One tick box on its own, such as agreeing to something. */
export function Checkbox({ label, hint, error, mixed = false, id, className, ...rest }: CheckboxProps) {
  const input = useRef<HTMLInputElement>(null);
  // Browsers only take "some are ticked" from a script, not from the HTML.
  useEffect(() => {
    if (input.current) input.current.indeterminate = mixed;
  }, [mixed]);
  const autoId = `sa-check-${useId().replace(/:/g, "")}`;
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <div className={["sa-choices", error && "sa-choices--error", className].filter(Boolean).join(" ")}>
      <label className="sa-choice" htmlFor={inputId}>
        <input
          ref={input}
          id={inputId}
          type="checkbox"
          className="sa-choice__input"
          aria-invalid={error ? true : undefined}
          aria-describedby={[errorId, hintId].filter(Boolean).join(" ") || undefined}
          {...rest}
        />
        <span className="sa-choice__text">
          <span className="sa-choice__label">{label}</span>
          {hint ? (
            <span className="sa-choice__hint" id={hintId}>
              {hint}
            </span>
          ) : null}
        </span>
      </label>
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
    </div>
  );
}
