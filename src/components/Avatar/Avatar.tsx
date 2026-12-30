import { useState } from "react";
import type { Section } from "../SectionBadge/SectionBadge";

export type AvatarSize = 28 | 32 | 36 | 44 | 48 | 64 | 96;

export interface AvatarProps {
  /** The person's full name, used for the initials and the label. */
  name: string;
  /**
   * Their photo, such as the login's picture claim. Used only when it's an
   * https: address or a path on the app's own site. Keep it in the session only, never in a database.
   */
  photoUrl?: string;
  /**
   * 28 for chips, 36 for the top bar and lists, 44 (default) for cards and
   * the account menu, 64 and 96 for a person's own page. 32 and 48 are earlier
   * names for 28 and 44.
   */
  size?: AvatarSize;
  /** Their Section: a dot on a photo, or tinted initials. Name the Section in words nearby. */
  section?: Section;
  /**
   * An earlier choice that made the signed-in person's initials yellow. Both
   * now look the same; use `section` for colour.
   */
  tone?: "person" | "account";
  /** Set when the name is written beside the avatar or on its button, so it isn't read twice. */
  decorative?: boolean;
}

/** Up to two letters from a name: "Jordan Ellis" gives "JE", "Avery" gives "A". */
export function initialsFrom(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? "") : "";
  return (first + last).toUpperCase();
}

/** An https: address, or a path on the app's own site. Anything else (http:, data:, javascript:) is ignored. */
const isSafePhoto = (url?: string) => !!url && (/^https:\/\//i.test(url) || /^(\.{1,2}\/|\/(?!\/)|[^:/?#]+(\/|$))/.test(url));

/**
 * A person's photo, or their initials. Works with no scripts: the initials
 * sit underneath and the photo covers them, so a photo that fails to load
 * (alt="") simply shows the initials. With React, a failed photo is also
 * removed.
 *
 * ```html
 * <span class="sa-avatar sa-avatar--44 sa-avatar--person sa-avatar--tinted sa-avatar--scouts" role="img" aria-label="Jordan Ellis">
 *   <span class="sa-avatar__initials" aria-hidden="true">JE</span>
 *   <img class="sa-avatar__photo" src="https://…" alt="" referrerpolicy="no-referrer">
 *   <span class="sa-avatar__dot"></span>
 * </span>
 * ```
 */
export function Avatar({ name, photoUrl, size = 44, section, tone = "person", decorative = false }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const showPhoto = isSafePhoto(photoUrl) && !failed;
  return (
    <span
      className={["sa-avatar", `sa-avatar--${size}`, `sa-avatar--${tone}`, section && `sa-avatar--tinted sa-avatar--${section}`].filter(Boolean).join(" ")}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
    >
      <span className="sa-avatar__initials" aria-hidden="true">
        {initialsFrom(name)}
      </span>
      {showPhoto ? (
        <img className="sa-avatar__photo" src={photoUrl} alt="" referrerPolicy="no-referrer" onError={() => setFailed(true)} />
      ) : null}
      {showPhoto && section ? <span className="sa-avatar__dot" /> : null}
    </span>
  );
}
