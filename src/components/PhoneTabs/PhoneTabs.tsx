import type { ComponentType } from "react";
import type { IconProps } from "../../icons/icons";
import { IconMore } from "../../icons/icons";
import { safeHref } from "../../hooks/safeUrl";

export interface PhoneTab {
  /** A short id for the place, matched against `current` and `badge`: "events". */
  key: string;
  href: string;
  /** One short word, always shown: "Events". */
  label: string;
  /** A line icon above the word. */
  icon?: ComponentType<IconProps>;
  /**
   * The pages a TopBar drop-down holds. On a phone the drop-down is this one
   * tab, going to `href` (a page listing them), and it's the current tab on
   * any of them. Pass the same items to TopBar and PhoneTabs.
   */
  pages?: { key: string }[];
}

export interface PhoneTabsProps {
  /** Two to five places. With six or more, the fifth tab becomes More. A drop-down counts as one place. */
  items: PhoneTab[];
  /** The key of the page you're on. */
  current?: string;
  /** Counts to show on tabs, by key: { inbox: 3 }. */
  badge?: Record<string, number>;
  /** Where More goes: its own page that lists every place. Never the profile or account page. Needed with six or more items. */
  moreHref?: string;
}

/**
 * On a phone, places to go become tabs fixed to the bottom of the screen.
 * Tabs are places, never you: My profile lives behind the photo in the
 * TopBar. The current tab is a soft blue block.
 * Plain links in a nav, so they work with no page scripts. Hidden from
 * 768px, where the TopBar shows the same places as words.
 *
 * Tabs only appear for two or more places. With one place, often just
 * Help, PhoneTabs renders nothing, the TopBar keeps that word on phones, and
 * the page keeps no space for tabs. So in an app where most people have
 * only Help and admins have more, only admins get tabs.
 *
 * The page needs `viewport-fit=cover` in its viewport meta tag and
 * `.sa-has-phonetabs` on the body (or the same bottom padding), so the end
 * of the page clears the tabs and the phone's safe area.
 */
export function PhoneTabs({ items, current, badge = {}, moreHref = "/more" }: PhoneTabsProps) {
  // One place isn't worth a tab bar: it stays in the TopBar instead.
  if (items.length < 2) return null;
  const tooMany = items.length > 5;
  const shown = tooMany ? items.slice(0, 4) : items;
  const inMore = tooMany ? items.slice(4) : [];
  const tabs: PhoneTab[] = tooMany ? [...shown, { key: "more", href: moreHref, label: "More", icon: IconMore }] : shown;
  const here = (item: PhoneTab) => !!current && (item.key === current || !!item.pages?.some((p) => p.key === current));
  const countOf = (item: PhoneTab) => (badge[item.key] ?? 0) + (item.pages ?? []).reduce((sum, p) => sum + (badge[p.key] ?? 0), 0);
  const moreCurrent = inMore.some(here) || current === "more";
  const moreCount = inMore.reduce((sum, item) => sum + countOf(item), 0);

  return (
    <nav className="sa-phonetabs" aria-label="Main">
      <ul style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
        {tabs.map((tab) => {
          const { key, href, label, icon: Icon } = tab;
          const isMore = tooMany && key === "more";
          const isCurrent = isMore ? moreCurrent : here(tab);
          const count = isMore ? moreCount : countOf(tab);
          return (
            <li key={key}>
              <a href={safeHref(href)} aria-current={isCurrent ? "page" : undefined}>
                <span className="sa-phonetabs__icon" aria-hidden="true">
                  {Icon ? <Icon size={22} /> : null}
                  {count > 0 ? <span className="sa-phonetabs__badge">{count > 99 ? "99+" : count}</span> : null}
                </span>
                <span className="sa-phonetabs__label">{label}</span>
                {count > 0 ? <span className="sa-visually-hidden">, {count} new</span> : null}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
