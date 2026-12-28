/**
 * One-off schedule changes (modified days, special events, closures).
 *
 * This is the single source of truth for both the Schedule page and the
 * home-page banner. To add a change, append an entry to `scheduleChanges`.
 * Past entries drop off automatically once their last date has passed.
 */

export type ChangeKind = "modified" | "closed" | "event";

export interface ChangeClass {
  time: string;
  name: string;
  /** "new" = added class, "canceled" = regular class that does not run. */
  status?: "new" | "canceled";
}

export interface ScheduleChange {
  id: string;
  kind: ChangeKind;
  title: string;
  /** ISO dates (YYYY-MM-DD). Consecutive dates are shown as a range. */
  dates: string[];
  /** Overrides the auto-formatted date text, e.g. "All of December". */
  dateLabel?: string;
  /** Overrides the auto-formatted weekday text, e.g. "Tuesdays". */
  weekdayLabel?: string;
  /** A regular weekly class that is paused for the whole span (flagged in the weekly cards). */
  pausesClass?: { day: string; name: string; note: string };
  /** Headline time, if the change has a single one. */
  time?: string;
  location?: string;
  /** Replacement / added classes for that day, in order. */
  classes?: ChangeClass[];
  /** Regular classes that do not run that day. */
  canceled?: ChangeClass[];
  /** One-line "what's different" used by the home-page banner. */
  banner?: string;
}

export const scheduleChanges: ScheduleChange[] = [
  {
    id: "black-belt-review",
    kind: "modified",
    title: "Black Belt Review Class",
    dates: ["2026-12-08"],
    time: "7:30–8:20 PM",
    classes: [{ time: "7:30–8:20 PM", name: "Black Belt Review Class", status: "new" }],
    banner: "Black Belt Review, 7:30–8:20 PM",
  },
  {
    id: "junior-leader-paused",
    kind: "modified",
    title: "No Junior Leader Class",
    // Every Tuesday in December (dates drive sorting and when this expires).
    dates: ["2026-12-01", "2026-12-08", "2026-12-15", "2026-12-22", "2026-12-29"],
    dateLabel: "All of December",
    weekdayLabel: "Tuesdays",
    pausesClass: { day: "Tuesday", name: "Junior Leader", note: "No class in December" },
    canceled: [{ time: "7:30–8:10", name: "Junior Leader" }],
    banner: "No Junior Leader class on Tuesdays (7:30–8:10)",
  },
  {
    id: "black-belt-test",
    kind: "modified",
    title: "Black Belt Test",
    dates: ["2026-12-14"],
    classes: [
      { time: "3:40 PM", name: "Little Tiger" },
      { time: "4:15 PM", name: "All Children" },
      { time: "5:00 PM", name: "All Teenagers" },
      { time: "5:50 PM", name: "Black Belt Review" },
      { time: "6:15 PM", name: "Black Belt Test", status: "new" },
    ],
    canceled: [
      { time: "6:30 PM", name: "Little Tiger & Children" },
      { time: "7:20 PM", name: "Adult Class" },
    ],
    banner: "Black Belt Test, modified times",
  },
  {
    id: "demo-team-performance",
    kind: "event",
    title: "Demo Team Performance",
    dates: ["2026-12-19"],
    location: "Holly Paterson Senior Center",
  },
  {
    id: "promotion-test",
    kind: "event",
    title: "Promotion Test",
    dates: ["2026-12-21"],
  },
  {
    id: "holiday-party",
    kind: "event",
    title: "Holiday Party",
    dates: ["2026-12-22"],
  },
  {
    id: "christmas-break",
    kind: "closed",
    title: "Christmas Break",
    dates: ["2026-12-24", "2026-12-25", "2026-12-26"],
    banner: "No classes",
  },
  {
    id: "weather-issues",
    kind: "closed",
    title: "School",
    dates: ["2026-12-28"],
    banner: "No classes due to the severe weather conditions",
  },
  {
    id: "new-year-break",
    kind: "closed",
    title: "New Year's Break",
    dates: ["2026-12-31", "2027-01-01"],
    banner: "No classes",
  },
];

/**
 * How many days before a change the home-page banner starts showing it.
 * 0 = only on the day itself. Currently the day before too, so families get a heads-up.
 */
export const BANNER_DAYS_BEFORE = 1;

// ── Date helpers (local time, so a date never shifts across time zones) ──────

function parseISO(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function toISO(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${m}-${d}`;
}

const dayMs = 24 * 60 * 60 * 1000;

function shortDate(iso: string): string {
  return parseISO(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

/** "Dec 8", "Dec 24–26", "Dec 31 – Jan 1", or "Dec 3 & Dec 7" for gaps. */
export function formatChangeDates(dates: string[]): string {
  const sorted = [...dates].sort();
  const runs: string[][] = [];
  for (const iso of sorted) {
    const run = runs[runs.length - 1];
    const prev = run?.[run.length - 1];
    if (prev && Math.round((parseISO(iso).getTime() - parseISO(prev).getTime()) / dayMs) === 1) {
      run.push(iso);
    } else {
      runs.push([iso]);
    }
  }
  return runs
    .map((run) => {
      const first = parseISO(run[0]);
      const last = parseISO(run[run.length - 1]);
      if (run.length === 1) return shortDate(run[0]);
      if (first.getMonth() === last.getMonth()) return `${shortDate(run[0])}–${last.getDate()}`;
      return `${shortDate(run[0])} – ${shortDate(run[run.length - 1])}`;
    })
    .join(" & ");
}

export function changeDateLabel(change: ScheduleChange): string {
  return change.dateLabel ?? formatChangeDates(change.dates);
}

export function changeWeekdayLabel(change: ScheduleChange): string {
  return change.weekdayLabel ?? formatWeekdays(change.dates);
}

/** Date text for the banner: "Today" / "Tomorrow" when it applies, otherwise the usual label. */
export function bannerDateLabel(change: ScheduleChange, today: Date = new Date()): string {
  const todayISO = toISO(today);
  const tomorrowISO = toISO(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1));
  if (change.dates.includes(todayISO)) return "Today";
  if (change.dates.includes(tomorrowISO)) return "Tomorrow";
  return changeDateLabel(change);
}

/** "Tuesday" for one date, "Thu–Sat" for several. */
export function formatWeekdays(dates: string[]): string {
  const sorted = [...dates].sort();
  const long = (iso: string) => parseISO(iso).toLocaleDateString("en-US", { weekday: "long" });
  if (sorted.length === 1) return long(sorted[0]);
  const short = (iso: string) => parseISO(iso).toLocaleDateString("en-US", { weekday: "short" });
  return `${short(sorted[0])}–${short(sorted[sorted.length - 1])}`;
}

function lastDate(change: ScheduleChange): string {
  const sorted = [...change.dates].sort();
  return sorted[sorted.length - 1];
}

function firstDate(change: ScheduleChange): string {
  return [...change.dates].sort()[0];
}

/** Changes that have not fully passed yet, soonest first. */
export function getUpcomingChanges(today: Date = new Date()): ScheduleChange[] {
  const todayISO = toISO(today);
  return scheduleChanges
    .filter((c) => lastDate(c) >= todayISO)
    .sort((a, b) => firstDate(a).localeCompare(firstDate(b)));
}

/** Changes the home-page banner should announce right now (schedule is different today). */
export function getBannerChanges(today: Date = new Date()): ScheduleChange[] {
  const todayISO = toISO(today);
  const horizonISO = toISO(
    new Date(today.getFullYear(), today.getMonth(), today.getDate() + BANNER_DAYS_BEFORE),
  );
  // Events and month-long notices (e.g. a paused class) live on the schedule page, not here.
  return getUpcomingChanges(today).filter(
    (c) =>
      c.kind !== "event" && !c.pausesClass && c.dates.some((d) => d >= todayISO && d <= horizonISO),
  );
}
