import { useEffect, useRef } from "react";
import type { ComponentType } from "react";
import type { IconProps } from "../../icons/icons";
import { safeAction, safeHref } from "../../hooks/safeUrl";
import { sectionName } from "../SectionBadge/SectionBadge";
import type { Section } from "../SectionBadge/SectionBadge";
import { Avatar, initialsFrom } from "../Avatar/Avatar";
import { AppearanceChoice } from "./AppearanceChoice";

export interface AccountLink {
  href: string;
  /** What it opens: "My profile". */
  title: string;
  /** Optional short plain line saying what's there. */
  detail?: string;
  /** A line icon before the words. Give every link one, or none. */
  icon?: ComponentType<IconProps>;
}

export interface AccountMenuProps {
  name: string;
  email: string;
  /** The login's picture claim. Initials show when it's missing or fails. */
  photoUrl?: string;
  /** Their Section: tints the circle, or puts a dot on the photo, and is named in the open menu. */
  section?: Section;
  /** The app's own links, such as "My subscribe link". */
  links?: AccountLink[];
  /** Sign out posts a form to this address. Never a plain link. */
  signOutAction: string;
  /** Starts open. For stories and server-rendered pages that show it open. */
  defaultOpen?: boolean;
  /**
   * Shows the Appearance choice (Automatic, Light or Dark) above Sign out.
   * On by default, so every Scout App offers it in the same place. Add
   * `themeScript` to the page's head too, so a choice applies before the
   * first paint.
   */
  appearance?: boolean;
}

/**
 * The round button on the right of the TopBar: the person's photo or
 * initials tinted by Section, opening a panel with their name and email, the app's links, the
 * Appearance choice and Sign out. Built on details and summary, so it opens
 * and closes with no scripts; with React, Escape and a tap outside close it
 * too, and focus goes back to the button.
 *
 * The panel is sized to the screen, never to the 44px button: 332px wide at
 * most, and on a phone fixed between the page edges just under the TopBar,
 * so it can't make the page scroll sideways.
 */
export function AccountMenu({ name, email, photoUrl, section, links = [], signOutAction, defaultOpen, appearance = true }: AccountMenuProps) {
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
        <Avatar name={name} photoUrl={photoUrl} section={section} size={36} decorative />
      </summary>
      <div className="sa-account-menu__panel">
        <div className="sa-account-menu__head">
          <Avatar name={name} photoUrl={photoUrl} section={section} decorative />
          <div className="sa-account-menu__who">
            <p className="sa-account-menu__name">{name}</p>
            <p className="sa-account-menu__email">{email}</p>
            {section ? <p className="sa-account-menu__section">{sectionName(section)}</p> : null}
          </div>
        </div>
        {links.length ? (
          <ul className="sa-account-menu__links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={safeHref(link.href)}>
                  {link.icon ? <link.icon size={20} /> : null}
                  <span className="sa-account-menu__words">
                    <span className="sa-account-menu__title">{link.title}</span>
                    {link.detail ? <span className="sa-account-menu__detail">{link.detail}</span> : null}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
        {appearance ? <AppearanceChoice className="sa-account-menu__appearance" /> : null}
        <form className="sa-account-menu__signout" method="post" action={safeAction(signOutAction)}>
          <button type="submit" className="sa-account-menu__out">
            Sign out
          </button>
        </form>
      </div>
    </details>
  );
}
