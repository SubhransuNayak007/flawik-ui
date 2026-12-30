import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';

const MODES = [
  { id: 'stretch', label: 'Stretch', desc: 'Drops down connected on an optical neck.' },
  { id: 'morph', label: 'Morph', desc: 'Opens directly over the trigger footprint.' },
  { id: 'grow', label: 'Grow', desc: 'Scales outward from the corner anchor.' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassPopup — interactive popup building-block showcase comparing the three
 * upstream GlassPopup opening motions: stretch, morph, and grow.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassPopup({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [mode, setMode] = useState('stretch');
  const [open, setOpen] = useState(true);

  const initialMap = {
    stretch: { opacity: 0, scaleY: 0.6, scaleX: 0.85, y: -12 },
    morph: { opacity: 0, scale: 0.82, y: -32 },
    grow: { opacity: 0, scale: 0.45, y: -16 },
  };

  return (
    <div className={`flex min-h-[260px] w-full max-w-[400px] flex-col items-center justify-start gap-4 pt-2 ${className}`}>
      <div className="flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mode === m.id}
            onClick={() => { setMode(m.id); setOpen(true); }}
            className={`cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-semibold transition-colors ${
              mode === m.id ? 'bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-xs' : 'text-[var(--text-secondary)]'
            } ${FOCUS}`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="relative flex flex-col items-center pt-1">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={`relative z-20 h-11 cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/80 px-5 text-[13px] font-semibold text-[var(--text-primary)] backdrop-blur-xl shadow-md ${FOCUS}`}
        >
          {open ? 'Close popup' : `Open (${mode})`}
        </button>

        <AnimatePresence mode="popLayout">
          {open && (
            <motion.div
              key={`${mode}-surface`}
              initial={reduceMotion ? { opacity: 0 } : initialMap[mode]}
              animate={{ opacity: 1, scale: 1, scaleX: 1, scaleY: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, transition: { duration: 0.14 } }}
              transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              style={{ transformOrigin: mode === 'grow' ? 'top left' : 'top center' }}
              className="relative z-10 mt-2.5 w-[264px] rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)]/85 p-4 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_22px_48px_-18px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[13px] font-semibold capitalize text-[var(--text-primary)]">{mode} opening</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">
                    {MODES.find((m) => m.id === mode)?.desc}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close popup surface"
                  onClick={() => setOpen(false)}
                  className={`flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--sunken)] text-[var(--text-secondary)] ${FOCUS}`}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
