import React, { useState } from 'react';
import { Bell, Plus, Trash2 } from 'lucide-react';

const DAYS = ['M', 'T', 'W', 'T2', 'F', 'S', 'S2'];
const DAY_LABEL = { M: 'M', T: 'T', W: 'W', T2: 'T', F: 'F', S: 'S', S2: 'S' };
const SLOTS = ['08:00', '12:30', '17:00', '20:30'];
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataReminderScheduler — interactive reminder builder with time slot pills,
 * weekday toggle matrix, and live reminder list with deletion.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataReminderScheduler({ className = '' }) {
  const [slot, setSlot] = useState('08:00');
  const [days, setDays] = useState(() => new Set(['M', 'W', 'F']));
  const [items, setItems] = useState([
    { id: 'r1', text: 'Refresh east sill blanket', time: '08:00', count: 3 },
  ]);

  const toggleDay = (d) => {
    setDays((prev) => {
      const next = new Set(prev);
      if (next.has(d)) next.delete(d);
      else next.add(d);
      return next;
    });
  };

  const add = () => {
    if (days.size === 0) return;
    setItems((prev) => [
      { id: `r-${Date.now()}`, text: `Sunbeam check (${slot})`, time: slot, count: days.size },
      ...prev.slice(0, 2),
    ]);
  };

  return (
    <div className={`w-full max-w-[390px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-[var(--component-accent)]" />
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Reminder Scheduler</p>
        </div>
        <button
          type="button"
          onClick={add}
          disabled={days.size === 0}
          className={`flex items-center gap-1 rounded-xl bg-[var(--component-accent-fill)] px-2.5 py-1 text-[11px] font-semibold text-white disabled:opacity-40 ${FOCUS}`}
        >
          <Plus className="h-3 w-3" />
          Schedule
        </button>
      </div>

      <div className="grid grid-cols-4 gap-1.5">
        {SLOTS.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={slot === s}
            onClick={() => setSlot(s)}
            className={`rounded-xl py-1.5 font-mono text-[11px] font-semibold tabular-nums transition-colors ${
              slot === s ? 'bg-[var(--accent)] text-[var(--accent-contrast)]' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
            } ${FOCUS}`}
          >
            {s}
          </button>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1">
        {DAYS.map((d) => {
          const on = days.has(d);
          return (
            <button
              key={d}
              type="button"
              aria-pressed={on}
              onClick={() => toggleDay(d)}
              className={`flex h-8 items-center justify-center rounded-lg text-[11px] font-semibold transition-colors ${
                on ? 'bg-[var(--component-accent-fill)] text-white' : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {DAY_LABEL[d]}
            </button>
          );
        })}
      </div>

      <div className="mt-3.5 space-y-2 border-t border-[var(--border)] pt-3">
        {items.map((it) => (
          <div key={it.id} className="flex items-center justify-between gap-2 rounded-xl bg-[var(--sunken)] px-3 py-2">
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-[var(--text-primary)]">{it.text}</p>
              <p className="font-mono text-[10px] tabular-nums text-[var(--text-subtle)]">{it.count} days/wk</p>
            </div>
            <button
              type="button"
              aria-label={`Delete ${it.text}`}
              onClick={() => setItems((prev) => prev.filter((x) => x.id !== it.id))}
              className={`text-[var(--text-subtle)] hover:text-[var(--text-primary)] ${FOCUS}`}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
