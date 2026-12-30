import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const STATES = [
  { id: 'idle', label: 'Ready', detail: 'Listening for tasks' },
  { id: 'working', label: 'Indexing', detail: '42 items remaining' },
  { id: 'done', label: 'Synced', detail: 'All clear' },
];

/**
 * StatusIsland — compact morphing status pill shifting smoothly across system states.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function StatusIsland() {
  const [idx, setIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const s = STATES[idx];

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.div
        layout
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 28 }}
        className="inline-flex items-center gap-2.5 rounded-full bg-neutral-950 px-4 py-2 text-white shadow-lg"
      >
        <span className={`h-2 w-2 rounded-full ${s.id === 'working' ? 'bg-[#4DA3FF]' : s.id === 'done' ? 'bg-white' : 'bg-neutral-400'}`} />
        <span className="text-[13px] font-semibold">{s.label}</span>
        <span className="text-[12px] text-neutral-400">{s.detail}</span>
      </motion.div>
      <div className="flex gap-1.5">
        {STATES.map((st, i) => (
          <button
            key={st.id}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
            className={`rounded-lg px-2.5 py-1 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              i === idx ? 'bg-[var(--component-accent-fill)] text-white' : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
            }`}
          >
            {st.label}
          </button>
        ))}
      </div>
    </div>
  );
}
