import { useId, useState } from "react";
import type { ReactNode } from "react";

export interface ToggleProps {
  /** What the switch turns on or off: "Email me when someone applies". */
  label: ReactNode;
  hint?: ReactNode;
  /** On or off, when the app controls it. */
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Words shown beside the switch. Default "On" and "Off", so the state is never shown by colour alone. */
  onLabel?: string;
  offLabel?: string;
  className?: string;
}

/**
 * A switch for a setting that takes effect straight away. For a choice that
 * is saved with a form, use a Checkbox instead.
 */
export function Toggle({
  label,
  hint,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  onLabel = "On",
  offLabel = "Off",
  className,
}: ToggleProps) {
  const base = `sa-toggle-${useId().replace(/:/g, "")}`;
  const [own, setOwn] = useState(defaultChecked);
  const on = checked ?? own;

  const flip = () => {
    if (disabled) return;
    if (checked === undefined) setOwn(!on);
    onChange?.(!on);
  };

  return (
    <div className={["sa-toggle", className].filter(Boolean).join(" ")}>
      <span className="sa-toggle__text">
        <span className="sa-toggle__label" id={`${base}-label`}>
          {label}
        </span>
        {hint ? (
          <span className="sa-toggle__hint" id={`${base}-hint`}>
            {hint}
          </span>
        ) : null}
      </span>
      <button
        type="button"
        role="switch"
        className="sa-toggle__switch"
        aria-checked={on}
        aria-labelledby={`${base}-label`}
        aria-describedby={hint ? `${base}-hint` : undefined}
        aria-disabled={disabled || undefined}
        onClick={flip}
      >
        <span className="sa-toggle__word" aria-hidden="true">
          {on ? onLabel : offLabel}
        </span>
        <span className="sa-toggle__track" aria-hidden="true">
          <span className="sa-toggle__knob" />
        </span>
      </button>
    </div>
  );
}
