import type { ReactNode } from "react";
import type { TagTone } from "../Tag/Tag";
import { safeHref } from "../../hooks/safeUrl";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export interface YearEntry {
  key: string;
  /** 1 for January to 12 for December. */
  month: number;
  /** What shows in the month, short: "14 Sat", "6 to 8". */
  text: string;
  /** Read out before the short text, as that alone isn't enough: "National Operations Committee, Saturday 14 March 2027". */
  label: string;
  /** A short note under it on computers, such as "Location TBC". Phones show a * and the key below explains it. */
  note?: string;
  /** Where the entry goes, usually the item's own page. */
  href?: string;
  /** The Tag colour, which must match a key on the page: in person is info, online is success. Defaults to info. */
  tone?: TagTone;
  /** Struck through and grey, with this word after it, such as "Cancelled". */
  struck?: string;
}

export interface YearRow {
  key: string;
  /** The row's name down the side: "National Operations Committee". */
  label: ReactNode;
  /** Where the name goes, such as a list of just this row's items. */
  href?: string;
  /** A short code under the name: "NOC". */
  code?: string;
  entries: YearEntry[];
}

export interface YearGroup {
  /** A heading over a group of rows: "National committees". */
  label: string;
  rows: YearRow[];
}

export interface YearGridProps {
  year: number;
  groups: YearGroup[];
  /** Names the grid for screen readers: "2027 meetings by committee and month". */
  label: string;
  /** What the rows are, read out for the first column: "Committee or team". */
  rowHeading: string;
  /** Shown on a phone card with nothing in the year. Defaults to "No 2027 dates yet." */
  emptyText?: string;
  /** Shown under the phone cards when any entry has a note: "* Tentative or location to be confirmed. Tap a date for details." */
  noteKey?: string;
}

/**
 * A whole year at a glance: rows down the side (committees, teams, Units),
 * the twelve months across, and each entry as a coloured tag that links to
 * its page. Use it when people plan by the year, the way a spreadsheet
 * would show it.
 *
 * From 768px it's a table that scrolls sideways inside its own box, with the
 * row names and month headings staying put. On a phone each row becomes a
 * card with its year as a 4 by 3 grid of months. Both are in the HTML and
 * CSS picks one, so it works with no page scripts. Put a key next to it that
 * says what each colour means.
 *
 * ```html
 * <div class="sa-year">
 *   <div class="sa-year__box" tabindex="0" role="region" aria-label="2027 meetings by committee and month">
 *     <table class="sa-year__grid">
 *       <thead><tr><th scope="col"><span class="sa-visually-hidden">Committee or team</span></th><th scope="col"><abbr title="January">Jan</abbr></th>...</tr></thead>
 *       <tbody>
 *         <tr class="sa-year__group"><th scope="rowgroup" colspan="13">National committees</th></tr>
 *         <tr><th scope="row"><a href="/?body=noc">National Operations Committee</a><span class="sa-year__code">NOC</span></th>
 *           <td></td><td></td><td><a class="sa-tag sa-tag--info sa-year__entry" href="/meetings/12" ><span class="sa-visually-hidden">National Operations Committee, Saturday 14 March 2027: </span>14 Sat</a></td>...</tr>
 *       </tbody>
 *     </table>
 *   </div>
 *   <div class="sa-year__cards">...one card per row, an ol of 12 months...</div>
 * </div>
 * ```
 */
export function YearGrid({ year, groups, label, rowHeading, emptyText, noteKey }: YearGridProps) {
  const hasNotes = groups.some((g) => g.rows.some((r) => r.entries.some((e) => e.note)));
  const byMonth = (row: YearRow, m: number) => row.entries.filter((e) => e.month === m);
  return (
    <div className="sa-year">
      <div className="sa-year__box" tabIndex={0} role="region" aria-label={label}>
        <table className="sa-year__grid">
          <thead>
            <tr>
              <th scope="col" className="sa-year__name">
                <span className="sa-visually-hidden">{rowHeading}</span>
              </th>
              {SHORT.map((m, i) => (
                <th scope="col" key={m}>
                  <abbr title={MONTHS[i]}>{m}</abbr>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groups.map((g) =>
              g.rows.length === 0
                ? null
                : [
                    <tr key={`g-${g.label}`} className="sa-year__group">
                      <th scope="rowgroup" colSpan={13} className="sa-year__name">
                        {g.label}
                      </th>
                    </tr>,
                    ...g.rows.map((row) => (
                      <tr key={row.key}>
                        <th scope="row" className="sa-year__name">
                          <RowName row={row} />
                        </th>
                        {MONTHS.map((_, i) => (
                          <td key={i}>
                            {byMonth(row, i + 1).map((e) => (
                              <Entry key={e.key} entry={e} withNote />
                            ))}
                          </td>
                        ))}
                      </tr>
                    )),
                  ],
            )}
          </tbody>
        </table>
      </div>

      <div className="sa-year__cards">
        {groups.map((g) =>
          g.rows.length === 0 ? null : (
            <section key={g.label} className="sa-year__card-group" aria-label={g.label}>
              <h2 className="sa-year__group-title">{g.label}</h2>
              {g.rows.map((row) => (
                <div key={row.key} className="sa-year__card">
                  <h3 className="sa-year__card-title">
                    <RowName row={row} />
                  </h3>
                  {row.entries.length === 0 ? (
                    <p className="sa-year__empty">{emptyText ?? `No ${year} dates yet.`}</p>
                  ) : (
                    <ol className="sa-year__months">
                      {MONTHS.map((month, i) => {
                        const list = byMonth(row, i + 1);
                        return (
                          <li key={month} className={list.length ? undefined : "sa-year__month--none"}>
                            <span className="sa-year__mon">
                              <abbr title={month}>{SHORT[i]}</abbr>
                            </span>
                            {list.length === 0 ? (
                              <span className="sa-visually-hidden">Nothing</span>
                            ) : (
                              list.map((e) => <Entry key={e.key} entry={e} />)
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </div>
              ))}
            </section>
          ),
        )}
        {hasNotes && noteKey ? <p className="sa-year__key">{noteKey}</p> : null}
      </div>
    </div>
  );
}

function RowName({ row }: { row: YearRow }) {
  return (
    <>
      {row.href ? <a href={safeHref(row.href)}>{row.label}</a> : row.label}
      {row.code ? <span className="sa-year__code">{row.code}</span> : null}
    </>
  );
}

function Entry({ entry, withNote }: { entry: YearEntry; withNote?: boolean }) {
  const className = [
    "sa-tag",
    `sa-tag--${entry.struck ? "neutral" : entry.tone ?? "info"}`,
    "sa-year__entry",
    entry.struck && "sa-year__entry--struck",
  ]
    .filter(Boolean)
    .join(" ");
  // The words people see stay in the name (WCAG 2.5.3); the full date and
  // row go before them for screen readers.
  const hidden = [entry.label, !withNote && entry.struck ? entry.struck.toLowerCase() : null, !withNote ? entry.note : null]
    .filter(Boolean)
    .join(", ");
  const body = (
    <>
      <span className="sa-visually-hidden">{hidden}: </span>
      <span className="sa-year__text">{entry.text}</span>
      {withNote && entry.note ? <span className="sa-year__note">{entry.note}</span> : null}
      {withNote && entry.struck ? <span className="sa-year__note">{entry.struck}</span> : null}
      {!withNote && entry.note ? (
        <span className="sa-year__flag" aria-hidden="true">
          *
        </span>
      ) : null}
    </>
  );
  return entry.href ? (
    <a className={className} href={safeHref(entry.href)}>
      {body}
    </a>
  ) : (
    <span className={className}>{body}</span>
  );
}
