import type { ReactNode } from "react";
import { IconChevronDown } from "../../icons/icons";

export interface ExpandableRowProps {
  /** What's inside, often a question: "What if it rains?" */
  title: ReactNode;
  children: ReactNode;
  /** Starts open. */
  defaultOpen?: boolean;
  /** Rows with the same name open one at a time. */
  name?: string;
}

/**
 * Shows more in place. Use it for detail most people can skip, never for
 * something everyone needs. Built on details and summary, so it opens with
 * no page scripts and find in page can open it.
 */
export function ExpandableRow({ title, children, defaultOpen, name }: ExpandableRowProps) {
  return (
    <details className="sa-expand" open={defaultOpen || undefined} name={name}>
      <summary>
        {title}
        <IconChevronDown className="sa-expand__chevron" size={20} />
      </summary>
      <div className="sa-expand__body">{typeof children === "string" ? <p>{children}</p> : children}</div>
    </details>
  );
}
