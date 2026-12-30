import type { ReactNode } from "react";
import { Avatar } from "../Avatar/Avatar";

export interface HistoryItem {
  key: string;
  /** Who did it, for the circle beside it: "Riley Chen". */
  person: string;
  photoUrl?: string;
  /** A whole sentence: "Riley Chen approved the event". */
  what: ReactNode;
  /** "Today, 3:40 pm", "2 March 2027". */
  when: string;
  /** The exact time for machines: "2027-03-02T15:40+11:00". */
  dateTime?: string;
}

/** What happened to a thing, newest first, with who did it and when. */
export function History({ items, label = "History" }: { items: HistoryItem[]; label?: string }) {
  return (
    <ol className="sa-history" aria-label={label}>
      {items.map((item) => (
        <li key={item.key}>
          <Avatar name={item.person} photoUrl={item.photoUrl} size={36} decorative />
          <div>
            <p className="sa-history__what">{item.what}</p>
            <p className="sa-history__when">{item.dateTime ? <time dateTime={item.dateTime}>{item.when}</time> : item.when}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
