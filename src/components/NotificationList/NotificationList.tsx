import type { ComponentType, ReactNode } from "react";
import type { IconProps } from "../../icons/icons";
import { IconBell } from "../../icons/icons";
import { Avatar } from "../Avatar/Avatar";
import { EmptyState } from "../EmptyState/EmptyState";
import type { Section } from "../SectionBadge/SectionBadge";
import { safeAction, safeHref } from "../../hooks/safeUrl";

export interface NotificationAction {
  /** Sentence case, one to three words: "Approve", "Not now". */
  label: string;
  /** Where the button posts. Each action is its own small form. */
  action?: string;
  /** Or a link, when the action opens a page: "Review request". */
  href?: string;
  /** The main action is navy; others are soft blue. One main action at most. */
  primary?: boolean;
}

export interface NotificationItem {
  id: string;
  /** What happened, in a few words: "Approve Avery Ng's term as Group Leader". */
  title: string;
  /** Who and why, in one line: "Sam Patel asked on behalf of Wattle Creek Scout Group". */
  detail?: string;
  /** When, as people say it: "Today, 3:40 pm", "18 Nov". */
  when: string;
  /** The person it's about or from, shown as their photo or initials. */
  person?: { name: string; photoUrl?: string; section?: Section };
  /** Or an icon, for notices from the app itself. */
  icon?: ComponentType<IconProps>;
  /** Not seen yet: a blue dot and "New" for screen readers. */
  unread?: boolean;
  /** Where the card's title goes, when the notification opens a page. */
  href?: string;
  actions?: NotificationAction[];
}

export interface NotificationListProps {
  items: NotificationItem[];
  /** Hidden fields for every action's form, such as a CSRF token. Each also gets the notification's id as notification. */
  hiddenFields?: ReactNode;
  /** The heading shown when there's nothing. */
  emptyHeading?: string;
  /** The sentence under it. */
  emptyText?: string;
}

/**
 * The page the bell opens: your notifications, newest first, in one list.
 * A row can carry its own buttons so you can act without leaving, such as
 * Approve and Not now on an appointment request. Each button is a small
 * form, so it works with no page scripts.
 *
 * Keep it to things that need you. Settings for what's sent live on the
 * notification settings page, behind the photo.
 *
 * ```html
 * <ul class="sa-inbox">
 *   <li class="sa-inbox__item sa-inbox__item--unread">
 *     <span class="sa-avatar sa-avatar--44">AN</span>
 *     <div class="sa-inbox__body">
 *       <p class="sa-inbox__title"><span class="sa-visually-hidden">New: </span>Approve Avery Ng's term as Group Leader</p>
 *       <p class="sa-inbox__detail">Sam Patel asked for Wattle Creek Scout Group. <span class="sa-inbox__when">Today, 3:40 pm</span></p>
 *       <div class="sa-inbox__actions">
 *         <form method="post" action="/approvals/41/approve"><input type="hidden" name="notification" value="n1">
 *           <button class="sa-button sa-button--small sa-button--primary">Approve</button></form>
 *       </div>
 *     </div>
 *   </li>
 * </ul>
 * ```
 */
export function NotificationList({ items, hiddenFields, emptyHeading = "Nothing new", emptyText = "We'll show things that need you here." }: NotificationListProps) {
  if (items.length === 0) {
    return (
      <div className="sa-inbox">
        <EmptyState icon={IconBell} heading={emptyHeading}>
          {emptyText}
        </EmptyState>
      </div>
    );
  }
  return (
    <ul className="sa-inbox">
      {items.map((n) => (
        <li key={n.id} className={n.unread ? "sa-inbox__item sa-inbox__item--unread" : "sa-inbox__item"}>
          {n.person ? (
            <Avatar name={n.person.name} photoUrl={n.person.photoUrl} size={44} section={n.person.section} />
          ) : n.icon ? (
            <span className="sa-inbox__icon">
              <n.icon size={20} />
            </span>
          ) : null}
          <div className="sa-inbox__body">
            <p className="sa-inbox__title">
              {n.unread ? <span className="sa-visually-hidden">New: </span> : null}
              {n.href ? <a href={safeHref(n.href)}>{n.title}</a> : n.title}
            </p>
            <p className="sa-inbox__detail">
              {n.detail ? <>{n.detail} </> : null}
              <span className="sa-inbox__when">{n.when}</span>
            </p>
            {n.actions && n.actions.length > 0 ? (
              <div className="sa-inbox__actions">
                {n.actions.map((a) => {
                  const className = `sa-button sa-button--small ${a.primary ? "sa-button--primary" : "sa-button--secondary"}`;
                  if (a.href) {
                    return (
                      <a key={a.label} className={className} href={safeHref(a.href)}>
                        {a.label}
                      </a>
                    );
                  }
                  return (
                    <form key={a.label} method="post" action={safeAction(a.action)}>
                      {hiddenFields}
                      <input type="hidden" name="notification" value={n.id} />
                      <button type="submit" className={className}>
                        {a.label}
                      </button>
                    </form>
                  );
                })}
              </div>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
