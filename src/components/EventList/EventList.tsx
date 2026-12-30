import type { ReactNode } from "react";
import { IconChevronRight, IconPin } from "../../icons/icons";
import { safeHref } from "../../hooks/safeUrl";
import { Tag } from "../Tag/Tag";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export interface EventItem {
  key: string;
  /** In sentence case: "Autumn camp". */
  name: string;
  /** The event's own page. */
  href?: string;
  /** The first day where the event is held, as year-month-day: "2027-02-06". */
  start: string;
  /** The last day, when it runs for more than one: "2027-02-07". */
  end?: string;
  /** Where it is: "Gumtree Reserve". */
  place?: string;
  /** It's held online. Shown when there's no place. */
  online?: boolean;
  /** Crossed out, with a Cancelled label. It stays in the list, so nobody turns up. */
  cancelled?: boolean;
}

export interface EventListProps {
  /** In any order. They're sorted by date. */
  events: EventItem[];
  /** month (the default) puts each month under its own heading. none is one short list, such as Coming up. */
  groupBy?: "month" | "none";
  /** What one and several are called in the month headings. Defaults to "event" and "events". */
  noun?: [one: string, many: string];
  /** Which heading level the months use. Defaults to 2. */
  level?: 2 | 3 | 4;
  /** An EmptyState, shown in place of the list when there are no events. */
  empty?: ReactNode;
  /** Names the list when there are no month headings: "Coming up". */
  label?: string;
}

interface Day {
  year: number;
  month: number;
  day: number;
  weekday: string;
}

/** Reads "2027-02-06" as that day everywhere, whatever the reader's time zone. */
function readDay(iso: string): Day {
  const [year = 0, month = 1, day = 1] = iso.slice(0, 10).split("-").map(Number);
  return { year, month, day, weekday: DAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]! };
}

const short = (d: Day) => MONTHS[d.month - 1]!.slice(0, 3);

/**
 * Anything with a date: camps, training, meetings. Rows are in date order
 * under their month, and each one opens its event. For people and records,
 * use ResultList. To compare groups across a year, use YearGrid.
 *
 * Give the ids from `monthId` to SectionLinks for a row of months above it.
 * Plain links and headings, so it works with no page scripts.
 */
export function EventList({ events, groupBy = "month", noun = ["event", "events"], level = 2, label, empty }: EventListProps) {
  const sorted = [...events].sort((a, b) => a.start.localeCompare(b.start) || (a.end ?? a.start).localeCompare(b.end ?? b.start));
  if (empty && !sorted.length) return <div className="sa-events__none">{empty}</div>;
  if (groupBy === "none") {
    return (
      <div className="sa-events">
        <Rows items={sorted} label={label} />
      </div>
    );
  }
  const months = new Map<string, EventItem[]>();
  for (const event of sorted) {
    const key = event.start.slice(0, 7);
    months.set(key, [...(months.get(key) ?? []), event]);
  }
  const H = `h${level}` as const;
  return (
    <div className="sa-events">
      {[...months].map(([key, items]) => {
        const { year, month } = readDay(`${key}-01`);
        return (
          <section key={key} className="sa-events__month" id={monthId(key)} aria-labelledby={`${monthId(key)}-title`}>
            <H className="sa-events__heading" id={`${monthId(key)}-title`}>
              {MONTHS[month - 1]}{" "}
              <span>
                {year}, {items.length} {items.length === 1 ? noun[0] : noun[1]}
              </span>
            </H>
            <Rows items={items} />
          </section>
        );
      })}
    </div>
  );
}

/** The id of a month in the list, from "2027-02" or any day in it, for SectionLinks. */
export const monthId = (date: string) => `month-${date.slice(0, 7)}`;

function Rows({ items, label }: { items: EventItem[]; label?: string }) {
  return (
    <ul className="sa-events__list" aria-label={label}>
      {items.map((item) => (
        <li key={item.key}>
          <Row item={item} />
        </li>
      ))}
    </ul>
  );
}

function Row({ item }: { item: EventItem }) {
  const className = item.cancelled ? "sa-event sa-event--cancelled" : "sa-event";
  const body: ReactNode = (
    <>
      <EventDate start={item.start} end={item.end} />
      <span className="sa-event__name">{item.name}</span>
      <span className="sa-event__where">
        {item.cancelled ? (
          <Tag tone="danger">Cancelled</Tag>
        ) : item.place ? (
          <>
            <IconPin className="sa-event__pin" size={18} />
            {item.place}
          </>
        ) : item.online ? (
          "Online"
        ) : null}
      </span>
      {item.href ? <IconChevronRight className="sa-event__arrow" size={20} /> : null}
    </>
  );
  return item.href ? (
    <a className={className} href={safeHref(item.href)}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}

const Dash = () => (
  <>
    <span aria-hidden="true">–</span>
    <span className="sa-visually-hidden"> to </span>
  </>
);

function EventDate({ start, end }: { start: string; end?: string }) {
  const a = readDay(start);
  const b = end && end !== start ? readDay(end) : undefined;
  return (
    <span className="sa-event__date">
      <span className="sa-event__weekday">{a.weekday} </span>
      {b && (a.month !== b.month || a.year !== b.year) ? (
        <>
          <span className="sa-event__day">
            {a.day} <span className="sa-event__mon">{short(a)}</span>
            <Dash />
          </span>
          <span className="sa-event__day">
            {b.day} <span className="sa-event__mon">{short(b)}</span>{" "}
          </span>
        </>
      ) : (
        <span className="sa-event__day">
          {a.day}
          {b ? <Dash /> : null}
          {b?.day} <span className="sa-event__mon">{short(a)}</span>{" "}
        </span>
      )}
    </span>
  );
}
