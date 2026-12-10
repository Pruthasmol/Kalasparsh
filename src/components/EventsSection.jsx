"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  ArrowUpRight,
  Eye,
  X,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { eventCategories, eventsData } from "@/data/eventsData";
import { SectionHeader } from "./MotionPrimitives";

export default function EventsSection({ onSelectEventForRegistration }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const filteredEvents = useMemo(() => {
    if (activeCategory === "All") return eventsData;
    return eventsData.filter((ev) => ev.category === activeCategory);
  }, [activeCategory]);

  const handleRegisterClick = (event) => {
    setSelectedEvent(null);
    onSelectEventForRegistration?.(event.id);
    const target = document.getElementById("register");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-warmwhite via-lavender/[0.08] to-warmwhite"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <SectionHeader
            eyebrow="Chapter 02 · Gatherings & Showcases"
            title="Where Creativity Comes Alive."
            handNote="Workshops, competitions & curated exhibitions"
            subtitle="Explore upcoming studio experiences and archived campus moments. Sample event cards below are marked for easy editing before final schedules go live."
          />

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter events by category"
            className="flex flex-wrap gap-2"
          >
            {eventCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-brand-gradient text-warmwhite shadow-watercolor"
                      : "bg-white text-ink/75 border border-ink/10 hover:border-watercolor/40 hover:text-royal"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-ink/20 bg-white/70 p-12 text-center">
            <p className="font-display text-2xl text-ink">
              No events listed in “{activeCategory}” yet.
            </p>
            <p className="mt-2 text-sm text-ink/65">
              Add events for this category in{" "}
              <code className="text-royal">src/data/eventsData.js</code>.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((event) => {
                const isUpcoming = event.status === "Upcoming";
                return (
                  <motion.article
                    key={event.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35 }}
                    className="group flex flex-col rounded-[2rem] bg-white border border-ink/10 overflow-hidden shadow-sm hover:shadow-editorial transition-all duration-300"
                  >
                    {/* Event Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-warmwhite">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-warmwhite/95 backdrop-blur-sm px-3.5 py-1 text-xs font-semibold text-royal shadow-sm">
                          {event.category}
                        </span>
                        <span
                          className={`rounded-full px-3.5 py-1 text-xs font-semibold shadow-sm ${
                            isUpcoming
                              ? "bg-brand-gradient text-warmwhite"
                              : "bg-ink/80 text-warmwhite"
                          }`}
                        >
                          {event.status}
                        </span>
                      </div>
                      {event.isPlaceholder && (
                        <span className="absolute bottom-3 right-3 rounded-full bg-ink/75 backdrop-blur-sm px-3 py-1 text-[11px] font-medium text-warmwhite">
                          Editable Sample
                        </span>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink/65 mb-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-watercolor" aria-hidden="true" />
                          {event.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-pink" aria-hidden="true" />
                          {event.venue}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink leading-snug group-hover:text-royal transition-colors">
                        {event.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-ink/75 leading-relaxed flex-1">
                        {event.shortDescription}
                      </p>

                      {/* Actions */}
                      <div className="mt-6 pt-5 border-t border-ink/8 flex flex-wrap items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedEvent(event)}
                          className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-xs sm:text-sm font-semibold text-ink hover:border-royal/40 hover:text-royal transition"
                        >
                          <Eye className="h-4 w-4" aria-hidden="true" />
                          <span>View Details</span>
                        </button>

                        {isUpcoming ? (
                          <button
                            type="button"
                            onClick={() => handleRegisterClick(event)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-5 py-2 text-xs sm:text-sm font-semibold text-warmwhite shadow-watercolor hover:opacity-95 active:scale-[0.98] transition"
                          >
                            <span>Register Now</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </button>
                        ) : (
                          <span className="text-xs font-medium text-ink/50 italic">
                            Archived Campus Event
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Event Details Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 backdrop-blur-sm p-4"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-warmwhite border border-ink/10 shadow-editorial"
            >
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close event details"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-warmwhite/90 text-ink shadow-sm hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/9] w-full overflow-hidden bg-white">
                <img
                  src={selectedEvent.image}
                  alt={selectedEvent.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-watercolor/12 px-3 py-1 text-xs font-semibold text-royal">
                    {selectedEvent.category}
                  </span>
                  <span className="rounded-full bg-purple/12 px-3 py-1 text-xs font-semibold text-purple">
                    {selectedEvent.status}
                  </span>
                  <span className="rounded-full bg-pink/12 px-3 py-1 text-xs font-semibold text-ink/80">
                    {selectedEvent.feeLabel}
                  </span>
                </div>

                <h3
                  id="event-modal-title"
                  className="font-display text-3xl sm:text-4xl font-semibold text-ink"
                >
                  {selectedEvent.title}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-2xl bg-white p-4 border border-ink/8 text-xs text-ink/75">
                  <div className="flex items-start gap-2">
                    <Calendar className="h-4 w-4 text-watercolor shrink-0 mt-0.5" />
                    <span>{selectedEvent.date}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Clock className="h-4 w-4 text-purple shrink-0 mt-0.5" />
                    <span>{selectedEvent.time}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 text-pink shrink-0 mt-0.5" />
                    <span>{selectedEvent.venue}</span>
                  </div>
                </div>

                <p className="text-base text-ink/80 leading-relaxed">
                  {selectedEvent.fullDetails}
                </p>

                {selectedEvent.highlights?.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-royal mb-2.5">
                      Session Highlights
                    </h4>
                    <ul className="space-y-2">
                      {selectedEvent.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm text-ink/80"
                        >
                          <CheckCircle2 className="h-4 w-4 text-watercolor shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-ink/10 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(null)}
                    className="rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-ink hover:bg-white"
                  >
                    Close
                  </button>
                  {selectedEvent.status === "Upcoming" && (
                    <button
                      type="button"
                      onClick={() => handleRegisterClick(selectedEvent)}
                      className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-2.5 text-sm font-semibold text-warmwhite shadow-watercolor hover:opacity-95"
                    >
                      <Sparkles className="h-4 w-4" />
                      <span>Register for This Event</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
