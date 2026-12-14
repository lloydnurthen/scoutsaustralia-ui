export interface AvatarProps {
  /** The person's full name, used for the initials and the picture's alt text. */
  name: string;
  /** A photo, used only with the person's consent. */
  src?: string;
  /** 32, 48 (default) or 72 pixels. */
  size?: "small" | "medium" | "large";
  /** Set when the name is written right beside the avatar, so it isn't read twice. */
  decorative?: boolean;
}

/** One or two letters from a name: "Jordan Ellis" gives "JE", "Avery" gives "A". */
export function initialsFrom(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

/**
 * A person's photo, or their initials on sa-tonal when there's no photo.
 * (sa-yellow initials are kept for the signed-in person in the TopBar.)
 */
export function Avatar({ name, src, size = "medium", decorative = false }: AvatarProps) {
  const cls = `sa-avatar sa-avatar--${size}`;
  if (src) return <img className={cls} src={src} alt={decorative ? "" : name} />;
  return (
    <span className={cls} role={decorative ? undefined : "img"} aria-label={decorative ? undefined : name} aria-hidden={decorative || undefined}>
      {initialsFrom(name)}
    </span>
  );
}
