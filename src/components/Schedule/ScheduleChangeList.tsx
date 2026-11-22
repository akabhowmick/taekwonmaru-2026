import { ChevronDown } from "lucide-react";
import {
  changeDateLabel,
  changeWeekdayLabel,
  type ChangeKind,
  type ScheduleChange,
} from "@/lib/scheduleChanges";

const kindStyles: Record<ChangeKind, { label: string; badge: string; date: string }> = {
  modified: {
    label: "Modified schedule",
    badge: "border-gold/50 text-gold",
    date: "text-gold",
  },
  closed: {
    label: "Closed",
    badge: "border-martial-red-bright/60 text-martial-red-bright",
    date: "text-martial-red-bright",
  },
  event: {
    label: "Event",
    badge: "border-white/30 text-white",
    date: "text-gold",
  },
};

function hasDetails(change: ScheduleChange) {
  return Boolean(change.classes?.length || change.canceled?.length || change.location);
}

function RowHeader({ change }: { change: ScheduleChange }) {
  const style = kindStyles[change.kind];
  const subtitle =
    change.kind === "closed"
      ? "No classes"
      : (change.time ?? change.location ?? (change.kind === "modified" ? change.banner : null) ?? null);

  return (
    <>
      <div className="w-28 sm:w-36 flex-shrink-0">
        <p className={`font-bebas text-3xl leading-none ${style.date}`}>
          {changeDateLabel(change)}
        </p>
        <p className="text-sm 3xl:text-lg text-muted mt-1">{changeWeekdayLabel(change)}</p>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="font-bebas text-2xl text-white leading-none">{change.title}</h3>
          <span
            className={`border px-2 py-0.5 text-xs uppercase tracking-[0.15em] ${style.badge}`}
          >
            {style.label}
          </span>
        </div>
        {subtitle && <p className="text-base 3xl:text-xl text-white mt-1.5">{subtitle}</p>}
      </div>
    </>
  );
}

function ChangeDetails({ change }: { change: ScheduleChange }) {
  return (
    <div className="px-5 sm:px-6 pb-6 pt-1 sm:pl-[12rem] space-y-5">
      {change.classes && change.classes.length > 0 && (
        <div>
          <p className="text-sm 3xl:text-lg uppercase tracking-[0.2em] text-gold mb-3">
            {change.canceled?.length ? "Modified schedule" : "Added class"}
          </p>
          <ul className="space-y-2 list-none">
            {change.classes.map((cls) => (
              <li
                key={`${cls.time}-${cls.name}`}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 text-base 3xl:text-xl text-white"
              >
                <span className="font-medium w-36 flex-shrink-0">{cls.time}</span>
                <span>{cls.name}</span>
                {cls.status === "new" && change.canceled?.length ? (
                  <span className="text-xs uppercase tracking-[0.15em] text-gold border border-gold/50 px-1.5 py-0.5">
                    Special
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      )}

      {change.canceled && change.canceled.length > 0 && (
        <div>
          <p className="text-sm 3xl:text-lg uppercase tracking-[0.2em] text-martial-red-bright mb-3">
            Canceled classes
          </p>
          <ul className="space-y-2 list-none">
            {change.canceled.map((cls) => (
              <li
                key={`${cls.time}-${cls.name}`}
                className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 text-base 3xl:text-xl text-white/70 line-through decoration-martial-red-bright/70"
              >
                <span className="font-medium w-36 flex-shrink-0">{cls.time}</span>
                <span>{cls.name}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {change.location && (
        <p className="text-base 3xl:text-xl text-white">
          <span className="text-gold uppercase tracking-[0.2em] text-sm 3xl:text-lg mr-3">
            Location
          </span>
          {change.location}
        </p>
      )}
    </div>
  );
}

/** Date-by-date list of schedule changes; rows with details expand in place. */
export function ScheduleChangeList({ changes }: { changes: ScheduleChange[] }) {
  return (
    <div className="space-y-3">
      {changes.map((change) =>
        hasDetails(change) ? (
          <details
            key={change.id}
            className="group bg-navy-light border border-border open:border-gold/40 transition-colors"
          >
            <summary className="flex items-center gap-4 sm:gap-6 p-5 sm:p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
              <RowHeader change={change} />
              <ChevronDown
                size={22}
                className="text-gold flex-shrink-0 transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
              <span className="sr-only">Show details</span>
            </summary>
            <ChangeDetails change={change} />
          </details>
        ) : (
          <div
            key={change.id}
            className="flex items-center gap-4 sm:gap-6 p-5 sm:p-6 bg-navy-light border border-border"
          >
            <RowHeader change={change} />
          </div>
        ),
      )}
    </div>
  );
}
