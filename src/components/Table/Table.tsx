import { useId } from "react";
import type { ReactNode } from "react";

export interface TableColumn<Row> {
  /** Which value in the row this column shows. */
  key: string;
  /** The heading, in sentence case: "Payment status". Also labels the cell when rows stack on a phone. */
  header: string;
  /** Draw the cell yourself. Defaults to the row's value for key. */
  cell?: (row: Row) => ReactNode;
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
  className?: string;
}

/**
 * A white rounded box holding a table. Column headings are sentence case on
 * a pale blue row, and the first cell in each row is the row's heading. Wide
 * tables scroll inside their own box, never the page.
 */
export function Table<Row extends Record<string, unknown>>({
  caption,
  columns,
  rows,
  rowKey,
  stackOnPhone = true,
  className,
}: TableProps<Row>) {
  const captionId = `sa-table-${useId()}`;
  const value = (row: Row, col: TableColumn<Row>): ReactNode => (col.cell ? col.cell(row) : (row[col.key] as ReactNode));

  return (
    // The box can scroll sideways, so it takes keyboard focus and is named by
    // the caption, letting keyboard users scroll it too.
    <div
      className={["sa-table-box", stackOnPhone && "sa-table-box--stack", className].filter(Boolean).join(" ")}
      role="region"
      aria-labelledby={captionId}
      tabIndex={0}
    >
      <table className="sa-table">
        <caption id={captionId}>{caption}</caption>
        <thead>
          <tr>
            {columns.map((col) => (
              <th scope="col" key={col.key}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((col, i) =>
                i === 0 ? (
                  <th scope="row" key={col.key} data-label={col.header}>
                    {value(row, col)}
                  </th>
                ) : (
                  <td key={col.key} data-label={col.header}>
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
