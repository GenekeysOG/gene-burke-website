import ICAL from "ical.js";

/** All-day events have `date` (and an end date that is not included). */
export type CalendarTime = {
  date?: string;
  dateTime?: string;
  timeZone?: string;
};

/** One date of an event; the dates of a repeating event share a `series`. */
export type CalendarEvent = {
  series: string;
  title: string;
  description: string;
  location: string;
  start: CalendarTime;
  end: CalendarTime;
};

/** Google's public, read-only feed of the "Ministry Events" calendar. */
const FEED_URL =
  "https://calendar.google.com/calendar/ical/c_889beaa43a33fe9ceb27b0e530ac57967e37b3df28c930beba657b8143f1cf2e%40group.calendar.google.com/public/basic.ics";

const MONTHS_AHEAD = 18;

/** Runs during the build, since Google doesn't let web pages read the feed. */
export async function fetchCalendar(): Promise<CalendarEvent[]> {
  let failure: unknown;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) await new Promise(done => setTimeout(done, 3000));
    try {
      const response = await fetch(FEED_URL, {
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(`Google answered ${response.status}`);
      return parseCalendar(await response.text());
    } catch (error) {
      failure = error;
    }
  }
  throw new Error("Could not read the ministry calendar", { cause: failure });
}

/** Lists every upcoming date, soonest first. */
export function parseCalendar(ics: string, now = new Date()): CalendarEvent[] {
  // Counted from the 1st, so the list doesn't change every time it's built
  const until = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + MONTHS_AHEAD, 1)
  );
  const calendar = new ICAL.Component(ICAL.parse(ics));
  for (const zone of calendar.getAllSubcomponents("vtimezone")) {
    ICAL.TimezoneService.register(zone);
  }

  const all = calendar
    .getAllSubcomponents("vevent")
    .map(component => new ICAL.Event(component));
  const found: { from: Date; event: CalendarEvent }[] = [];

  const add = (event: ICAL.Event, start: ICAL.Time, end: ICAL.Time) => {
    const from = start.toJSDate();
    if (from >= until || end.toJSDate() <= now) return;
    if (!event.summary) return;
    if (event.component.getFirstPropertyValue("status") === "CANCELLED") return;
    found.push({
      from,
      event: {
        series: event.uid,
        title: event.summary,
        description: event.description ?? "",
        location: event.location ?? "",
        start: toCalendarTime(start),
        end: toCalendarTime(end),
      },
    });
  };

  for (const event of all) {
    if (event.isRecurrenceException()) continue;
    if (!event.isRecurring()) {
      add(event, event.startDate, event.endDate);
      continue;
    }
    // Dates that were edited on their own, e.g. moved to another time
    for (const other of all) {
      if (other.isRecurrenceException() && other.uid === event.uid) {
        event.relateException(other);
      }
    }
    const dates = event.iterator();
    let next: ICAL.Time | null;
    while ((next = dates.next()) && next.toJSDate() < until) {
      const { item, startDate, endDate } = event.getOccurrenceDetails(next);
      add(item, startDate, endDate);
    }
  }

  return found
    .sort((a, b) => a.from.getTime() - b.from.getTime())
    .map(({ event }) => event);
}

function toCalendarTime(time: ICAL.Time): CalendarTime {
  if (time.isDate) return { date: time.toString() };
  const zone = time.zone?.tzid;
  return {
    dateTime: time.toJSDate().toISOString(),
    // Google writes one-time events in UTC, which isn't a zone to show people
    ...(zone && zone.includes("/") && { timeZone: zone }),
  };
}
