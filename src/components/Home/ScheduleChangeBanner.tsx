import { Link } from "react-router-dom";
import { ArrowRight, CalendarClock } from "lucide-react";
import { bannerDateLabel, type ScheduleChange } from "@/lib/scheduleChanges";

const MAX_SHOWN = 2;

interface Props {
  changes: ScheduleChange[];
}

/** Announces upcoming days where the regular schedule is different. */
export function ScheduleChangeBanner({ changes }: Props) {
  if (changes.length === 0) return null;

  const shown = changes.slice(0, MAX_SHOWN);
  const extra = changes.length - shown.length;

  return (
    <Link
      to="/schedule#schedule-changes"
      aria-label="Schedule changes coming up. View the details on the schedule page"
      className="group block border border-gold/40 bg-navy-light/90 backdrop-blur-sm hover:border-gold transition-colors"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8 px-5 py-4 lg:px-7">
        <div className="flex items-center gap-3 flex-shrink-0">
          <CalendarClock size={22} className="text-gold" aria-hidden="true" />
          <span className="font-bebas text-2xl tracking-[0.08em] text-gold leading-none">
            Schedule Changes
          </span>
        </div>

        <ul className="flex-1 grid gap-2 lg:gap-x-8 lg:grid-cols-[repeat(auto-fit,minmax(14rem,max-content))] list-none">
          {shown.map((change) => (
            <li key={change.id} className="flex items-baseline gap-3 text-sm 3xl:text-lg">
              <span
                className={`font-medium whitespace-nowrap ${
                  change.kind === "closed" ? "text-martial-red-bright" : "text-gold"
                }`}
              >
                {bannerDateLabel(change)}
              </span>
              <span className="text-white lg:whitespace-nowrap">{change.banner ?? change.title}</span>
            </li>
          ))}
        </ul>

        <span className="flex items-center gap-2 text-sm 3xl:text-lg uppercase tracking-[0.18em] text-gold whitespace-nowrap">
          {extra > 0 ? `+${extra} more · ` : ""}View details
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
