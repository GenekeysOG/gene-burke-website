import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { pathFor } from "@/lib/basePath";
import { fetchSchedule, type ScheduleEvent } from "@/lib/schedule";

export default function Schedule() {
  const [events, setEvents] = useState<ScheduleEvent[]>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchSchedule(controller.signal)
      .then(setEvents)
      .catch(error => {
        if (controller.signal.aborted) return;
        console.error("Could not load the schedule:", error);
        setFailed(true);
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground pt-24 pb-24 px-6 md:px-12">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 md:mb-24 space-y-6"
        >
          <h1 className="font-display text-5xl md:text-7xl text-white uppercase">
            Schedule
          </h1>
          <p className="font-sans text-xl font-light text-muted-foreground">
            Where I will be serving in ministry.
          </p>
        </motion.div>

        {!events?.length && (
          <p
            role="status"
            className="border-t border-white/10 pt-12 font-sans text-lg md:text-xl font-light text-muted-foreground"
          >
            {failed ? (
              <>
                The schedule can’t be loaded right now. Please try again later,
                or{" "}
                <Link
                  href={pathFor("/contact")}
                  className="text-accent hover:text-white transition-colors"
                >
                  get in touch
                </Link>
                .
              </>
            ) : events ? (
              "No upcoming dates at the moment. Please check back soon."
            ) : (
              "Loading upcoming dates…"
            )}
          </p>
        )}

        <div className="space-y-16">
          {events?.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.4) }}
              className="border-t border-white/10 pt-12 space-y-5"
            >
              <div className="space-y-1 font-mono text-sm text-muted-foreground">
                <p>
                  <time dateTime={event.dateTime} className="text-accent">
                    {event.date}
                  </time>
                </p>
                {event.time && <p>{event.time}</p>}
                {event.laterDates.length > 0 && (
                  <p>Next dates: {event.laterDates.join(" · ")}</p>
                )}
              </div>
              <h2 className="font-display text-3xl md:text-4xl text-white uppercase">
                {event.title}
              </h2>
              {event.description && (
                <p className="max-w-3xl whitespace-pre-line break-words font-sans text-lg md:text-xl font-light leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
              )}
              {event.location && <Location location={event.location} />}
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The address with a map link, or the link itself for an online event. */
function Location({ location }: { location: string }) {
  const online = /^https?:\/\//i.test(location);
  const href = online
    ? location
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`;

  return (
    <div className="space-y-3">
      {!online && (
        <p className="font-sans text-base text-foreground/90">{location}</p>
      )}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-white hover:text-accent transition-colors"
      >
        {online ? "Join Online" : "Directions"}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
