import { useEffect, useRef, useState } from "react";

export interface SectionLink {
  /** Where it jumps to: the section's id with a hash, "#risks". */
  href: string;
  /** In sentence case: "What to bring". */
  label: string;
  /** How many things are in the section. 0 keeps its place in the row but isn't a link. */
  count?: number;
}

export interface SectionLinksProps {
  /** Names the links. Defaults to "On this page". */
  label?: string;
  links: SectionLink[];
  /** The href of the section in view. Left out, it follows the page as it scrolls. */
  current?: string;
  /** What an empty section says to a screen reader. Defaults to "nothing on". */
  emptyText?: string;
}

/**
 * Jumps down one long page and marks where you are. Unlike tabs, nothing is
 * hidden. With numbers it suits the months of a year: an empty month keeps
 * its place but can't be chosen. On a phone the row scrolls sideways inside
 * itself.
 *
 * Plain links to ids on the page, so they work with no page scripts. The
 * mark that follows the page as it scrolls needs React.
 */
export function SectionLinks({ label = "On this page", links, current, emptyText = "nothing on" }: SectionLinksProps) {
  const row = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState<string>();
  const follow = current === undefined;
  const hrefs = links
    .filter((l) => l.count !== 0 && l.href.startsWith("#"))
    .map((l) => l.href)
    .join(" ");

  // The section you're in is the last one whose top has passed under the bar.
  useEffect(() => {
    if (!follow || !hrefs) return;
    const update = () => {
      const all = hrefs.split(" ").map((href) => ({ href, el: document.getElementById(href.slice(1)) }));
      const past = all.filter(({ el }) => el && el.getBoundingClientRect().top <= 160);
      setSeen((past[past.length - 1] ?? all.find(({ el }) => el))?.href);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [follow, hrefs]);

  // Keep the marked link in sight, moving only the row and never the page.
  const here = current ?? seen;
  useEffect(() => {
    const box = row.current;
    const link = box?.querySelector<HTMLElement>("[aria-current]");
    if (!box || !link) return;
    const a = box.getBoundingClientRect();
    const b = link.getBoundingClientRect();
    if (b.left < a.left) box.scrollLeft -= a.left - b.left + 16;
    else if (b.right > a.right) box.scrollLeft += b.right - a.right + 16;
  }, [here]);

  const counts = links.some((l) => l.count !== undefined);
  return (
    <nav ref={row} className={counts ? "sa-section-links sa-section-links--counts" : "sa-section-links"} aria-label={label}>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            {link.count === 0 ? (
              <span className="sa-section-links__item sa-section-links__item--none">
                {link.label}
                <span className="sa-visually-hidden">, {emptyText}</span>
              </span>
            ) : (
              <a className="sa-section-links__item" href={link.href.startsWith("#") ? link.href : "#"} aria-current={here === link.href ? "true" : undefined}>
                {link.label}
                {link.count !== undefined ? <span className="sa-section-links__count">{link.count}</span> : null}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
