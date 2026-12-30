import { useId } from "react";
import type { ReactNode } from "react";
import { IconError } from "../../icons/icons";

/** Works out the ids that tie a field's label, hint and error to its control. */
export function useFieldIds(id: string | undefined, hint: ReactNode, error: ReactNode, describedBy?: string) {
  const autoId = useId();
  const controlId = id ?? `sa-field-${autoId.replace(/:/g, "")}`;
  // An error takes the hint's place under the box.
  const hintId = hint && !error ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedByIds = [errorId, hintId, describedBy].filter(Boolean).join(" ") || undefined;
  return { controlId, hintId, errorId, describedByIds };
}

export function FieldHint({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p className="sa-field__hint" id={id}>
      {children}
    </p>
  );
}

/** The red line under a field: an icon, then what to fix in plain words. */
export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p className="sa-field__error" id={id}>
      <IconError className="sa-field__error-icon" size={18} />
      <span>
        <span className="sa-visually-hidden">{"Error: "}</span>
        {children}
      </span>
    </p>
  );
}
