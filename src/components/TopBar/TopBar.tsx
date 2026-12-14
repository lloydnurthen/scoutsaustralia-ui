import logo from "../../brand/sa-horizontal-full-colour-reversed.png";
import { AccountMenu } from "../AccountMenu/AccountMenu";
import type { AccountMenuProps } from "../AccountMenu/AccountMenu";

export interface TopBarItem {
  /** A short id for the place, matched against `current`: "events". */
  key: string;
  href: string;
  /** A short word in sentence case: "Events", "My profile", "Manage". */
  label: string;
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
 * Plain links and a details disclosure only, so it works with no page
 * scripts. Under 768px the words move to PhoneTabs, the logo drops to 36px
 * tall and the app name may wrap onto two lines.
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
              {items.map((item) => (
                <li key={item.key}>
                  <a href={item.href} aria-current={item.key === current ? "page" : undefined}>
                    {item.label}
                  </a>
                </li>
              ))}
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
