import { useRef } from "react";
import type { ComponentType } from "react";
import logo from "../../brand/sa-horizontal-full-colour-reversed.png";
import { useDetailsMenu } from "../../hooks/useDetailsMenu";
import { IconChevronDown } from "../../icons/icons";
import type { IconProps } from "../../icons/icons";
import { AccountMenu } from "../AccountMenu/AccountMenu";
import type { AccountMenuProps } from "../AccountMenu/AccountMenu";

/** A page inside a drop-down. */
export interface TopBarPage {
  /** A short id, matched against `current`: "approvals". */
  key: string;
  href: string;
  /** In sentence case: "Approvals", "Annual check". */
  label: string;
}

export interface TopBarItem {
  /** A short id for the place, matched against `current`: "events". */
  key: string;
  /** The place's page. For a drop-down, the page that lists its pages: PhoneTabs links here. */
  href: string;
  /** One short word in sentence case, never about you: "Events", "Teams", "Admin". Ten letters at most, so it fits a phone tab. */
  label: string;
  /** A 24px line icon for the phone tab. TopBar doesn't show it. */
  icon?: ComponentType<IconProps>;
  /**
   * Two or more related pages make this a drop-down on computers, one level
   * deep. On a phone it's one tab that goes to `href`. With one page it's a
   * plain link to that page.
   */
  pages?: TopBarPage[];
}

/** True when `current` is this place or one of its pages. */
export function isCurrentPlace(item: Pick<TopBarItem, "key" | "pages">, current?: string) {
  return !!current && (item.key === current || !!item.pages?.some((p) => p.key === current));
}

function DropDown({ item, current }: { item: TopBarItem; current?: string }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useDetailsMenu(ref);
  const here = isCurrentPlace(item, current);
  return (
    <details ref={ref} className={["sa-topbar__drop", here && "sa-topbar__drop--current"].filter(Boolean).join(" ")}>
      <summary>
        {item.label}
        {here ? <span className="sa-visually-hidden">, you&apos;re here</span> : null}
        <IconChevronDown className="sa-topbar__chevron" size={16} />
      </summary>
      <ul className="sa-topbar__panel">
        {item.pages!.map((page) => (
          <li key={page.key}>
            <a href={page.href} aria-current={page.key === current ? "page" : undefined}>
              {page.label}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}

export interface TopBarProps {
  /** The app's name beside the logo: "Campfire". */
  appName: string;
  /** Where the logo and name go. Defaults to "/". */
  homeHref?: string;
  /** Places to go, shown as words from 768px. PhoneTabs shows them on phones. */
  items?: TopBarItem[];
  /** The key of the page you're on. It gets aria-current="page" and the yellow bar. */
  current?: string;
  /** The signed-in person. Leave out when signed out to show Sign In. */
  account?: AccountMenuProps | null;
  /** Where Sign In goes when signed out. */
  signInHref?: string;
  /** The id of the page's main content, for the skip link. Defaults to "main". */
  mainId?: string;
  /** Swap the logo for a Branch logo. Defaults to the official national logo. */
  logoSrc?: string;
}

/**
 * The navy top bar: a skip link, the official Scouts Australia logo, a thin
 * divider and the app name, places to go as words from 768px, and the
 * account menu. Signed out, Sign In takes the account menu's place.
 *
 * Plain links and details disclosures only, so it works with no page
 * scripts. Under 768px the words move to PhoneTabs, the logo drops to 36px
 * tall and the app name may wrap onto two lines.
 *
 * The rule for every Scout App: the words and tabs are places; the photo is
 * you. My profile, sign-in and email settings live only in the account menu.
 *
 * ```html
 * <nav class="sa-topbar__nav" aria-label="Main">
 *   <ul>
 *     <li><a href="/teams">Teams</a></li>
 *     <li>
 *       <details class="sa-topbar__drop sa-topbar__drop--current">
 *         <summary>Roles <span class="sa-visually-hidden">, you're here</span> <svg>...</svg></summary>
 *         <ul class="sa-topbar__panel">
 *           <li><a href="/approvals" aria-current="page">Approvals</a></li>
 *           <li><a href="/terms">Terms</a></li>
 *         </ul>
 *       </details>
 *     </li>
 *   </ul>
 * </nav>
 * ```
 */
export function TopBar({
  appName,
  homeHref = "/",
  items,
  current,
  account,
  signInHref,
  mainId = "main",
  logoSrc = logo,
}: TopBarProps) {
  return (
    <header className="sa-topbar">
      <a className="sa-skip-link" href={`#${mainId}`}>
        Skip to content
      </a>
      <div className="sa-topbar__inner">
        <a className="sa-topbar__home" href={homeHref} aria-label={`${appName}, Scouts Australia, home`}>
          <img className="sa-topbar__logo" src={logoSrc} alt="" width={123} height={42} />
          <span className="sa-topbar__divider" aria-hidden="true" />
          <span className="sa-topbar__name">{appName}</span>
        </a>
        {items?.length ? (
          <nav className="sa-topbar__nav" aria-label="Main">
            <ul>
              {items.map((item) => {
                const pages = item.pages ?? [];
                if (pages.length > 1) {
                  return (
                    <li key={item.key}>
                      <DropDown item={item} current={current} />
                    </li>
                  );
                }
                const only = pages[0];
                const href = only ? only.href : item.href;
                return (
                  <li key={item.key}>
                    <a href={href} aria-current={isCurrentPlace(item, current) ? "page" : undefined}>
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}
        <div className="sa-topbar__end">
          {account ? (
            <AccountMenu {...account} />
          ) : signInHref ? (
            <a className="sa-button sa-button--on-dark sa-topbar__signin" href={signInHref}>
              Sign In
            </a>
          ) : null}
        </div>
      </div>
    </header>
  );
}
