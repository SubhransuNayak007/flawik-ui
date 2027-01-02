import React, { useRef, useState } from 'react';
import { Calendar as CalendarIcon, DotIcon } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const monthArray = [
  '',
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const DEFAULT_EVENTS = [
  { date: 1, title: 'Morning sill check', time: '08:30 AM' },
  { date: 1, title: 'Folio binding review', time: '02:00 PM' },
  { date: 4, title: 'Miso vet checkup', time: '11:00 AM' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--sunken)]';

/**
 * AnimataCalendarWidget — horizontal scrollable date strip with animated pill selection and event list.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCalendarWidget({
  initialSelectedDate = 1,
  initialShowEvents = true,
  eventsData = DEFAULT_EVENTS,
  month = 10,
  year = 2026,
}) {
  const reduceMotion = useReducedMotion();
  const [selectedDate, setSelectedDate] = useState(initialSelectedDate);
  const [showEvents, setShowEvents] = useState(initialShowEvents);
  const scrollRef = useRef(null);

  const dates = Array.from({ length: 30 }, (_, i) => i + 1);
  const daySymbols = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  const filteredEvents = eventsData.filter((event) => event.date === selectedDate);

  const scrollToDate = (date) => {
    const selectedElement = scrollRef.current?.querySelector(`[data-date="${date}"]`);
    selectedElement?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  };

  return (
    <motion.div
      className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] shadow-md"
      initial={reduceMotion ? false : { scale: 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
    >
      <div className="px-5 pt-4 pb-2">
        <h2 className="mb-3 text-lg font-semibold text-[var(--text-primary)]">
          {`${monthArray[month] ?? 'October'} ${year}`}
        </h2>
        <div
          ref={scrollRef}
          className="flex items-start space-x-1.5 overflow-x-auto py-1 [scrollbar-width:none]"
        >
          {dates.map((date, index) => {
            const isSelected = selectedDate === date;
            const hasEvent = eventsData.some((ev) => ev.date === date);
            return (
              <motion.button
                key={date}
                type="button"
                data-date={date}
                aria-pressed={isSelected}
                className={`flex w-9 shrink-0 cursor-pointer flex-col items-center justify-center gap-y-1 rounded-xl py-1 ${FOCUS}`}
                onClick={() => {
                  setSelectedDate(date);
                  scrollToDate(date);
                  setShowEvents(true);
                }}
                whileHover={reduceMotion ? undefined : { scale: 1.05 }}
                whileTap={reduceMotion ? undefined : { scale: 0.95 }}
              >
                <span className="text-[11px] font-medium text-[var(--text-secondary)]">
                  {daySymbols[(index + 4) % 7]}
                </span>
                {isSelected ? (
                  <motion.span
                    layoutId="animataCalendarHighlight"
                    className="flex size-8 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-xs font-semibold text-white shadow-sm"
                    transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 24 }}
                  >
                    {date}
                  </motion.span>
                ) : (
                  <span className="flex size-8 items-center justify-center text-xs font-medium text-[var(--text-primary)]">
                    {date}
                  </span>
                )}
                <span className="h-4 text-[var(--component-accent)]">
                  {hasEvent ? <DotIcon className="size-4" aria-hidden="true" /> : null}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="w-full rounded-t-2xl border-t border-[var(--border)] bg-[var(--surface)] px-5 py-3">
        <AnimatePresence mode="wait">
          {showEvents && (
            <motion.div
              key={selectedDate}
              className="h-[120px] overflow-y-auto"
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
            >
              {filteredEvents.length > 0 ? (
                filteredEvents.map((event, index) => (
                  <div
                    key={index}
                    className="mb-2 border-b border-[var(--border)] pb-2 last:border-b-0"
                  >
                    <h4 className="text-sm font-semibold text-[var(--text-primary)]">{event.title}</h4>
                    <p className="text-xs text-[var(--text-secondary)]">{event.time}</p>
                  </div>
                ))
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-[var(--text-secondary)]">
                  <CalendarIcon className="mb-1.5 size-6" aria-hidden="true" />
                  <p className="text-xs font-medium">No Events</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
