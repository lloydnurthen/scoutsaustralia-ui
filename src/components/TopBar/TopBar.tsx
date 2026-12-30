import { useRef } from "react";
import type { ComponentType } from "react";
import logoOnLight from "../../brand/sa-horizontal-on-light.svg";
import logoOnNavy from "../../brand/sa-horizontal-on-navy.svg";
import { useDetailsMenu } from "../../hooks/useDetailsMenu";
import { IconBell, IconChevronDown } from "../../icons/icons";
import type { IconProps } from "../../icons/icons";
import { AccountMenu } from "../AccountMenu/AccountMenu";
import { AppSwitcher, switcherKind } from "../AppSwitcher/AppSwitcher";
import type { AppSwitcherProps } from "../AppSwitcher/AppSwitcher";
import type { AccountMenuProps } from "../AccountMenu/AccountMenu";
import { safeHref } from "../../hooks/safeUrl";

/** A page inside a drop-down. */
export interface TopBarPage {
  /** A short id, matched against `current`: "approvals". */
  key: string;
  href: string;
  /** In sentence case: "Approvals", "Annual check". */
  label: string;
  /** How many things are waiting there, shown at the end of its row. Nothing shows for 0. */
  count?: number;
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
            <a href={safeHref(page.href)} aria-current={page.key === current ? "page" : undefined}>
              {page.label}
              {page.count ? (
                <span className="sa-topbar__count">
                  <span aria-hidden="true">{page.count}</span>
                  <span className="sa-visually-hidden">{`, ${page.count} waiting`}</span>
                </span>
              ) : null}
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
  /** The key of the page you're on. It gets aria-current="page" and a line under it. */
  current?: string;
  /** The signed-in person. Leave out when signed out to show Sign in. */
  account?: AccountMenuProps | null;
  /** Where Sign in goes when signed out. */
  signInHref?: string;
  /** The id of the page's main content, for the skip link. Defaults to "main". */
  mainId?: string;
  /** Swap the logo for a Branch logo that suits the bar's colour. Defaults to the official national logo. */
  logoSrc?: string;
  /**
   * A bell beside the photo that opens your notifications page, with the
   * number of new ones. Leave out for apps that don't send notifications.
   */
  notifications?: TopBarNotifications;
  /**
   * The app switcher. The app's name opens a list of other Scout Apps, or a
   * button with four squares does when there are more than eight. Every Scout
   * App shows it, signed in or not, so people can always get to another app.
   */
  apps?: AppSwitcherProps;
  /** navy (the default) or white. White turns dark with the page. */
  tone?: "navy" | "white";
  /**
   * Which side the places sit from 768px. Left out, a small app with two to
   * four places and only the account beside them has them on the right, and
   * every other app on the left. Set it if that would change from page to
   * page, as places keep the same side across an app.
   */
  placesSide?: "left" | "right";
}

export interface TopBarNotifications {
  /** Your notifications page: "/notifications". */
  href: string;
  /** New notifications since you last looked. Shows from 1; 100 or more shows as 99+. */
  count?: number;
  /** True when you're on the notifications page. */
  current?: boolean;
}

/**
 * The top bar, navy or white: a skip link, the official Scouts Australia
 * logo, a thin line and the app name, places to go as words from 768px, and
 * the account menu. The current place has a line under it. Signed out, Sign
 * in takes the account menu's place.
 *
 * Plain links and details disclosures only, so it works with no page
 * scripts. Under 768px the words move to PhoneTabs and the app name may wrap
 * onto two lines.
 *
 * With `apps`, the app name opens the AppSwitcher and the logo alone goes
 * home. When people have more than about eight apps, a button with four
 * squares sits left of the bell and the photo instead.
 *
 * Apps that send notifications can add a bell beside the photo. It opens
 * your notifications page and shows how many are new; notification settings
 * live in the account menu, not behind the bell.
 *
 * With only one place (often just Help), it stays in the top bar on phones
 * too, and the page has no PhoneTabs.
 *
 * The rule for every Scout App: the words and tabs are places; the photo is
 * you. My profile, sign-in and email settings live only in the account menu.
 *
 * ```html
 * <header class="sa-topbar">
 *   <a class="sa-skip-link" href="#main">Skip to main content</a>
 *   <div class="sa-topbar__inner">
 *     <a class="sa-topbar__home" href="/" aria-label="Campfire, Scouts Australia, home">
 *       <img class="sa-topbar__logo" src="logo.svg" alt="" width="123" height="42">
 *       <span class="sa-topbar__divider" aria-hidden="true"></span>
 *       <span class="sa-topbar__name">Campfire</span>
 *     </a>
 *     <nav>...</nav>
 *     <div class="sa-topbar__end">...</div>
 *   </div>
 * </header>
 *
 * <nav class="sa-topbar__nav" aria-label="Main">
 *   <ul>
 *     <li><a href="/teams">Teams</a></li>
 *     <li>
 *       <details class="sa-topbar__drop sa-topbar__drop--current">
 *         <summary>Roles <span class="sa-visually-hidden">, you're here</span> <svg>...</svg></summary>
 *         <ul class="sa-topbar__panel">
 *           <li><a href="/approvals" aria-current="page">Approvals <span class="sa-topbar__count"><span aria-hidden="true">4</span><span class="sa-visually-hidden">, 4 waiting</span></span></a></li>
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
  logoSrc,
  notifications,
  apps,
  tone = "navy",
  placesSide,
}: TopBarProps) {
  const kind = apps ? switcherKind(apps) : undefined;
  const bell = !!notifications && !!account;
  const side = placesSide ?? (items && items.length > 1 && items.length < 5 && !bell && kind !== "grid" ? "right" : "left");
  const nav = ["sa-topbar__nav", items?.length === 1 && "sa-topbar__nav--single", side === "right" && "sa-topbar__nav--right"].filter(Boolean).join(" ");
  const image = (
    <>
      {logoSrc ? (
        <img className="sa-topbar__logo" src={logoSrc} alt="" width={123} height={42} />
      ) : tone === "white" ? (
        <>
          <img className="sa-topbar__logo sa-topbar__logo--light" src={logoOnLight} alt="" width={123} height={42} />
          <img className="sa-topbar__logo sa-topbar__logo--dark" src={logoOnNavy} alt="" width={123} height={42} />
        </>
      ) : (
        <img className="sa-topbar__logo" src={logoOnNavy} alt="" width={123} height={42} />
      )}
    </>
  );
  return (
    <header className={tone === "white" ? "sa-topbar sa-topbar--white" : "sa-topbar"}>
      <a className="sa-skip-link" href={`#${mainId}`}>
        Skip to main content
      </a>
      <div className="sa-topbar__inner">
        {apps && kind === "name" ? (
          <div className="sa-topbar__home">
            <a href={safeHref(homeHref)} aria-label={`${appName}, Scouts Australia, home`}>
              {image}
            </a>
            <span className="sa-topbar__divider" aria-hidden="true" />
            <AppSwitcher {...apps} from="name" appName={appName} />
          </div>
        ) : (
          <a className="sa-topbar__home" href={safeHref(homeHref)} aria-label={`${appName}, Scouts Australia, home`}>
            {image}
            <span className="sa-topbar__divider" aria-hidden="true" />
            <span className="sa-topbar__name">{appName}</span>
          </a>
        )}
        {items?.length ? (
          <nav className={nav} aria-label="Main">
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
                    <a href={safeHref(href)} aria-current={isCurrentPlace(item, current) ? "page" : undefined}>
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ) : null}
        <div className="sa-topbar__end">
          {apps && kind === "grid" ? <AppSwitcher {...apps} from="grid" /> : null}
          {notifications && account ? <Bell {...notifications} /> : null}
          {account ? (
            <AccountMenu {...account} />
          ) : signInHref ? (
            <a className="sa-button sa-button--outline sa-topbar__signin" href={safeHref(signInHref)}>
              Sign in
            </a>
          ) : null}
        </div>
      </div>
    </header>
  );
}

function Bell({ href, count = 0, current }: TopBarNotifications) {
  const shown = count > 99 ? "99+" : String(count);
  const label = count > 0 ? `Notifications, ${shown} new` : "Notifications";
  return (
    <a className="sa-topbar__bell" href={safeHref(href)} aria-label={label} title="Notifications" aria-current={current ? "page" : undefined}>
      <IconBell size={22} />
      {count > 0 ? (
        <span className="sa-topbar__bell-count" aria-hidden="true">
          {shown}
        </span>
      ) : null}
    </a>
  );
}
