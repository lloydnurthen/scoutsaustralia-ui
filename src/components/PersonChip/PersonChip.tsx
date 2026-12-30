import type { MouseEventHandler } from "react";
import { IconClose, IconPlus } from "../../icons/icons";
import { Avatar } from "../Avatar/Avatar";

export interface PersonChipProps {
  name: string;
  /** Optional photo. */
  src?: string;
  /** Leave out the circle, for a tag rather than a person. */
  plain?: boolean;
  /** Shows a remove button named "Remove {name}". Leave out for a chip that can't be removed. */
  onRemove?: () => void;
}

/** A chosen person: initials or photo, their name, and a remove button. */
export function PersonChip({ name, src, plain, onRemove }: PersonChipProps) {
  return (
    <span className={["sa-chip", onRemove && "sa-chip--removable"].filter(Boolean).join(" ")}>
      {plain ? null : <Avatar name={name} photoUrl={src} size={28} decorative />}
      <span className="sa-chip__name">{name}</span>
      {onRemove ? (
        <button type="button" className="sa-chip__remove" aria-label={`Remove ${name}`} onClick={onRemove}>
          <IconClose size={14} />
        </button>
      ) : null}
    </span>
  );
}

export interface AddChipProps {
  /** What it adds, in sentence case: "Add a tag". */
  children: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

/** The last chip in a row, to add another. */
export function AddChip({ children, onClick }: AddChipProps) {
  return (
    <button type="button" className="sa-chip sa-chip--add" onClick={onClick}>
      <IconPlus size={18} />
      {children}
    </button>
  );
}

export interface PersonChipListProps {
  /** Names the list: "Leaders chosen". */
  label: string;
  people: { id: string; name: string; src?: string }[];
  onRemove?: (id: string) => void;
}

/** A labelled list of chips that wraps onto new lines on a phone. */
export function PersonChipList({ label, people, onRemove }: PersonChipListProps) {
  return (
    <ul className="sa-chips" aria-label={label}>
      {people.map((p) => (
        <li key={p.id}>
          <PersonChip name={p.name} src={p.src} onRemove={onRemove ? () => onRemove(p.id) : undefined} />
        </li>
      ))}
    </ul>
  );
}
