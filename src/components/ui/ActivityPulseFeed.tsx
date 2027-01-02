import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const SEED = [
  { id: '1', actor: 'Mochi', action: 'pinned Lanyard Badge Card', time: '2m' },
  { id: '2', actor: 'Nori', action: 'checked contrast in dark mode', time: '14m' },
  { id: '3', actor: 'Biscuit', action: 'updated cat demo recipes', time: '42m' },
];

export default function ActivityPulseFeed() {
  const [events, setEvents] = useState(SEED);

  const addEvent = () => {
    setEvents((prev) => [
      { id: String(Date.now()), actor: 'Yuzu', action: 'ran monochrome guard check', time: 'now' },
      ...prev,
    ].slice(0, 5));
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">Library activity</span>
        <button
          type="button"
          onClick={addEvent}
          className="inline-flex items-center gap-1 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-2.5 py-1 text-[11px] font-semibold text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <Plus className="h-3 w-3" aria-hidden="true" />
          Log event
        </button>
      </div>

      <div className="space-y-2">
        {events.map((ev, idx) => (
          <motion.div
            key={ev.id}
            layout
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-2.5 text-[12px]"
          >
            <p className="min-w-0 truncate text-[var(--text-secondary)]">
              <strong className={`font-semibold ${idx === 0 ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-primary)]'}`}>
                {ev.actor}
              </strong>{' '}
              {ev.action}
            </p>
            <span className="shrink-0 text-[11px] text-[var(--text-subtle)]">{ev.time}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
