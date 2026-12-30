import { Avatar } from "../Avatar/Avatar";

export interface AvatarGroupProps {
  /** Names the group: "People going". */
  label: string;
  people: { key: string; name: string; photoUrl?: string }[];
  /** How many circles before "+5". Defaults to 3. */
  max?: number;
  /** How many people there are, when `people` holds only the first few. */
  total?: number;
  size?: 36 | 44;
}

/**
 * Several people in one small space. The last circle says how many more.
 * Say the number in words beside it: "8 people going".
 */
export function AvatarGroup({ label, people, max = 3, total = people.length, size = 44 }: AvatarGroupProps) {
  const shown = people.slice(0, max);
  const more = total - shown.length;
  return (
    <ul className={`sa-avatars sa-avatars--${size}`} aria-label={label}>
      {shown.map((p) => (
        <li key={p.key}>
          <Avatar name={p.name} photoUrl={p.photoUrl} size={size} />
        </li>
      ))}
      {more > 0 ? (
        <li>
          <span className={`sa-avatar sa-avatar--${size}`} aria-hidden="true">
            +{more}
          </span>
          <span className="sa-visually-hidden">and {more} more</span>
        </li>
      ) : null}
    </ul>
  );
}
