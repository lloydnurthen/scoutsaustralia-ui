import type { NavItem } from "../TopBar/TopBar";

export interface PhoneTabsProps {
  /** Three or four places to go, the same as the TopBar's words. */
  items: NavItem[];
}

/**
 * On a phone, places to go become three or four tabs fixed to the bottom of
 * the screen, each a small icon over a short word. Hidden from 768px, where
 * the TopBar shows the same places as words. A spacer the same height keeps
 * the end of the page clear of the tabs and the phone's safe area.
 */
export function PhoneTabs({ items }: PhoneTabsProps) {
  return (
    <>
      <div className="sa-phonetabs-spacer" aria-hidden="true" />
      <nav className="sa-phonetabs" aria-label="Main">
        <ul style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
          {items.map(({ label, href, current, icon: Icon }) => (
            <li key={href}>
              <a href={href} aria-current={current ? "page" : undefined}>
                {Icon ? <Icon size={22} /> : null}
                <span>{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
