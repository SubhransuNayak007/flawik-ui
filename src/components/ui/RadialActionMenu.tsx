import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, Cat, Copy, Plus, Search, Share2 } from 'lucide-react';

export interface RadialAction {
  id: string;
  label: string;
  icon: React.ElementType;
}

export interface RadialActionMenuProps {
  actions?: RadialAction[];
  onAction?: (id: string) => void;
  className?: string;
}

const DEFAULT_ACTIONS: RadialAction[] = [
  { id: 'search', label: 'Search', icon: Search },
  { id: 'copy', label: 'Copy', icon: Copy },
  { id: 'bookmark', label: 'Save', icon: Bookmark },
  { id: 'cat', label: 'Cat', icon: Cat },
  { id: 'share', label: 'Share', icon: Share2 },
];

export default function RadialActionMenu({
  actions = DEFAULT_ACTIONS,
  onAction,
  className = '',
}: RadialActionMenuProps) {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('');

  const radius = 84;

  return (
    <div className={`relative flex h-56 w-full max-w-sm flex-col items-center justify-end pb-6 ${className}`}>
      <p className="mb-auto pt-2 text-[12px] text-[var(--text-secondary)]" aria-live="polite">
        {last ? `Triggered: ${last}` : 'Click the plus button to fan out actions.'}
      </p>

      <div className="relative flex items-center justify-center">
        <AnimatePresence>
          {open &&
            actions.map((action, idx) => {
              const Icon = action.icon;
              const angle = Math.PI + (idx / Math.max(1, actions.length - 1)) * Math.PI;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <motion.button
                  key={action.id}
                  type="button"
                  aria-label={action.label}
                  title={action.label}
                  initial={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  animate={{ opacity: 1, x, y, scale: 1 }}
                  exit={{ opacity: 0, x: 0, y: 0, scale: 0.4 }}
                  transition={{
                    type: 'spring',
                    stiffness: 420,
                    damping: 26,
                    delay: idx * 0.03,
                  }}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    setLast(action.label);
                    onAction?.(action.id);
                    setOpen(false);
                  }}
                  className="absolute flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-md outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </motion.button>
              );
            })}
        </AnimatePresence>

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close radial menu' : 'Open radial menu'}
          onClick={() => setOpen((v) => !v)}
          className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white shadow-lg outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
        >
          <Plus
            className={`h-5 w-5 transition-transform duration-200 ${open ? 'rotate-45' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}
