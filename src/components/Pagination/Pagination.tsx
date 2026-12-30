import { safeHref } from "../../hooks/safeUrl";
import { IconChevronLeft, IconChevronRight } from "../../icons/icons";

export interface PaginationProps {
  /** The page you're on, from 1. */
  page: number;
  /** How many pages there are. */
  pageCount: number;
  /** The link for a page. Pagination uses links so pages can be shared and bookmarked. */
  hrefFor: (page: number) => string;
  /** Names the navigation: "Pages of applications". */
  label?: string;
  /** From 768px, shows page numbers in place of "Page 3 of 12", so people can jump further than one page. */
  numbers?: boolean;
}

/** Page numbers to show: first, last, and the current page with one either side. */
function pagesToShow(page: number, count: number): (number | "gap")[] {
  const wanted = new Set([1, count, page - 1, page, page + 1].filter((p) => p >= 1 && p <= count));
  const sorted = [...wanted].sort((a, b) => a - b);
  const out: (number | "gap")[] = [];
  sorted.forEach((p, i) => {
    const before = sorted[i - 1];
    if (before !== undefined && p - before > 1) out.push("gap");
    out.push(p);
  });
  return out;
}

/**
 * Previous, "Page 3 of 12" and Next, for long lists where place matters. For
 * browsing, use ShowMore. Pages are links, so they can be shared.
 */
export function Pagination({ page, pageCount, hrefFor, label = "Pages", numbers = false }: PaginationProps) {
  if (pageCount <= 1) return null;
  const prev = page > 1 ? page - 1 : null;
  const next = page < pageCount ? page + 1 : null;
  return (
    <nav className={numbers ? "sa-pages sa-pages--numbers" : "sa-pages"} aria-label={label}>
      {prev ? (
        <a className="sa-pages__step" href={hrefFor(prev)} rel="prev" aria-label="Previous page">
          <IconChevronLeft size={20} />
          Previous
        </a>
      ) : (
        <span className="sa-pages__step sa-pages__step--none" aria-hidden="true" />
      )}
      <p className="sa-pages__where">
        Page {page} of {pageCount}
      </p>
      {numbers ? (
        <ul className="sa-pages__list">
          {pagesToShow(page, pageCount).map((p, i) =>
            p === "gap" ? (
              <li key={`gap-${i}`} className="sa-pages__gap" aria-hidden="true">
                …
              </li>
            ) : (
              <li key={p}>
                <a
                  className="sa-pages__num"
                  href={hrefFor(p)}
                  aria-current={p === page ? "page" : undefined}
                  aria-label={`Page ${p}`}
                >
                  {p}
                </a>
              </li>
            ),
          )}
        </ul>
      ) : null}
      {next ? (
        <a className="sa-pages__step" href={hrefFor(next)} rel="next" aria-label="Next page">
          Next
          <IconChevronRight size={20} />
        </a>
      ) : (
        <span className="sa-pages__step sa-pages__step--none" aria-hidden="true" />
      )}
    </nav>
  );
}

export interface ShowMoreProps {
  /** How many are showing now. */
  shown: number;
  /** How many there are. The button goes once they're all showing. */
  total: number;
  /** What they are, in the plural: "events". */
  things: string;
  /** The page with more showing, such as "?show=48", so it works with no page scripts. */
  href?: string;
  /** Loads more in place, when the app does that itself. */
  onClick?: () => void;
}

/**
 * "24 of 86 events" over a Show more button, for browsing a long list.
 *
 * ```html
 * <div class="sa-show-more">
 *   <p class="sa-show-more__count">24 of 86 events</p>
 *   <a class="sa-button sa-button--secondary" href="?show=48">Show more <span class="sa-visually-hidden">events</span></a>
 * </div>
 * ```
 */
export function ShowMore({ shown, total, things, href, onClick }: ShowMoreProps) {
  const words = (
    <>
      Show more <span className="sa-visually-hidden">{things}</span>
    </>
  );
  return (
    <div className="sa-show-more">
      <p className="sa-show-more__count" role="status">
        {shown} of {total} {things}
      </p>
      {shown >= total ? null : href ? (
        <a className="sa-button sa-button--secondary" href={safeHref(href)}>
          {words}
        </a>
      ) : (
        <button type="button" className="sa-button sa-button--secondary" onClick={onClick}>
          {words}
        </button>
      )}
    </div>
  );
}
