/** Working-day arithmetic for the overlap planner. All hours are decimal, 0–24. */
export const INDIA_OFFSET = 5.5;
export const DAY_LENGTH = 9;
export const CLIENT_START = 9;

const wrap = (hour: number) => ((hour % 24) + 24) % 24;

export interface Span {
  start: number;
  length: number;
}

/** Shared time between two spans on a 24-hour clock, or null when there is none. */
export function sharedSpan(a: Span, b: Span): Span | null {
  let best: Span | null = null;
  for (const shift of [-24, 0, 24]) {
    const start = Math.max(a.start, b.start + shift);
    const end = Math.min(a.start + a.length, b.start + shift + b.length);
    if (end > start && (!best || end - start > best.length))
      best = { start: wrap(start), length: end - start };
  }
  return best;
}

/** The client's local working day expressed in India time. */
export function clientDayInIndia(offset: number): Span {
  return {
    start: wrap(CLIENT_START - offset + INDIA_OFFSET),
    length: DAY_LENGTH,
  };
}
export function toLocal(indiaHour: number, offset: number) {
  return wrap(indiaHour - INDIA_OFFSET + offset);
}

export function formatHour(hour: number) {
  const minutes = Math.round(wrap(hour) * 60) % 1440;
  return `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
}
export function formatDuration(hours: number) {
  const minutes = Math.round(hours * 60);
  const h = Math.floor(minutes / 60),
    m = minutes % 60;
  return [h ? `${h} h` : "", m ? `${m} min` : ""].filter(Boolean).join(" ");
}

/** Current UTC offset for a time zone, daylight saving included. */
export function zoneOffset(timeZone: string, date: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
    })
      .formatToParts(date)
      .map((part) => [part.type, Number(part.value)]),
  );
  const local = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
  );
  return Math.round((local - date.getTime()) / 900_000) / 4;
}
