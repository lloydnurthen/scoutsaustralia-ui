import type { HTMLAttributes, ReactNode } from "react";

export type PillTone = "success" | "waiting" | "neutral" | "error" | "info";

export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * success: done, approved or on. waiting: partly done or waiting.
   * neutral: not started or off. error: declined or failed. info: for notes.
   */
  tone?: PillTone;
  /** Always a word, never only a colour: "Approved", "Waiting for parent". */
  children: ReactNode;
}

/**
 * A small rounded label that shows a state. The word carries the meaning;
 * the colour only helps.
 */
export function Pill({ tone = "neutral", className, children, ...rest }: PillProps) {
  return (
    <span className={["sa-pill", `sa-pill--${tone}`, className].filter(Boolean).join(" ")} {...rest}>
      {children}
    </span>
  );
}
