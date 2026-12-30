import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bookmark, Copy, Download, Eye, Share2, Trash2 } from 'lucide-react';

const ACTIONS = [
  { id: 'save', label: 'Save', icon: Bookmark, angle: -90 },
  { id: 'copy', label: 'Copy', icon: Copy, angle: -30 },
  { id: 'share', label: 'Share', icon: Share2, angle: 30 },
  { id: 'export', label: 'Export', icon: Download, angle: 90 },
  { id: 'view', label: 'Preview', icon: Eye, angle: 150 },
  { id: 'delete', label: 'Remove', icon: Trash2, angle: -150 },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutMarkingMenu — radial 6-slice context pie menu opening smoothly
 * around a central hub button with active selection readout.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutMarkingMenu({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [last, setLast] = useState('Save');

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div className="relative flex h-[210px] w-[210px] items-center justify-center">
        {ACTIONS.map(({ id, label, icon: Icon, angle }) => {
          const rad = (angle * Math.PI) / 180;
          const x = open ? Math.cos(rad) * 74 : 0;
          const y = open ? Math.sin(rad) * 74 : 0;
          const active = last === label;
          return (
            <motion.button
              key={id}
              type="button"
              aria-label={label}
              onClick={() => { setLast(label); setOpen(false); }}
              animate={{ x, y, scale: open ? 1 : 0.4, opacity: open ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 24 }}
              className={`absolute flex h-11 w-11 items-center justify-center rounded-full border shadow-md transition-colors ${
                active
                  ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                  : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--component-accent)]'
              } ${FOCUS}`}
              style={{ pointerEvents: open ? 'auto' : 'none' }}
            >
              <Icon className="h-4 w-4" />
            </motion.button>
          );
        })}

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[12px] font-semibold text-[var(--accent-contrast)] shadow-xl transition-transform active:scale-95 ${FOCUS}`}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <p className="font-mono text-[11px] text-[var(--text-secondary)]">Last action: {last}</p>
    </div>
  );
}
