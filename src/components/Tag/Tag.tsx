import type { ReactNode } from "react";

export type TagTone = "success" | "warning" | "info" | "amber" | "danger" | "neutral";

export interface TagProps {
  /** The colour, which must match the words: "Approved" is success, "Cancelled" is danger. */
  tone?: TagTone;
  /** One to three words in sentence case: "Approved", "Needs a leader". */
  children: ReactNode;
  /** Extra words for screen readers when the tag alone isn't clear: "Status: approved". */
  srLabel?: string;
}

/**
 * A short label that describes a thing: its status or type. Pill looks the
 * same, with its own tone names; use Tag in new work. The words carry the meaning,
 * so the colour is never the only signal.
 *
 * ```html
 * <span class="sa-tag sa-tag--success">Approved</span>
 * ```
 */
export function Tag({ tone = "neutral", children, srLabel }: TagProps) {
  return (
    <span className={`sa-tag sa-tag--${tone}`}>
      {srLabel ? (
        <>
          <span aria-hidden="true">{children}</span>
          <span className="sa-visually-hidden">{srLabel}</span>
        </>
      ) : (
        children
      )}
    </span>
  );
}
