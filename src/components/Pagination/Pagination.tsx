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
 * Previous and Next with page numbers for long lists. On a phone it shows
 * only Previous, "Page 3 of 12" and Next.
 */
export function Pagination({ page, pageCount, hrefFor, label = "Pages" }: PaginationProps) {
  if (pageCount <= 1) return null;
  const prev = page > 1 ? page - 1 : null;
  const next = page < pageCount ? page + 1 : null;
  return (
    <nav className="sa-pages" aria-label={label}>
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
