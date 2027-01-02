import React, { useState } from 'react';
import { motion } from 'framer-motion';

export interface InteractiveFolderProps {
  label?: string;
  notes?: string[];
  className?: string;
}

const DEFAULT_NOTES = ['Nap schedule', 'Sunbeam map', 'Snack queue'];

export default function InteractiveFolder({
  label = 'Cat Notes',
  notes = DEFAULT_NOTES,
  className = '',
}: InteractiveFolderProps) {
  const [open, setOpen] = useState(false);

  const offsets = [
    { x: -46, y: -48, rotate: -14 },
    { x: 0, y: -64, rotate: 0 },
    { x: 46, y: -48, rotate: 14 },
  ];

  return (
    <div className={`flex flex-col items-center gap-4 pt-12 ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-label={open ? `Close ${label}` : `Open ${label}`}
        onClick={() => setOpen((v) => !v)}
        className="group relative h-24 w-32 outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg)] rounded-2xl"
      >
        <div className="absolute inset-x-0 top-2 h-full rounded-2xl bg-[var(--neutral-800,#262626)] dark:bg-[var(--neutral-700,#404040)]" />
        <div className="absolute left-0 top-0 h-5 w-14 rounded-t-xl bg-[var(--neutral-800,#262626)] dark:bg-[var(--neutral-700,#404040)]" />

        {notes.slice(0, 3).map((note, idx) => {
          const pos = offsets[idx] ?? offsets[1];
          return (
            <motion.div
              key={note}
              animate={
                open
                  ? { x: pos.x, y: pos.y, rotate: pos.rotate, scale: 1 }
                  : { x: 0, y: 0, rotate: (idx - 1) * 3, scale: 0.94 }
              }
              transition={{ type: 'spring', stiffness: 320, damping: 24, delay: idx * 0.03 }}
              className="absolute inset-x-3 top-4 flex h-16 flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 text-left shadow-md"
            >
              <span className="h-1 w-6 rounded-full bg-[var(--component-accent,#007aff)]" />
              <span className="text-[10px] font-semibold leading-tight text-[var(--text-primary)]">
                {note}
              </span>
            </motion.div>
          );
        })}

        <motion.div
          animate={{ rotateX: open ? -34 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          style={{ transformOrigin: 'bottom center' }}
          className="relative z-10 mt-6 flex h-[76px] w-full items-end rounded-2xl border border-[var(--border-strong)] bg-[var(--accent)] p-3 text-left shadow-lg"
        >
          <span className="text-[12px] font-semibold text-[var(--accent-contrast)]">{label}</span>
        </motion.div>
      </button>

      <p className="text-[12px] text-[var(--text-secondary)]">
        {open ? 'Click folder to tuck notes back in.' : 'Click folder to fan out sheets.'}
      </p>
    </div>
  );
}
