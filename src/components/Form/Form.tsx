import type { FormHTMLAttributes, MouseEvent, ReactNode } from "react";
import { Notice } from "../Notice/Notice";

/** A form: fields 20px apart, phone first. Put the buttons in a ButtonRow at the end. */
export function Form({ className, children, noValidate = true, ...rest }: FormHTMLAttributes<HTMLFormElement>) {
  // noValidate by default: our own error messages are clearer than the browser's.
  return (
    <form className={["sa-form", className].filter(Boolean).join(" ")} noValidate={noValidate} {...rest}>
      {children}
    </form>
  );
}

/** A titled group of fields inside a form, such as "Emergency contact". */
export function FormSection({ title, description, children }: { title: ReactNode; description?: ReactNode; children: ReactNode }) {
  return (
    <fieldset className="sa-form-section">
      <legend className="sa-form-section__title">{title}</legend>
      {description ? <p className="sa-form-section__description">{description}</p> : null}
      <div className="sa-form-section__fields">{children}</div>
    </fieldset>
  );
}

export interface FormError {
  /** The id of the field to jump to. Without one, the message shows as words with no link. */
  fieldId?: string;
  /** What to fix, in the same words as the field's own error. */
  message: ReactNode;
}

export interface ErrorSummaryProps {
  errors: FormError[];
  /** Defaults to "1 thing needs fixing" or "N things need fixing". */
  title?: ReactNode;
}

const countWords = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];

/**
 * The list of problems at the top of a form after a failed submit. It takes
 * focus so keyboard and screen reader users land on it, and each link moves
 * to its field. It's an alert, so it's announced when the page loads with
 * it, even with no page scripts.
 */
export function ErrorSummary({ errors, title }: ErrorSummaryProps) {
  if (errors.length === 0) return null;
  const n = errors.length;
  const heading = title ?? `${countWords[n] ?? n} ${n === 1 ? "thing needs" : "things need"} fixing before you can continue`;

  const jump = (fieldId: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    const field = document.getElementById(fieldId);
    if (!field) return;
    e.preventDefault();
    // Show the field's label as well as the box, then put focus in it.
    const label = document.querySelector(`label[for="${CSS.escape(fieldId)}"]`) ?? field;
    label.scrollIntoView({ block: "start" });
    field.focus({ preventScroll: true });
  };

  return (
    <Notice tone="error" focusOnMount title={heading} className="sa-error-summary" role="alert">
      <ul>
        {errors.map((err, i) => (
          <li key={err.fieldId ?? `error-${i}`}>
            {err.fieldId ? (
              <a href={`#${err.fieldId}`} onClick={jump(err.fieldId)}>
                {err.message}
              </a>
            ) : (
              err.message
            )}
          </li>
        ))}
      </ul>
    </Notice>
  );
}
