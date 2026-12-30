import type { ComponentType } from "react";
import { IconChevronRight } from "../../icons/icons";
import type { IconProps } from "../../icons/icons";
import { safeHref } from "../../hooks/safeUrl";

export interface Place {
  key: string;
  href: string;
  /** The place's name, the same words as the TopBar or drop-down: "Approvals". */
  label: string;
  /** One short line saying what's there: "Term requests waiting for you". */
  detail?: string;
  /** Things waiting there. Read out after the name. */
  count?: number;
  /** A line icon in a soft blue tile, for settings lists. Use icons on every row of a group or none. */
  icon?: ComponentType<IconProps>;
  /** The current setting, shown on the right before the chevron: "AUD", "7:00 am". */
  value?: string;
}

export interface PlaceGroup {
  /** A sentence-case label over a group of places: "People and teams". Leave out for one plain list. */
  label?: string;
  places: Place[];
}

export interface PlaceListProps {
  /** Names the list for screen readers: "Roles", "Everywhere in Campfire". */
  label: string;
  groups: PlaceGroup[];
  /** The key of the page you're on, if it's in the list. */
  current?: string;
}

/**
 * A full-width list of places, one row each. It's the phone's version
 * of a drop-down or side menu: the page a drop-down's tab goes to, an admin
 * area's landing page, and the More page. Plain links, so it works with no
 * page scripts. It never lists My profile or other things about you.
 *
 * It's also the list for a settings page, with an icon on each row and the
 * current value on the right: "Default currency ... AUD".
 *
 * ```html
 * <nav class="sa-places" aria-label="Roles">
 *   <ul>
 *     <li>
 *       <a href="/approvals">
 *         <span class="sa-places__text"><span class="sa-places__title">Approvals</span>
 *         <span class="sa-places__detail">Term requests waiting for you</span></span>
 *         <span class="sa-places__count">3<span class="sa-visually-hidden"> waiting</span></span>
 *         <svg class="sa-places__chevron" aria-hidden="true">...</svg>
 *       </a>
 *     </li>
 *   </ul>
 * </nav>
 * ```
 */
export function PlaceList({ label, groups, current }: PlaceListProps) {
  return (
    <nav className="sa-places" aria-label={label}>
      {groups.map((group, i) => (
        <div key={group.label ?? i} className="sa-places__group">
          {group.label ? <h2 className="sa-places__label">{group.label}</h2> : null}
          <ul>
            {group.places.map((place) => (
              <li key={place.key}>
                <a href={safeHref(place.href)} aria-current={place.key === current ? "page" : undefined}>
                  {place.icon ? (
                    <span className="sa-places__icon">
                      <place.icon size={20} />
                    </span>
                  ) : null}
                  <span className="sa-places__text">
                    <span className="sa-places__title">{place.label}</span>
                    {place.detail ? <span className="sa-places__detail">{place.detail}</span> : null}
                  </span>
                  {place.value ? <span className="sa-places__value">{place.value}</span> : null}
                  {place.count ? (
                    <span className="sa-places__count">
                      {place.count}
                      <span className="sa-visually-hidden"> waiting</span>
                    </span>
                  ) : null}
                  <IconChevronRight className="sa-places__chevron" size={20} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
