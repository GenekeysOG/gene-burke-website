import { describe, expect, it } from "vitest";
import { parseCalendar } from "@shared/calendar";

const zone = `BEGIN:VTIMEZONE
TZID:America/New_York
BEGIN:DAYLIGHT
TZOFFSETFROM:-0500
TZOFFSETTO:-0400
TZNAME:EDT
DTSTART:19700308T020000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU
END:DAYLIGHT
BEGIN:STANDARD
TZOFFSETFROM:-0400
TZOFFSETTO:-0500
TZNAME:EST
DTSTART:19701101T020000
RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU
END:STANDARD
END:VTIMEZONE`;

const read = (...events: string[]) =>
  parseCalendar(
    [
      "BEGIN:VCALENDAR",
      zone,
      ...events.map(event => `BEGIN:VEVENT\n${event}\nEND:VEVENT`),
      "END:VCALENDAR",
    ]
      .join("\n")
      .replace(/\n/g, "\r\n"),
    new Date("2027-01-05T12:00:00Z")
  );

const monthly = `UID:monthly
SUMMARY:Worship
DTSTART;TZID=America/New_York:20261213T110000
DTEND;TZID=America/New_York:20261213T123000
RRULE:FREQ=MONTHLY;BYDAY=2SU`;

describe("parseCalendar", () => {
  it("lists upcoming dates of a repeating event, across the clock change", () => {
    const starts = read(monthly).map(event => event.start.dateTime);
    expect(starts.slice(0, 4)).toEqual([
      "2027-01-10T16:00:00.000Z",
      "2027-02-14T16:00:00.000Z",
      "2027-03-14T15:00:00.000Z",
      "2027-04-11T15:00:00.000Z",
    ]);
    expect(starts).toHaveLength(18);
  });

  it("follows changes to single dates of a repeating event", () => {
    const events = read(
      `${monthly}\nEXDATE;TZID=America/New_York:20270110T110000`,
      `UID:monthly
SUMMARY:Worship (moved)
RECURRENCE-ID;TZID=America/New_York:20270214T110000
DTSTART;TZID=America/New_York:20270215T180000
DTEND;TZID=America/New_York:20270215T190000`
    );
    expect(events[0]).toMatchObject({
      series: "monthly",
      title: "Worship (moved)",
      start: { dateTime: "2027-02-15T23:00:00.000Z" },
    });
    expect(events[1].start.dateTime).toBe("2027-03-14T15:00:00.000Z");
  });

  it("keeps an all-day event until it ends, and drops past ones", () => {
    const events = read(
      "UID:now\nSUMMARY:Conference\nDTSTART;VALUE=DATE:20270102\nDTEND;VALUE=DATE:20270106",
      "UID:past\nSUMMARY:Over\nDTSTART;VALUE=DATE:20270101\nDTEND;VALUE=DATE:20270102"
    );
    expect(events).toHaveLength(1);
    expect(events[0].start).toEqual({ date: "2027-01-02" });
  });
});
