import type { ComponentType, MouseEventHandler } from "react";
import logo from "../../brand/sa-horizontal-full-colour-reversed.png";
import type { IconProps } from "../../icons/icons";
import { ButtonLink } from "../Button/Button";

export interface NavItem {
  /** A short word in sentence case: "Events", "My profile", "Manage". */
  label: string;
  href: string;
  /** Marks the page you're on, with aria-current="page". */
  current?: boolean;
  /** The PhoneTabs icon for this place. */
  icon?: ComponentType<IconProps>;
}

export interface TopBarAccount {
  /** Full name, read out with the initials: "Jordan Ellis". */
  name: string;
  /** One or two letters: "JE". */
  initials: string;
}

export interface TopBarProps {
  /** The app's name beside the logo: "Campfire". */
  appName: string;
  /** Where the logo and name go. Defaults to "/". */
  homeHref?: string;
  /** Places to go, shown as words from 768px. Use PhoneTabs for phones. */
  nav?: NavItem[];
  /** The signed-in person. Leave out when signed out to show Sign In. */
  account?: TopBarAccount | null;
  /** Opens the AccountPanel. */
  onAccountClick?: MouseEventHandler<HTMLButtonElement>;
  /** Whether the AccountPanel is open, for aria-expanded. */
  accountOpen?: boolean;
  /** Where Sign In goes when signed out. */
  signInHref?: string;
  /** Swap the logo for a Branch logo. Defaults to the official national logo. */
  logoSrc?: string;
}

/**
 * The navy top bar: the official Scouts Australia logo, a thin divider and the
 * app name, places to go as words from 768px, and the person's yellow
 * initials, which open the AccountPanel. Signed out, Sign In takes their place.
 */
export function TopBar({
  appName,
  homeHref = "/",
  nav,
  account,
  onAccountClick,
  accountOpen,
  signInHref,
  logoSrc = logo,
}: TopBarProps) {
  return (
    <header className="sa-topbar">
      <div className="sa-topbar__inner">
        <a className="sa-topbar__home" href={homeHref} aria-label={`${appName}, Scouts Australia, home`}>
          <img className="sa-topbar__logo" src={logoSrc} alt="" width={123} height={42} />
          <span className="sa-topbar__divider" aria-hidden="true" />
          <span className="sa-topbar__name">{appName}</span>
        </a>
        {nav?.length ? (
          <nav className="sa-topbar__nav" aria-label="Main">
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} aria-current={item.current ? "page" : undefined}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <div className="sa-topbar__end">
          {account ? (
            <button
              type="button"
              className="sa-topbar__account"
              aria-label={`${account.initials}, your account, ${account.name}`}
              aria-haspopup="dialog"
              aria-expanded={accountOpen ?? false}
              onClick={onAccountClick}
            >
              {account.initials}
            </button>
          ) : signInHref ? (
            <ButtonLink href={signInHref} variant="on-dark" className="sa-topbar__signin">
              Sign In
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </header>
  );
}
