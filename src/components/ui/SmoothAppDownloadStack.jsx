import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Download } from 'lucide-react';

const PLATFORMS = [
  { id: 'mac', name: 'macOS App', meta: 'Apple Silicon, v2.4' },
  { id: 'ios', name: 'iOS Companion', meta: 'iPhone & iPad' },
  { id: 'cli', name: 'Flawik CLI', meta: 'npx flawik add' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothAppDownloadStack — layered platform download stack expanding smoothly
 * into selectable rows on click.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothAppDownloadStack({ className = '' }) {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState('mac');

  return (
    <div className={`w-full max-w-[340px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between rounded-2xl bg-[var(--sunken)] px-3.5 py-2.5 text-[13px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
      >
        <span className="flex items-center gap-2">
          <Download className="h-4 w-4 text-[var(--component-accent)]" />
          Download Flawik
        </span>
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <div className="mt-2.5 space-y-1.5">
        {PLATFORMS.map((p, i) => {
          const isAct = picked === p.id;
          return (
            <motion.button
              key={p.id}
              type="button"
              onClick={() => setPicked(p.id)}
              animate={{
                opacity: open ? 1 : i === 0 ? 1 : 0.45,
                scale: open ? 1 : 1 - i * 0.04,
                y: open ? 0 : -i * 28,
              }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              style={{ zIndex: 10 - i }}
              className={`relative flex w-full items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left ${
                isAct
                  ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/8'
                  : 'border-[var(--border)] bg-[var(--elevated)]'
              } ${FOCUS}`}
            >
              <div>
                <p className="text-[12px] font-semibold text-[var(--text-primary)]">{p.name}</p>
                <p className="font-mono text-[10px] text-[var(--text-subtle)]">{p.meta}</p>
              </div>
              <Download className={`h-3.5 w-3.5 ${isAct ? 'text-[var(--component-accent)]' : 'text-[var(--text-subtle)]'}`} />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
