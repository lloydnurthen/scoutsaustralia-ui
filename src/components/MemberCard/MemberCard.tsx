import type { ReactNode } from "react";
import { Avatar } from "../Avatar/Avatar";
import { SectionBadge, toSection } from "../SectionBadge/SectionBadge";

export interface MemberCardProps {
  name: string;
  /** A photo, used only with the member's consent. */
  photo?: string;
  /** The Section: "Venturer Scouts" or "venturers". A known Section shows as its badge; anything else as words. */
  section?: string;
  /** Their role: "Unit Leader", "Patrol Leader". */
  role?: string;
  /** Their formation: "1st Wattle Creek Scout Group". */
  group?: string;
  /** h2 on its own, h3 in a list under a heading. Defaults to 3. */
  level?: 2 | 3;
  /** Links the name to the member's page. */
  href?: string;
  /** Something small beside the name, such as a status Pill. */
  status?: ReactNode;
  /** An ActionMenu or a button, top right. */
  actions?: ReactNode;
}

/**
 * A member's name, avatar, role, Section and Group on a soft grey card.
 * The Section shows as its SectionBadge. Examples use made-up members only.
 */
export function MemberCard({ name, photo, section, role, group, level = 3, href, status, actions }: MemberCardProps) {
  const H = level === 2 ? "h2" : "h3";
  const sectionKey = section ? toSection(section) : undefined;
  return (
    <article className={["sa-member", href && "sa-member--link"].filter(Boolean).join(" ")}>
      <Avatar name={name} photoUrl={photo} size={64} decorative />
      <div className="sa-member__main">
        <H className="sa-member__name">{href ? <a href={href}>{name}</a> : name}</H>
        {role ? <p className="sa-member__role">{role}</p> : null}
        {section || group ? (
          <dl className="sa-member__facts">
            {section ? (
              <div>
                <dt>Section</dt>
                <dd>{sectionKey ? <SectionBadge section={sectionKey} /> : section}</dd>
              </div>
            ) : null}
            {group ? (
              <div>
                <dt>Group</dt>
                <dd>{group}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        {status ? <div className="sa-member__status">{status}</div> : null}
      </div>
      {actions ? <div className="sa-member__actions">{actions}</div> : null}
    </article>
  );
}
