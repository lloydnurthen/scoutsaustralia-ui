import { clockWords, dateWords, momentAt, wallTime } from "./zoneTime";

export interface PlaceTime {
  /** The place people know: "Perth". */
  place: string;
  /** Its time zone: "Australia/Perth". */
  zone: string;
}

export interface EventTimeProps {
  /** The day at the event's place: "2027-03-13". */
  date: string;
  /** 24-hour, at the event's place: "14:30". */
  start: string;
  end?: string;
  /** Where it's held or run from. */
  at: PlaceTime;
  /** Held online, so the reader's own time matters. In person, everyone uses the venue's time. */
  online?: boolean;
  /** Where the reader is, from their profile. For online events only. */
  reader?: PlaceTime;
  /** 14:30 rather than 2:30 pm. */
  hour24?: boolean;
}

/**
 * When something is. In person, it's the time at the venue. Online, it's the
 * time where it's run, then the time where the reader is, with the day when
 * that's different.
 */
export function EventTime({ date, start, end, at, online, reader, hour24 }: EventTimeProps) {
  const moment = momentAt(date, start, at.zone);
  const there = wallTime(moment, at.zone);
  const finish = end ? wallTime(momentAt(date, end, at.zone), at.zone) : undefined;
  const span = clockWords(there, hour24) + (finish !== undefined ? ` to ${clockWords(finish, hour24)}` : "");
  const here = online && reader ? wallTime(moment, reader.zone) : undefined;
  const differs = here !== undefined && here !== there;
  const otherDay = differs && dateWords(here) !== dateWords(there);
  return (
    <div className="sa-when">
      <p className="sa-when__date">{dateWords(there)}</p>
      <p className="sa-when__time">
        {span}
        {online && (differs || !reader) ? ` ${at.place} time` : null}
      </p>
      {!online ? <p className="sa-when__yours">{at.place} time</p> : null}
      {differs ? (
        <p className="sa-when__yours">
          {clockWords(here, hour24)}
          {otherDay ? ` on ${dateWords(here, false)}` : null} where you are, in {reader!.place}
        </p>
      ) : null}
    </div>
  );
}
