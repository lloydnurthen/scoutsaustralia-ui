/** What the clock says in a time zone at a moment, as if it were UTC, in milliseconds. */
export function wallTime(moment: number, zone: string): number {
  const p: Record<string, number> = {};
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(moment);
  for (const part of parts) p[part.type] = Number(part.value);
  return Date.UTC(p.year!, p.month! - 1, p.day!, p.hour!, p.minute!);
}

/** The moment a clock in a time zone says this: momentAt("2027-03-13", "14:30", "Australia/Sydney"). */
export function momentAt(date: string, time: string, zone: string): number {
  const local = Date.parse(`${date}T${time}:00Z`);
  const guess = local - (wallTime(local, zone) - local);
  return local - (wallTime(guess, zone) - guess);
}

/** The zone's short name on that day: "AEDT". */
export function zoneName(moment: number, zone: string): string {
  return new Intl.DateTimeFormat("en-AU", { timeZone: zone, timeZoneName: "short" }).formatToParts(moment).find((p) => p.type === "timeZoneName")?.value ?? "";
}

const two = (n: number) => String(n).padStart(2, "0");

/** "2:30 pm", or "14:30" for 24-hour. Takes what wallTime gives. */
export function clockWords(wall: number, hour24 = false): string {
  const d = new Date(wall);
  const h = d.getUTCHours();
  const m = two(d.getUTCMinutes());
  return hour24 ? `${two(h)}:${m}` : `${h % 12 || 12}:${m} ${h < 12 ? "am" : "pm"}`;
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "Saturday 13 March 2027". Takes what wallTime gives. */
export function dateWords(wall: number, withYear = true): string {
  const d = new Date(wall);
  return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}${withYear ? ` ${d.getUTCFullYear()}` : ""}`;
}
