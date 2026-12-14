import type { ReactNode } from "react";
import { IconChevronDown, IconTick } from "../../icons/icons";

export interface ProgressBarProps {
  /** What's happening, in sentence case: "Uploading photos". */
  label: string;
  /** How far along. Leave out when you can't tell, for a "Working" bar. */
  value?: number;
  /** Defaults to 100. */
  max?: number;
  /** The words beside the bar. Defaults to the percentage: "40%". */
  valueText?: string;
}

/**
 * A progress bar for uploads and long jobs. The label and the amount are
 * always written as words, so the bar is never the only clue. With no value
 * it says "Working" and the bar stays still.
 */
export function ProgressBar({ label, value, max = 100, valueText }: ProgressBarProps) {
  const known = typeof value === "number";
  const pct = known ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  const text = valueText ?? (known ? `${Math.round(pct)}%` : "Working");
  return (
    <div className="sa-progress">
      <div className="sa-progress__words">
        <span className="sa-progress__label">{label}</span>
        <span className="sa-progress__value" aria-hidden="true">
          {text}
        </span>
      </div>
      <div
        className={["sa-progress__track", !known && "sa-progress__track--unknown"].filter(Boolean).join(" ")}
        role="progressbar"
        aria-label={label}
        aria-valuemin={known ? 0 : undefined}
        aria-valuemax={known ? max : undefined}
        aria-valuenow={known ? value : undefined}
        aria-valuetext={text}
      >
        {known ? <div className="sa-progress__fill" style={{ width: `${pct}%` }} /> : null}
      </div>
    </div>
  );
}

export type StepState = "done" | "started" | "todo";

export interface Step {
  label: string;
  href: string;
  state: StepState;
  /** The step you're on. */
  current?: boolean;
  /** What's still needed, in a short line: "Add your Medicare number". */
  note?: ReactNode;
}

export interface StepListProps {
  steps: Step[];
  /** Names the list for screen readers. Defaults to "Steps". */
  label?: string;
}

const stateWords: Record<StepState, string> = { done: "done", started: "started", todo: "not started" };

/**
 * A numbered list of steps with a dot showing each one's state: a green tick
 * when done, yellow when started, an outline when not started. The step
 * you're on has a pale blue row and Black weight. Under 768px it shortens
 * to one line, "Step 2 of 4: Medical", with the full list a tap away.
 */
export function StepList({ steps, label = "Steps" }: StepListProps) {
  const currentIndex = steps.findIndex((s) => s.current);
  const current = steps[currentIndex];
  return (
    <nav className="sa-steps" aria-label={label}>
      {current ? (
        <details className="sa-steps__phone">
          <summary>
            <span>
              Step {currentIndex + 1} of {steps.length}: <strong>{current.label}</strong>
            </span>
            <IconChevronDown className="sa-steps__arrow" size={18} />
          </summary>
          <StepItems steps={steps} />
        </details>
      ) : null}
      <div className={current ? "sa-steps__full" : undefined}>
        <StepItems steps={steps} />
      </div>
    </nav>
  );
}

function StepItems({ steps }: { steps: Step[] }) {
  return (
    <ol className="sa-steps__list">
      {steps.map((step, i) => (
        <li key={step.href}>
          <a
            href={step.href}
            className={["sa-steps__link", step.current && "sa-steps__link--current"].filter(Boolean).join(" ")}
            aria-current={step.current ? "step" : undefined}
          >
            <span className={`sa-steps__dot sa-steps__dot--${step.state}`} aria-hidden="true">
              {step.state === "done" ? <IconTick size={16} /> : i + 1}
            </span>
            <span className="sa-steps__text">
              {step.label}
              <span className="sa-visually-hidden">, {stateWords[step.state]}</span>
              {step.note ? <span className="sa-steps__note">{step.note}</span> : null}
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
