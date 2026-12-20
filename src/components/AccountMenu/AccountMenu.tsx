import { useEffect, useRef } from "react";
import { Avatar, initialsFrom } from "../Avatar/Avatar";
import { AppearanceChoice } from "./AppearanceChoice";

export interface AccountLink {
  href: string;
  /** Bold first line: "My profile". */
  title: string;
  /** Optional short plain line saying what's there. */
  detail?: string;
}

export interface AccountMenuProps {
  name: string;
  email: string;
  /** The login's picture claim. Initials show when it's missing or fails. */
  photoUrl?: string;
  /** The app's own links, such as "My subscribe link". */
  links?: AccountLink[];
  /** Sign Out posts a form to this address. Never a plain link. */
  signOutAction: string;
  /** Starts open. For stories and server-rendered pages that show it open. */
  defaultOpen?: boolean;
  /**
   * Shows the Appearance choice (Automatic, Light or Dark) above Sign Out.
   * On by default, so every Scout App offers it in the same place. Add
   * `themeScript` to the page's head too, so a choice applies before the
   * first paint.
   */
  appearance?: boolean;
}

/**
 * The round button on the right of the TopBar: the person's photo or yellow
 * initials, opening a panel with their name and email, the app's links, the
 * Appearance choice and Sign Out. Built on details and summary, so it opens
 * and closes with no scripts; with React, Escape and a tap outside close it
 * too, and focus goes back to the button.
 *
 * The panel is sized to the screen, never to the 48px button: 360px wide at
 * most, and on a phone fixed between the page edges just under the TopBar,
 * so it can't make the page scroll sideways.
 */
export function AccountMenu({ name, email, photoUrl, links = [], signOutAction, defaultOpen, appearance = true }: AccountMenuProps) {
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const el = details.current;
    if (!el) return;
    const close = (refocus: boolean) => {
      if (!el.open) return;
      el.open = false;
      if (refocus) el.querySelector("summary")?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && el.open) {
        e.preventDefault();
        close(true);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!el.contains(e.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <details ref={details} className="sa-account-menu" open={defaultOpen || undefined}>
      <summary className="sa-account-menu__button" aria-label={`Your account, ${name}, ${initialsFrom(name)}`}>
        <Avatar name={name} photoUrl={photoUrl} tone="account" decorative />
      </summary>
      <div className="sa-account-menu__panel">
        <div className="sa-account-menu__head">
          <Avatar name={name} photoUrl={photoUrl} tone="account" decorative />
          <div className="sa-account-menu__who">
            <p className="sa-account-menu__name">{name}</p>
            <p className="sa-account-menu__email">{email}</p>
          </div>
        </div>
        {links.length ? (
          <ul className="sa-account-menu__links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>
                  <span className="sa-account-menu__title">{link.title}</span>
                  {link.detail ? <span className="sa-account-menu__detail">{link.detail}</span> : null}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        {appearance ? <AppearanceChoice className="sa-account-menu__appearance" /> : null}
        <form className="sa-account-menu__signout" method="post" action={signOutAction}>
          <button type="submit" className="sa-button sa-button--secondary sa-button--block">
            Sign Out
          </button>
        </form>
      </div>
    </details>
  );
}
