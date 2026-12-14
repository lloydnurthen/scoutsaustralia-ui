import type { ComponentType } from "react";
import type { IconProps } from "../../icons/icons";
import { IconMore } from "../../icons/icons";

export interface PhoneTab {
  /** A short id for the place, matched against `current` and `badge`: "events". */
  key: string;
  href: string;
  /** One short word, always shown: "Events". */
  label: string;
  /** An optional 24px line icon above the word. */
  icon?: ComponentType<IconProps>;
}

export interface PhoneTabsProps {
  /** Two to five places. With six or more, the fifth tab becomes More. */
  items: PhoneTab[];
  /** The key of the page you're on. */
  current?: string;
  /** Counts to show on tabs, by key: { inbox: 3 }. */
  badge?: Record<string, number>;
  /** Where More goes: a page that lists every place. Needed with six or more items. */
  moreHref?: string;
}

/**
 * On a phone, places to go become tabs fixed to the bottom of the screen.
 * Plain links in a nav, so they work with no page scripts. Hidden from
 * 768px, where the TopBar shows the same places as words.
 *
 * The page needs `viewport-fit=cover` in its viewport meta tag and
 * `.sa-has-phonetabs` on the body (or the same bottom padding), so the end
 * of the page clears the tabs and the phone's safe area.
 */
export function PhoneTabs({ items, current, badge = {}, moreHref = "/more" }: PhoneTabsProps) {
  const tooMany = items.length > 5;
  const shown = tooMany ? items.slice(0, 4) : items;
  const inMore = tooMany ? items.slice(4) : [];
  const tabs: PhoneTab[] = tooMany ? [...shown, { key: "more", href: moreHref, label: "More", icon: IconMore }] : shown;
  const moreCurrent = inMore.some((item) => item.key === current) || current === "more";
  const moreCount = inMore.reduce((sum, item) => sum + (badge[item.key] ?? 0), 0);

  return (
    <nav className="sa-phonetabs" aria-label="Main">
      <ul style={{ gridTemplateColumns: `repeat(${tabs.length}, minmax(0, 1fr))` }}>
        {tabs.map(({ key, href, label, icon: Icon }) => {
          const isMore = tooMany && key === "more";
          const isCurrent = isMore ? moreCurrent : key === current;
          const count = isMore ? moreCount : (badge[key] ?? 0);
          return (
            <li key={key}>
              <a href={href} aria-current={isCurrent ? "page" : undefined}>
                <span className="sa-phonetabs__icon" aria-hidden="true">
                  {Icon ? <Icon size={24} /> : null}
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
