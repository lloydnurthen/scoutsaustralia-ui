import type { ReactNode } from "react";

export interface KeyItem {
  /** info for in person, success for online, neutral for cancelled, as in YearGrid. */
  tone: "info" | "success" | "neutral";
  /** What the colour means: "In person". */
  label: string;
}

/** What each colour in a view means, such as beside a YearGrid. */
export function Key({ items, label = "Key" }: { items: KeyItem[]; label?: string }) {
  return (
    <ul className="sa-key" aria-label={label}>
      {items.map((item) => (
        <li key={item.label} className={`sa-key__item--${item.tone}`}>
          {item.label}
        </li>
      ))}
    </ul>
  );
}

export interface SelectionBarProps {
  /** How many are selected, in words: "3 people selected". */
  text: string;
  /** One to three small Buttons for what's selected. */
  children: ReactNode;
  /** Shows Clear, which selects nothing. */
  onClear?: () => void;
}

/** Takes the Toolbar's place while things in a list are selected. */
export function SelectionBar({ text, children, onClear }: SelectionBarProps) {
  return (
    <div className="sa-selection" role="group" aria-label="Selected">
      <p className="sa-selection__words" role="status">
        {text}
      </p>
      {children}
      {onClear ? (
        <button type="button" className="sa-button sa-button--text sa-button--small" onClick={onClear}>
          Clear
        </button>
      ) : null}
    </div>
  );
}
