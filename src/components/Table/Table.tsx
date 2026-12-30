import { useId } from "react";
import type { ReactNode } from "react";
import { IconChevronDown, IconChevronUp } from "../../icons/icons";
import { Skeleton } from "../Skeleton/Skeleton";
import { safeHref } from "../../hooks/safeUrl";

export interface TableColumn<Row> {
  /** Which value in the row this column shows. */
  key: string;
  /** The heading, in sentence case: "Payment status". Also labels the cell when rows stack on a phone. */
  header: string;
  /** Draw the cell yourself. Defaults to the row's value for key. */
  cell?: (row: Row) => ReactNode;
  /** Lines numbers up on the right, so they're easy to compare. */
  numeric?: boolean;
  /** Lets people sort by this column. Give an address for pages with no scripts, or a function. */
  sort?: TableSort;
}

export interface TableSort {
  /** How the table is sorted by this column now. Leave out when it's sorted by another. */
  direction?: "ascending" | "descending";
  href?: string;
  onSort?: () => void;
}

export interface TableProps<Row> {
  /** What the table lists, in sentence case: "Applications for the Australian Jamboree 2028". */
  caption: ReactNode;
  columns: TableColumn<Row>[];
  rows: Row[];
  /** A unique value for each row, such as its id. */
  rowKey: (row: Row) => string;
  /**
   * Under 768px wide, show each row as a short labelled block instead of
   * squeezed columns. Defaults to true. Set false for short tables that fit.
   */
  stackOnPhone?: boolean;
  /** Marks the row people have open or selected. */
  isCurrent?: (row: Row) => boolean;
  /** Shows grey placeholder rows under the headings while the rows load. */
  loading?: boolean;
  /** An EmptyState, shown in the box in place of the table when there are no rows. */
  empty?: ReactNode;
  className?: string;
}

/**
 * A white rounded box holding a table. Column headings are quiet and in
 * sentence case, and the first cell in each row is the row's heading. Wide
 * tables scroll inside their own box, never the page.
 */
export function Table<Row extends Record<string, unknown>>({
  caption,
  columns,
  rows,
  rowKey,
  stackOnPhone = true,
  isCurrent,
  loading = false,
  empty,
  className,
}: TableProps<Row>) {
  const captionId = `sa-table-${useId()}`;
  const value = (row: Row, col: TableColumn<Row>): ReactNode => (col.cell ? col.cell(row) : (row[col.key] as ReactNode));

  if (empty && !loading && rows.length === 0) {
    return (
      <section className={["sa-table-box", className].filter(Boolean).join(" ")} aria-labelledby={captionId}>
        <p className="sa-visually-hidden" id={captionId}>
          {caption}
        </p>
        {empty}
      </section>
    );
  }

  return (
    // The box can scroll sideways, so it takes keyboard focus and is named by
    // the caption, letting keyboard users scroll it too.
    <div
      className={["sa-table-box", stackOnPhone && "sa-table-box--stack", className].filter(Boolean).join(" ")}
      role="region"
      aria-labelledby={captionId}
      aria-busy={loading || undefined}
      tabIndex={0}
    >
      {loading ? (
        <p className="sa-visually-hidden" role="status">
          Loading
        </p>
      ) : null}
      <table className="sa-table">
        <caption id={captionId}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((col) => (
              <th scope="col" key={col.key} className={col.numeric ? "sa-table__number" : undefined} aria-sort={col.sort?.direction}>
                {col.sort ? <SortHeading sort={col.sort}>{col.header}</SortHeading> : col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading
            ? [0, 1, 2].map((n) => (
                <tr key={n} className="sa-table__waiting" aria-hidden="true">
                  {columns.map((col, i) => (
                    <td key={col.key}>
                      <Skeleton width={i === 0 ? "70%" : "50%"} />
                    </td>
                  ))}
                </tr>
              ))
            : null}
          {(loading ? [] : rows).map((row) => (
            <tr key={rowKey(row)} className={isCurrent?.(row) ? "sa-table__row--current" : undefined} aria-current={isCurrent?.(row) ? "true" : undefined}>
              {columns.map((col, i) =>
                i === 0 ? (
                  <th scope="row" key={col.key} data-label={col.header}>
                    {value(row, col)}
                  </th>
                ) : (
                  <td key={col.key} data-label={col.header} className={col.numeric ? "sa-table__number" : undefined}>
                    {value(row, col)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SortHeading({ sort, children }: { sort: TableSort; children: ReactNode }) {
  const Icon = sort.direction === "ascending" ? IconChevronUp : IconChevronDown;
  const inside = (
    <>
      {children}
      <Icon className={sort.direction ? "sa-table__sort-icon" : "sa-table__sort-icon sa-table__sort-icon--off"} size={16} />
    </>
  );
  return sort.href ? (
    <a className="sa-table__sort" href={safeHref(sort.href)}>
      {inside}
    </a>
  ) : (
    <button type="button" className="sa-table__sort" onClick={sort.onSort}>
      {inside}
    </button>
  );
}
