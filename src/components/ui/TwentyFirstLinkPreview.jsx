import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const PREVIEWS = {
  glass: { title: 'Liquid Glass', desc: 'WebGL2 ray-bent buttons, tabs, and drum reels.' },
  icons: { title: 'Icon Library', desc: '55,417 crisp icons across 24 open-source sets.' },
};

/**
 * TwentyFirstLinkPreview — inline text links displaying animated floating
 * visual preview cards on hover or focus.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstLinkPreview({ className = '' }) {
  const [active, setActive] = useState(null);
  const current = active ? PREVIEWS[active] : null;

  return (
    <div className={`relative flex h-56 w-full max-w-[360px] flex-col items-center justify-end pb-6 ${className}`}>
      <AnimatePresence>
        {current && (
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            className="mb-4 w-[240px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_18px_38px_-18px_rgba(0,0,0,0.36)]"
          >
            <div className="h-20 bg-[var(--sunken)] p-3">
              <div className="h-full w-full rounded-xl border border-[var(--border)] bg-[var(--surface)]" />
            </div>
            <div className="p-3">
              <p className="flex items-center justify-between text-[12.5px] font-semibold text-[var(--text-primary)]">
                {current.title}
                <ExternalLink className="h-3 w-3 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-secondary)]">{current.desc}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-center text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
        Explore{' '}
        <button
          type="button"
          onMouseEnter={() => setActive('glass')}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive('glass')}
          onBlur={() => setActive(null)}
          className="cursor-pointer font-semibold text-[var(--text-primary)] underline decoration-[var(--component-accent,#007aff)] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          Liquid Glass
        </button>{' '}
        and the{' '}
        <button
          type="button"
          onMouseEnter={() => setActive('icons')}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive('icons')}
          onBlur={() => setActive(null)}
          className="cursor-pointer font-semibold text-[var(--text-primary)] underline decoration-[var(--component-accent,#007aff)] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          Icon Library
        </button>{' '}
        directly inside Flawik.
      </p>
    </div>
  );
}
