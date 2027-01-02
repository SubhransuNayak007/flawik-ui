import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

export const DEFAULT_CALENDAR_EVENTS = [
  { title: 'Miso brushing', time: '10:00 – 10:45', variant: 'accent' },
  { title: 'Folio catalog', time: '12:30 – 1:15', variant: 'neutral' },
  { title: 'Reading hour', time: '3:00 – 4:00', variant: 'subtle' },
];

const VARIANT_STYLES = {
  accent: {
    chip: 'bg-[var(--component-accent-fill)]/12',
    dot: 'bg-[var(--component-accent)]',
    title: 'text-[var(--text-primary)]',
    time: 'text-[var(--text-secondary)]',
  },
  neutral: {
    chip: 'bg-[var(--sunken)]',
    dot: 'bg-[var(--text-primary)]',
    title: 'text-[var(--text-primary)]',
    time: 'text-[var(--text-secondary)]',
  },
  subtle: {
    chip: 'bg-[var(--sunken)]',
    dot: 'bg-[var(--text-subtle)]',
    title: 'text-[var(--text-primary)]',
    time: 'text-[var(--text-secondary)]',
  },
};

function eventTimeStart(time) {
  const parts = time.split(/\s[–-]\s/);
  return parts[0]?.trim() ?? time;
}

function EventRow({ event }) {
  const variant = VARIANT_STYLES[event.variant ?? 'neutral'] ?? VARIANT_STYLES.neutral;
  return (
    <li className={cn('flex shrink-0 gap-2 rounded-2xl px-2.5 py-1.5', variant.chip)}>
      <span className={cn('mt-1.5 size-2 shrink-0 rounded-full', variant.dot)} aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <p className={cn('truncate text-[14px] font-semibold leading-snug', variant.title)}>
          {event.title}
        </p>
        <p className={cn('truncate text-[12px] leading-snug tabular-nums', variant.time)}>
          {event.time}
        </p>
      </div>
    </li>
  );
}

/**
 * AnimataCalendarEvent — square daily agenda widget showing date header, event chips, and overflow count.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCalendarEvent({
  className = '',
  date = new Date(),
  events = DEFAULT_CALENDAR_EVENTS,
  maxVisible = 2,
}) {
  const visible = events.slice(0, maxVisible);
  const extra = events.length - maxVisible;
  const nextEvent = events[maxVisible];

  return (
    <div
      className={cn(
        'flex size-52 flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <div className="flex shrink-0 items-baseline gap-1.5">
        <p className="text-[15px] font-semibold leading-none text-[var(--component-accent)]">
          {date.toLocaleString('default', { weekday: 'short' })}
        </p>
        <p className="text-[22px] font-normal leading-none tabular-nums tracking-tight text-[var(--text-primary)]">
          {date.getDate()}
        </p>
      </div>

      {visible.length > 0 ? (
        <ul className="mt-3 flex shrink-0 flex-col gap-1.5">
          {visible.map((event, index) => (
            <EventRow key={`${event.title}-${index}`} event={event} />
          ))}
        </ul>
      ) : (
        <p className="mt-3 shrink-0 text-[13px] leading-snug text-[var(--text-secondary)]">
          No events today
        </p>
      )}

      {extra > 0 ? (
        <div className="mt-auto flex h-8 shrink-0 items-center justify-between gap-2 rounded-xl bg-[var(--sunken)] px-2.5">
          <p className="shrink-0 text-[12px] font-semibold leading-snug text-[var(--text-primary)]">
            +{extra} more
          </p>
          <p className="min-w-0 truncate text-right text-[12px] leading-snug tabular-nums text-[var(--text-secondary)]">
            {nextEvent ? eventTimeStart(nextEvent.time) : ''}
          </p>
        </div>
      ) : null}
    </div>
  );
}
