import React, { useState } from 'react';
import { AlarmClockIcon } from 'lucide-react';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_ALARMS = [
  { id: 'morning', time: '7:30 AM', schedule: 'Morning feed' },
  { id: 'reading', time: '9:00 AM', schedule: 'Library open' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataAlarmClock — compact 2-slot alarm widget with interactive monochrome/blue toggle switches.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataAlarmClock({
  className = '',
  alarms = DEFAULT_ALARMS,
  defaultEnabledIds = ['morning'],
}) {
  const visible = alarms.slice(0, 2);
  const [enabledIds, setEnabledIds] = useState(() => new Set(defaultEnabledIds));

  const handleToggle = (id) => {
    setEnabledIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div
      className={cn(
        'flex size-52 flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <div className="flex shrink-0 items-center justify-between">
        <p className="text-[15px] font-semibold leading-none text-[var(--text-primary)]">Alarms</p>
        <AlarmClockIcon className="size-[15px] text-[var(--text-secondary)]" strokeWidth={2} aria-hidden="true" />
      </div>

      <ul className="mt-4 flex flex-col gap-4">
        {visible.map((alarm) => {
          const on = enabledIds.has(alarm.id);
          return (
            <li className="flex items-start justify-between gap-3" key={alarm.id}>
              <div className="min-w-0 pt-0.5">
                <p
                  className={cn(
                    'text-[20px] font-normal leading-none tabular-nums tracking-tight',
                    on ? 'text-[var(--text-primary)]' : 'text-[var(--text-subtle)]',
                  )}
                >
                  {alarm.time}
                </p>
                <p
                  className={cn(
                    'mt-1.5 text-[12px] leading-none',
                    on ? 'text-[var(--text-secondary)]' : 'text-[var(--text-subtle)]',
                  )}
                >
                  {alarm.schedule}
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                aria-label={`Toggle ${alarm.schedule} alarm`}
                onClick={() => handleToggle(alarm.id)}
                className={cn(
                  'relative mt-1 inline-flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 motion-reduce:transition-none',
                  on ? 'bg-[var(--component-accent-fill)]' : 'bg-[var(--sunken)] border border-[var(--border-strong)]',
                  FOCUS,
                )}
              >
                <span
                  className={cn(
                    'block size-4.5 rounded-full bg-white shadow-sm transition-transform duration-200 motion-reduce:transition-none',
                    on ? 'translate-x-4' : 'translate-x-0 bg-[var(--text-subtle)]',
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
