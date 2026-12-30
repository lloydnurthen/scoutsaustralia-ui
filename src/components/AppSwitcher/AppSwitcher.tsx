import { useId, useRef } from "react";
import { useDetailsMenu } from "../../hooks/useDetailsMenu";
import { safeHref } from "../../hooks/safeUrl";
import { IconApps, IconChevronDown, IconTick } from "../../icons/icons";
import { initialsFrom } from "../Avatar/Avatar";

/** One app in the switcher. */
export interface SwitcherApp {
  /** Matched against `current`. Defaults to `href`. */
  key?: string;
  /** The app's short name, in the words people know it by: "Logo Maker". */
  name: string;
  /** The app's address: "https://logos.scoutsapps.com.au/". */
  href: string;
  /** The app's 48px square icon. Initials show when it's missing. */
  iconSrc?: string;
}

/** A labelled set of apps, such as "Your apps" or "Quick tools". */
export interface SwitcherGroup {
  /** In sentence case: "Your apps". */
  label: string;
  apps: SwitcherApp[];
}

export interface AppSwitcherProps {
  /** Your apps first (when signed in), then the quick tools anyone can use. Empty groups are left out. */
  groups: SwitcherGroup[];
  /** The key (or address) of the app you're in, marked as the one you're on. "all" on the Scout Apps home page, which marks All Scout Apps. */
  current?: string;
  /** A short line under the apps, such as "Sign in to see the apps you can open." */
  note?: string;
  /** Signed out: adds a Sign in to see your apps link to this address. */
  signInHref?: string;
  /** Where every Scout App is listed. Defaults to the Scout Apps home page. */
  allHref?: string;
  /**
   * name: the app's own name opens a short list, for up to about eight apps.
   * grid: a button with four squares opens tiles, for more. On its own the
   * switcher is a grid; TopBar picks by how many apps there are.
   */
  from?: "name" | "grid";
  /** The app you're in, shown as the button when `from` is "name". TopBar fills it in. */
  appName?: string;
  /** Starts open. For stories and server-rendered pages that show it open. */
  defaultOpen?: boolean;
}

/** An https: address, or a path on the app's own site. Anything else is ignored. */
const isSafeImage = (url?: string) => !!url && (/^https:\/\//i.test(url) || /^(\.{1,2}\/|\/(?!\/)|[^:/?#]+(\/|$))/.test(url));

/** More apps than this and TopBar shows the grid button instead of the name. */
export const MOST_APPS_IN_LIST = 8;

/** Which kind of switcher suits this many apps. */
export function switcherKind({ from, groups }: Pick<AppSwitcherProps, "from" | "groups">): "name" | "grid" {
  return from ?? (groups.reduce((sum, g) => sum + g.apps.length, 0) > MOST_APPS_IN_LIST ? "grid" : "name");
}

/**
 * The way between Scout Apps, without going back to the home page. The app's
 * name in the TopBar opens a short list with a tick on the app you're in.
 * People with more than about eight apps get a button with four squares and
 * a panel of tiles instead. Both end with a link to every Scout App, and
 * both show signed in and signed out. Leave out apps the person can't open.
 *
 * Built on details and summary, so it opens with no page scripts; with
 * React, Escape, a tap outside or focus moving away close it, and focus goes
 * back to the button.
 *
 * The package calls no services: the app passes in the list. Apps that sign
 * in with Scout Apps Account can get "Your apps" from Account.
 *
 * ```html
 * <!-- From the name -->
 * <details class="sa-switcher sa-switcher--name">
 *   <summary class="sa-switcher__button"><span class="sa-topbar__name">Logo Maker</span><span class="sa-visually-hidden">, switch app</span><svg>...</svg></summary>
 *   <div class="sa-switcher__panel">
 *     <nav aria-label="Scout Apps">
 *       <p class="sa-switcher__label" id="sa-switcher-0">For everyone</p>
 *       <ul class="sa-switcher__list" aria-labelledby="sa-switcher-0">
 *         <li><a class="sa-switcher__app" href="https://logos.scoutsapps.com.au/" aria-current="page"><span class="sa-switcher__name">Logo Maker</span><svg>...</svg></a></li>
 *       </ul>
 *       <hr class="sa-switcher__line">
 *       <a class="sa-switcher__all" href="https://scoutsapps.com.au/">All Scout Apps</a>
 *     </nav>
 *   </div>
 * </details>
 *
 * <!-- The grid button -->
 * <details class="sa-switcher">
 *   <summary class="sa-switcher__button" aria-label="Scout Apps" title="Scout Apps"><svg>...</svg></summary>
 *   <div class="sa-switcher__panel">
 *     <nav aria-label="Scout Apps">
 *       <p class="sa-switcher__label" id="sa-switcher-0">Your apps</p>
 *       <ul class="sa-switcher__grid" aria-labelledby="sa-switcher-0">
 *         <li><a class="sa-switcher__app" href="https://calendar.scoutsapps.com.au/">
 *           <img class="sa-switcher__icon" src="calendar.svg" alt="" width="48" height="48">
 *           <span class="sa-switcher__name">National Calendar</span></a></li>
 *         <li><a class="sa-switcher__app" href="https://logos.scoutsapps.com.au/" aria-current="page">
 *           <span class="sa-switcher__icon sa-switcher__icon--initials" aria-hidden="true">LM</span>
 *           <span class="sa-switcher__name">Logo Maker</span></a></li>
 *       </ul>
 *       <hr class="sa-switcher__line">
 *       <a class="sa-switcher__all" href="https://scoutsapps.com.au/">All Scout Apps</a>
 *     </nav>
 *   </div>
 * </details>
 * ```
 */
export function AppSwitcher({ groups, current, note, signInHref, allHref = "https://scoutsapps.com.au/", from = "grid", appName, defaultOpen }: AppSwitcherProps) {
  const ref = useRef<HTMLDetailsElement>(null);
  useDetailsMenu(ref);
  const id = useId();
  const list = from === "name";
  const atHome = current === "all" || (!!current && current === allHref);
  const shown = groups.filter((g) => g.apps.length > 0);
  return (
    <details ref={ref} className={list ? "sa-switcher sa-switcher--name" : "sa-switcher"} open={defaultOpen || undefined}>
      {list ? (
        <summary className="sa-switcher__button">
          <span className="sa-topbar__name">{appName ?? "Scout Apps"}</span>
          <span className="sa-visually-hidden">, switch app</span>
          <IconChevronDown className="sa-switcher__chevron" size={18} />
        </summary>
      ) : (
        <summary className="sa-switcher__button" aria-label="Scout Apps" title="Scout Apps">
          <IconApps size={22} />
        </summary>
      )}
      <div className="sa-switcher__panel">
        <nav aria-label="Scout Apps">
          {shown.map((group, g) => (
            <div key={group.label} className="sa-switcher__group">
              <p className="sa-switcher__label" id={`${id}-${g}`}>
                {group.label}
              </p>
              <ul className={list ? "sa-switcher__list" : "sa-switcher__grid"} aria-labelledby={`${id}-${g}`}>
                {group.apps.map((app) => {
                  const here = !!current && (app.key ?? app.href) === current;
                  return (
                    <li key={app.key ?? app.href}>
                      <a className="sa-switcher__app" href={safeHref(app.href)} aria-current={here ? "page" : undefined}>
                        {list ? null : isSafeImage(app.iconSrc) ? (
                          <img className="sa-switcher__icon" src={app.iconSrc} alt="" width={48} height={48} />
                        ) : (
                          <span className="sa-switcher__icon sa-switcher__icon--initials" aria-hidden="true">
                            {initialsFrom(app.name)}
                          </span>
                        )}
                        <span className="sa-switcher__name">
                          {app.name}
                          {here ? <span className="sa-visually-hidden">, you&apos;re here</span> : null}
                        </span>
                        {list && here ? <IconTick className="sa-switcher__tick" size={18} /> : null}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          {note ? <p className="sa-switcher__note">{note}</p> : null}
          <hr className="sa-switcher__line" />
          {signInHref ? (
            <a className="sa-switcher__all" href={safeHref(signInHref)}>
              Sign in to see your apps
            </a>
          ) : null}
          <a className="sa-switcher__all" href={safeHref(allHref)} aria-current={atHome ? "page" : undefined}>
            All Scout Apps
            {atHome ? <IconTick className="sa-switcher__tick" size={18} /> : null}
          </a>
        </nav>
      </div>
    </details>
  );
}
