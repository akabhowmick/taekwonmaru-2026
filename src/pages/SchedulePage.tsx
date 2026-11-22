import { Calendar, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import { ageGroups, events, weeklySchedule } from "@/lib/schedulePageInfo";
import fall2026Img from "@/assets/Schedule/fall-2026.png";
import { ScheduleChangeList } from "@/components/Schedule/ScheduleChangeList";
import { changeDateLabel, getUpcomingChanges } from "@/lib/scheduleChanges";

export function SchedulePage() {
  const observerRef = useRef<IntersectionObserver | null>(null);
  const upcomingChanges = getUpcomingChanges();
  const pausedClasses = upcomingChanges.filter((c) => c.pausesClass);
  const pauseNote = (day: string, name: string) =>
    pausedClasses.find((c) => c.pausesClass?.day === day && c.pausesClass.name === name);
  const eventCards = [
    ...(upcomingChanges.length > 0
      ? [
          {
            title: "Upcoming Dates",
            details: upcomingChanges.map((c) => `${changeDateLabel(c)}: ${c.title}`),
          },
        ]
      : []),
    ...events,
  ];

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-9");
          }
        });
      },
      { threshold: 0.1 },
    );

    document.querySelectorAll(".reveal").forEach((el) => {
      observerRef.current?.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-36 pb-24 lg:pt-48 lg:pb-32 px-6 lg:px-16 3xl:px-32 bg-gradient-to-br from-navy via-navy-mid to-navy-light overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(201,168,76,0.08)_0%,transparent_50%)]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3.5 mb-6">
            <span className="w-10 h-[1.5px] bg-gold" />
            <span className="text-base 3xl:text-xl uppercase tracking-[0.35em] text-gold">
              Plan Ahead
            </span>
            <span className="w-10 h-[1.5px] bg-gold" />
          </div>
          <h1 className="font-bebas text-[clamp(3.5rem,8vw,6.875rem)] lg:text-[clamp(2.835rem,6.0vw,4.64rem)] 3xl:text-[clamp(3.5rem,8vw,6.875rem)] leading-[0.9] text-white mb-6">
            Class <span className="text-gold">Schedule</span>
          </h1>
          <p className="text-lg leading-relaxed text-white max-w-2xl mx-auto mb-10">
            Our new schedule takes effect September 1, 2026. Classes run Monday through Saturday
            with programs for all ages and skill levels — from Little Tigers to adults.
          </p>
          <div className="flex items-center justify-center gap-2 text-base 3xl:text-xl text-white">
            <MapPin size={16} className="text-gold" />
            <span>611 Hicksville Rd. Bethpage, NY 11714</span>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 lg:py-32 px-6 lg:px-16 3xl:px-32 bg-navy">
        <div className="container-wide">
          <div className="mb-12 reveal opacity-0 translate-y-9 transition-all duration-700">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="w-8 h-px bg-gold" />
              <span className="text-base 3xl:text-xl uppercase tracking-[0.35em] text-gold">
                What's New
              </span>
            </div>
            <h2 className="font-bebas text-[clamp(2.75rem,5vw,4rem)] lg:text-[clamp(2.228rem,3.75vw,2.7rem)] 3xl:text-[clamp(2.75rem,5vw,4rem)] leading-[0.95] text-white">
              Upcoming <span className="text-gold">Events</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {eventCards.map((event, i) => (
              <article
                key={event.title}
                className="reveal opacity-0 translate-y-9 transition-all duration-700 bg-navy-light border border-border p-8 hover:border-gold/40 hover:-translate-y-1"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="flex items-start gap-6 mb-6">
                  <div className="font-bebas text-4xl text-gold leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <h3 className="font-bebas text-2xl text-white mb-1">{event.title}</h3>
                  </div>
                </div>
                <div className="space-y-2">
                  {event.details.map((detail, idx) => (
                    <p
                      key={idx}
                      className="text-base 3xl:text-xl text-white leading-relaxed flex items-start gap-2"
                    >
                      <span className="text-gold mt-1">·</span>
                      <span>{detail}</span>
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Changes */}
      {upcomingChanges.length > 0 && (
        <section
          id="schedule-changes"
          className="scroll-mt-24 py-24 lg:py-32 px-6 lg:px-16 3xl:px-32 bg-navy-mid border-t border-border"
        >
          <div className="container-wide">
            <div className="mb-12 reveal opacity-0 translate-y-9 transition-all duration-700">
              <div className="flex items-center gap-3.5 mb-5">
                <span className="w-8 h-px bg-gold" />
                <span className="text-base 3xl:text-xl uppercase tracking-[0.35em] text-gold">
                  Heads Up
                </span>
              </div>
              <h2 className="font-bebas text-[clamp(2.75rem,5vw,4rem)] lg:text-[clamp(2.228rem,3.75vw,2.7rem)] 3xl:text-[clamp(2.75rem,5vw,4rem)] leading-[0.95] text-white">
                Schedule <span className="text-gold">Changes</span>
              </h2>
              <p className="text-base 3xl:text-xl text-white leading-relaxed max-w-3xl mt-5">
                On these dates the regular weekly schedule below does not apply. Tap a date to see
                what's different.
              </p>
            </div>
            <div className="max-w-4xl reveal opacity-0 translate-y-9 transition-all duration-700">
              <ScheduleChangeList changes={upcomingChanges} />
            </div>
          </div>
        </section>
      )}

      {/* Weekly Schedule */}
      <section
        className={`py-24 lg:py-32 px-6 lg:px-16 3xl:px-32 border-t border-border ${
          upcomingChanges.length > 0 ? "bg-navy" : "bg-navy-mid"
        }`}
      >
        <div className="container-wide">
          <div className="mb-12 reveal opacity-0 translate-y-9 transition-all duration-700">
            <div className="flex items-center gap-3.5 mb-5">
              <span className="w-8 h-px bg-gold" />
              <span className="text-base 3xl:text-xl uppercase tracking-[0.35em] text-gold">
                Full Schedule
              </span>
            </div>
            <h2 className="font-bebas text-[clamp(2.75rem,5vw,4rem)] lg:text-[clamp(2.228rem,3.75vw,2.7rem)] 3xl:text-[clamp(2.75rem,5vw,4rem)] leading-[0.95] text-white">
              Weekly <span className="text-gold">Classes</span>
            </h2>
            <p className="text-base 3xl:text-xl text-white leading-relaxed max-w-3xl mt-5">
              Effective September 1, 2026. Sparring meets once a week for each group — ask Master
              Choi which sparring class is right for your student.
            </p>
          </div>

          <div className="mb-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal opacity-0 translate-y-9 transition-all duration-700">
            {ageGroups.map((group) => (
              <div key={group.name} className="bg-navy-light border border-border p-5">
                <h3 className="font-bebas text-xl text-gold mb-1">{group.name}</h3>
                <p className="text-base 3xl:text-xl text-white">{group.ages}</p>
              </div>
            ))}
          </div>

          <div className="mb-10 reveal opacity-0 translate-y-9 transition-all duration-700">
            <img
              src={fall2026Img}
              alt="Maru Taekwondo weekly class schedule effective September 1, 2026"
              className="w-full border border-border"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {weeklySchedule.map((day, i) => (
              <article
                key={day.day}
                className="reveal opacity-0 translate-y-9 transition-all duration-700 bg-navy-light border border-border overflow-hidden"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="bg-gold/10 border-b border-gold/20 p-5">
                  <h3 className="font-bebas text-2xl text-gold flex items-center gap-2">
                    <Calendar size={20} aria-hidden="true" />
                    {day.day}
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  {day.classes.map((cls, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0"
                    >
                      <Clock
                        size={14}
                        className="text-gold flex-shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-base 3xl:text-xl font-medium text-white mb-0.5">
                          {cls.time}
                        </p>
                        <p className="text-base 3xl:text-xl text-white">
                          {cls.name}
                        </p>
                        {pauseNote(day.day, cls.name) && (
                          <p className="text-sm 3xl:text-lg text-martial-red-bright mt-0.5">
                            {pauseNote(day.day, cls.name)?.pausesClass?.note}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 px-6 lg:px-16 3xl:px-32 bg-navy border-t border-border">
        <div className="max-w-3xl mx-auto text-center reveal opacity-0 translate-y-9 transition-all duration-700">
          <h2 className="font-bebas text-[clamp(3rem,6vw,4.5rem)] lg:text-[clamp(2.43rem,4.5vw,3.038rem)] 3xl:text-[clamp(3rem,6vw,4.5rem)] leading-[0.95] text-white mb-6">
            Ready to <span className="text-gold">Join?</span>
          </h2>
          <p className="text-lg text-white mb-10">
            Book your $69 Trial Program and experience TaekwonMaru firsthand.
          </p>
          <Link to="/contact" aria-label="Go to the contact page to book your trial class">
            <Button variant="primary" size="lg">
              Book Your Trial Class →
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
