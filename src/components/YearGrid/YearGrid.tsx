import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { IconChevronDown } from "../../icons/icons";
import type { TagTone } from "../Tag/Tag";
import { safeHref } from "../../hooks/safeUrl";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export interface YearEntry {
  key: string;
  /** 1 for January to 12 for December. */
  month: number;
  /** What shows in the month, short: "Sat 14", "6 to 8". The narrow list adds the month: "Sat 14 Mar". */
  text: string;
  /** Read out before the short text, as that alone isn't enough: "National Operations Committee, Saturday 14 March 2027". */
  label: string;
  /** A short note under it in the grid, such as "Location TBC". The narrow list shows a * and the key below explains it. */
  note?: string;
  /** Where the entry goes, usually the item's own page. */
  href?: string;
  /** The colour, which must match a key on the page: in person is info, online is success. Defaults to info. */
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
  /** Teams under this one. They join its block, set in a little, and can be closed. */
  rows?: YearRow[];
  /** Starts with the teams under it closed. Without page scripts they always show. */
  closed?: boolean;
}

export interface YearGroup {
  /** A heading over several blocks: "National committees". Leave it out when the blocks speak for themselves. */
  label?: string;
  rows: YearRow[];
}

export interface YearGridProps {
  year: number;
  groups: YearGroup[];
  /** Names the grid for screen readers: "2027 meetings by committee and month". */
  label: string;
  /** What the rows are, read out for the first column: "Committee or team". */
  rowHeading: string;
  /** What a row is called when it holds others: "teams" (the default) gives "3 teams under it". */
  rowsName?: [one: string, many: string];
  /** Shown in the narrow list for a team with nothing in the year. Defaults to "No meetings this year". */
  emptyText?: string;
  /** Shown under the narrow list when any entry has a note: "* Tentative or location to be confirmed. Tap a date for details." */
  noteKey?: string;
}

/**
 * A year of dates for several teams at once: teams down the side, the twelve
 * months across, and each date a coloured block that links to its page. Each
 * main team and the teams under it sit in one block, which can be closed.
 *
 * With 700px of room it's a table that scrolls sideways inside its own box
 * while the names stay put. In less, such as on a phone, each team lists its
 * own dates. Both are in the HTML and CSS picks one, so it works with no
 * page scripts. Without scripts every block is open and the close buttons
 * aren't there. Put a Key next to it that says what each colour means.
 *
 * ```html
 * <div class="sa-year">
 *   <div class="sa-year__box" tabindex="0" role="region" aria-label="2027 meetings by team and month">
 *     <table class="sa-year__grid">
 *       <thead><tr><th scope="col" class="sa-year__name">2027<span class="sa-visually-hidden">, Team</span></th><th scope="col"><abbr title="January">Jan</abbr></th>...</tr></thead>
 *       <tbody class="sa-year__block">
 *         <tr><th scope="row" class="sa-year__name"><div class="sa-year__cell"><span>Program council</span></div></th>
 *           <td></td><td><a class="sa-year__day sa-year__day--info" href="/meetings/12"><span class="sa-visually-hidden">Program council, Saturday 13 February 2027, in person: </span><span class="sa-year__text">Sat 13</span></a></td>...</tr>
 *         <tr class="sa-year__kid"><th scope="row" class="sa-year__name"><div class="sa-year__cell" style="--sa-year-depth:1"><span>Training team</span></div></th>...</tr>
 *       </tbody>
 *     </table>
 *   </div>
 *   <div class="sa-year__list">
 *     <div class="sa-year__list-group">
 *       <div class="sa-year__team"><p class="sa-year__team-name">Program council</p>
 *         <ul class="sa-year__days"><li><a class="sa-year__day sa-year__day--info" href="/meetings/12">...Sat 13 Feb</a></li></ul></div>
 *     </div>
 *   </div>
 * </div>
 * ```
 */
export function YearGrid({ year, groups, label, rowHeading, emptyText = "No meetings this year", noteKey, rowsName = ["team", "teams"] }: YearGridProps) {
  // Closing a block needs a script, so its buttons only appear once one runs.
  const [ready, setReady] = useState(false);
  const [closed, setClosed] = useState<ReadonlySet<string>>(() => new Set(everyRow(groups).filter((r) => r.closed).map((r) => r.key)));
  useEffect(() => setReady(true), []);
  const toggle = (key: string) =>
    setClosed((was) => {
      const next = new Set(was);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  const all = everyRow(groups);
  const hasNotes = all.some((r) => r.entries.some((e) => e.note));
  const folds = ready && all.some((r) => r.rows?.length);
  const shown = groups.filter((g) => g.rows.length > 0);

  return (
    <div className={folds ? "sa-year sa-year--folds" : "sa-year"}>
      <div className="sa-year__box" tabIndex={0} role="region" aria-label={label}>
        <table className="sa-year__grid">
          <thead>
            <tr>
              <th scope="col" className="sa-year__name">
                {year}
                <span className="sa-visually-hidden">, {rowHeading}</span>
              </th>
              {SHORT.map((m, i) => (
                <th scope="col" key={m}>
                  <abbr title={MONTHS[i]}>{m}</abbr>
                </th>
              ))}
            </tr>
          </thead>
          {shown.map((g, i) => [
            g.label ? (
              <tbody key={`heading-${g.label}`} className="sa-year__heading">
                <tr>
                  <th scope="rowgroup" colSpan={13}>
                    {g.label}
                  </th>
                </tr>
              </tbody>
            ) : null,
            ...g.rows.map((top) => (
              <tbody key={`${i}-${top.key}`} className="sa-year__block">
                {flatten(top).map(({ row, depth, above }) => {
                  const kids = row.rows?.length ?? 0;
                  const isClosed = ready && closed.has(row.key);
                  return (
                    <tr key={row.key} className={depth ? "sa-year__kid" : undefined} hidden={(ready && above.some((k) => closed.has(k))) || undefined}>
                      <th scope="row" className="sa-year__name">
                        <div className="sa-year__cell" style={depth ? indent(depth) : undefined}>
                          {folds && kids ? (
                            <button type="button" className="sa-year__fold" aria-expanded={!isClosed} aria-label={`${capital(rowsName[1])} under ${nameOf(row)}`} onClick={() => toggle(row.key)}>
                              <IconChevronDown size={18} />
                            </button>
                          ) : null}
                          <span>
                            <RowName row={row} />
                            {isClosed && kids ? (
                              <span className="sa-year__code">
                                {countUnder(row)} {countUnder(row) === 1 ? rowsName[0] : rowsName[1]} under it
                              </span>
                            ) : null}
                          </span>
                        </div>
                      </th>
                      {MONTHS.map((_, m) => (
                        <td key={m}>
                          {row.entries
                            .filter((e) => e.month === m + 1)
                            .map((e) => (
                              <Entry key={e.key} entry={e} />
                            ))}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            )),
          ])}
        </table>
      </div>

      <div className="sa-year__list">
        {shown.map((g, i) => (
          <div key={g.label ?? i} className="sa-year__list-group">
            {g.label ? <h2 className="sa-year__list-heading">{g.label}</h2> : null}
            {g.rows.flatMap((top) =>
              flatten(top).map(({ row, depth }) => (
                <div key={row.key} className={depth ? "sa-year__team sa-year__team--kid" : "sa-year__team"} style={depth ? indent(depth) : undefined}>
                  <p className="sa-year__team-name">
                    <RowName row={row} />
                  </p>
                  {row.entries.length === 0 ? (
                    <p className="sa-year__empty">{emptyText}</p>
                  ) : (
                    <ul className="sa-year__days">
                      {[...row.entries]
                        .sort((a, b) => a.month - b.month)
                        .map((e) => (
                          <li key={e.key}>
                            <Entry entry={e} narrow />
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              )),
            )}
          </div>
        ))}
        {hasNotes && noteKey ? <p className="sa-year__key">{noteKey}</p> : null}
      </div>
    </div>
  );
}

const indent = (depth: number) => ({ "--sa-year-depth": depth }) as CSSProperties;
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const nameOf = (row: YearRow) => (typeof row.label === "string" ? row.label : (row.code ?? row.key));
const countUnder = (row: YearRow): number => (row.rows ?? []).reduce((sum, r) => sum + 1 + countUnder(r), 0);

interface FlatRow {
  row: YearRow;
  depth: number;
  /** The keys of the rows it sits under, so closing any of them hides it. */
  above: string[];
}

function flatten(row: YearRow, above: string[] = []): FlatRow[] {
  return [{ row, depth: above.length, above }, ...(row.rows ?? []).flatMap((r) => flatten(r, [...above, row.key]))];
}

const everyRow = (groups: YearGroup[]) => groups.flatMap((g) => g.rows.flatMap((r) => flatten(r).map((f) => f.row)));

function RowName({ row }: { row: YearRow }) {
  return (
    <>
      {row.href ? <a href={safeHref(row.href)}>{row.label}</a> : row.label}
      {row.code ? <span className="sa-year__code">{row.code}</span> : null}
    </>
  );
}

function Entry({ entry, narrow }: { entry: YearEntry; narrow?: boolean }) {
  const className = ["sa-year__day", `sa-year__day--${entry.struck ? "neutral" : (entry.tone ?? "info")}`, entry.struck && "sa-year__day--struck"].filter(Boolean).join(" ");
  // The words people see stay in the name (WCAG 2.5.3); the full date and
  // row go before them for screen readers.
  const hidden = [entry.label, entry.struck?.toLowerCase(), narrow ? entry.note : null].filter(Boolean).join(", ");
  const body = (
    <>
      <span className="sa-visually-hidden">{hidden}: </span>
      <span className="sa-year__text">
        {entry.text}
        {narrow ? ` ${SHORT[entry.month - 1]}` : null}
        {narrow && entry.note ? <span aria-hidden="true"> *</span> : null}
      </span>
      {!narrow && entry.note ? <span className="sa-year__note">{entry.note}</span> : null}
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
