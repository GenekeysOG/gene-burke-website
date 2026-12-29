import type { CalendarEvent } from "@shared/calendar";
import { assetUrl } from "@/lib/utils";

const DEFAULT_TIME_ZONE = "America/New_York";

export type ScheduleEvent = {
  id: string;
  title: string;
  description: string;
  location: string;
  /** For the <time> element */
  dateTime: string;
  date: string;
  time: string;
  /** For a repeating event, the next few dates after this one */
  laterDates: string[];
};

/** Reads the dates saved from Gene's Google Calendar (see vite.config.ts). */
export async function fetchSchedule(
  signal?: AbortSignal
): Promise<ScheduleEvent[]> {
  const response = await fetch(assetUrl("/schedule.json"), {
    signal,
    cache: "no-cache",
  });
  if (!response.ok) {
    throw new Error(`The schedule answered ${response.status}`);
  }
  return toSchedule(await response.json());
}

/** Lists each repeating event once, at its next date. */
function toSchedule(events: CalendarEvent[]): ScheduleEvent[] {
  const now = new Date();
  const series = new Map<string, ScheduleEvent>();
  for (const event of events) {
    // The list may have been saved a while ago
    if (new Date(event.end.dateTime ?? `${event.end.date}T00:00:00`) <= now) {
      continue;
    }
    const first = series.get(event.series);
    if (first) {
      if (first.laterDates.length < 3) first.laterDates.push(shortDate(event));
      continue;
    }
    series.set(event.series, {
      id: event.series,
      title: event.title,
      description: plainText(event.description),
      location: event.location,
      dateTime: event.start.dateTime ?? event.start.date ?? "",
      ...formatWhen(event),
      laterDates: [],
    });
  }
  return Array.from(series.values());
}

function formatWhen({ start, end }: CalendarEvent) {
  const allDay = !start.dateTime;
  const timeZone = allDay ? "UTC" : (start.timeZone ?? DEFAULT_TIME_ZONE);
  const from = new Date(start.dateTime ?? `${start.date}T00:00:00Z`);
  const to = new Date(end.dateTime ?? `${end.date}T00:00:00Z`);
  if (allDay) to.setUTCDate(to.getUTCDate() - 1);

  const day = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone,
  });
  const days = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone,
  });
  const clock = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone,
  });

  const oneDay = days.format(from) === days.format(to);
  let time = "";
  if (!allDay) {
    time = oneDay
      ? clock.formatRange(from, to)
      : `Starts at ${clock.format(from)}`;
  }
  return { date: oneDay ? day.format(from) : days.formatRange(from, to), time };
}

function shortDate({ start }: CalendarEvent) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: start.dateTime ? (start.timeZone ?? DEFAULT_TIME_ZONE) : "UTC",
  }).format(new Date(start.dateTime ?? `${start.date}T00:00:00Z`));
}

/** Google Calendar can store descriptions as HTML; keep only the words. */
function plainText(html: string) {
  const withBreaks = html.replace(/<br\s*\/?>|<\/(p|li|div)>/gi, "\n");
  const { body } = new DOMParser().parseFromString(withBreaks, "text/html");
  return (body.textContent ?? "").replace(/\n{3,}/g, "\n\n").trim();
}
