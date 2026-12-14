import { useId, useState } from "react";
import { IconChevronDown, IconTick } from "../../icons/icons";

export interface ManageLink {
  label: string;
  href: string;
  /** The page you're on. */
  current?: boolean;
  /** How many things are waiting here, such as approvals. Shown in red. */
  count?: number;
  /** A finished setup step: shows a tick. */
  done?: boolean;
}

export interface ManageArea {
  /** The area's name: "People", "Money". */
  label: string;
  /** An area with one page: a single line, no arrow. */
  href?: string;
  /** An area with several pages: a line with an arrow that opens them. */
  links?: ManageLink[];
  /** For a single-page area: the page you're on. */
  current?: boolean;
  /** For a single-page area: things waiting. */
  count?: number;
}

export interface ManageSection {
  /** The group label, in sentence case: "Your events", "National Support Office". */
  label: string;
  areas: ManageArea[];
}

export interface ManageMenuProps {
  sections: ManageSection[];
  /** Names the navigation landmark. Defaults to "Manage". */
  label?: string;
}

function Count({ n }: { n?: number }) {
  if (!n) return null;
  return (
    <span className="sa-manage__count">
      <span aria-hidden="true">{n}</span>
      <span className="sa-visually-hidden">{`, ${n} waiting`}</span>
    </span>
  );
}

function Area({ area }: { area: ManageArea }) {
  const id = useId().replace(/:/g, "");
  const hasCurrent = !!area.links?.some((l) => l.current);
  const [open, setOpen] = useState(hasCurrent);

  if (!area.links) {
    return (
      <li>
        <a className="sa-manage__row" href={area.href} aria-current={area.current ? "page" : undefined}>
          <span className="sa-manage__label">{area.label}</span>
          <Count n={area.count} />
        </a>
      </li>
    );
  }

  const total = area.links.reduce((sum, l) => sum + (l.count ?? 0), 0);
  return (
    <li>
      <button
        type="button"
        className="sa-manage__row sa-manage__toggle"
        aria-expanded={open}
        aria-controls={`${id}-links`}
        onClick={() => setOpen(!open)}
      >
        <span className="sa-manage__label">{area.label}</span>
        {!open ? <Count n={total} /> : null}
        <IconChevronDown className="sa-manage__arrow" size={18} />
      </button>
      <ul id={`${id}-links`} className="sa-manage__links" hidden={!open}>
        {area.links.map((link) => (
          <li key={link.href}>
            <a className="sa-manage__row sa-manage__row--sub" href={link.href} aria-current={link.current ? "page" : undefined}>
              {link.done ? <IconTick className="sa-manage__tick" size={16} title="Done" /> : null}
              <span className="sa-manage__label">{link.label}</span>
              <Count n={link.count} />
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}

/**
 * The side menu on Manage pages. Each section has a sentence-case group label.
 * Areas with several pages fold, with only the area you're in open; an area
 * with one page is a single line with no arrow. The page you're on is a white
 * row in Black weight with a 4px yellow bar on its left. Red counts show
 * things waiting; a folded area shows its total.
 *
 * From 900px it sits on the left, 16rem wide. Under 900px it fills the width,
 * so the Manage page itself can be the menu.
 */
export function ManageMenu({ sections, label = "Manage" }: ManageMenuProps) {
  const baseId = useId().replace(/:/g, "");
  return (
    <nav className="sa-manage" aria-label={label}>
      {sections.map((section, i) => (
        <div key={section.label} className="sa-manage__section">
          <h2 id={`${baseId}-${i}`} className="sa-manage__heading">
            {section.label}
          </h2>
          <ul className="sa-manage__areas" aria-labelledby={`${baseId}-${i}`}>
            {section.areas.map((area) => (
              <Area key={area.label} area={area} />
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
