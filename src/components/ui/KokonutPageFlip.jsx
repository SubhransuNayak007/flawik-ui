import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DEFAULT_PAGES = [
  { title: 'Folio I · Field Notes', body: 'Observations on sunlight angles and afternoon cat naps across the east reading room.' },
  { title: 'Folio II · Coat Index', body: 'Mackerel tabby stripes, tortoiseshell patches, and silver-tipped whiskers cataloged by shelf.' },
  { title: 'Folio III · Quiet Hours', body: 'Brass lanterns dim at 18:00. Only soft page turns and purring are recorded after dusk.' },
  { title: 'Folio IV · Colophon', body: 'Typeset in SF Pro Regular and Semibold. Bound in neutral linen.' },
];

/**
 * KokonutPageFlip — interactive booklet with 3D-style page-turn transitions and spread controls.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutPageFlip({ pages = DEFAULT_PAGES, className = '' }) {
  const [pageIdx, setPageIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const reduceMotion = useReducedMotion();

  const go = (delta) => {
    const next = Math.min(pages.length - 1, Math.max(0, pageIdx + delta));
    if (next === pageIdx) return;
    setDir(delta);
    setPageIdx(next);
  };

  const current = pages[pageIdx] || pages[0];

  return (
    <div className={`w-full max-w-[340px] ${className}`}>
      <div className="relative h-[180px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-sm [perspective:900px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pageIdx}
            initial={reduceMotion ? false : { rotateY: dir * 32, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { rotateY: -dir * 32, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            style={{ transformOrigin: dir > 0 ? 'left center' : 'right center' }}
            className="flex h-full flex-col justify-between"
          >
            <div>
              <div className="text-[11px] font-semibold text-[var(--component-accent,#007aff)] tabular-nums">
                Page {pageIdx + 1} of {pages.length}
              </div>
              <h3 className="mt-1 text-[16px] font-semibold text-[var(--text-primary)]">{current.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">{current.body}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-2.5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={pageIdx === 0}
          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[12px] font-semibold text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Prev
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={pageIdx === pages.length - 1}
          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-2.5 text-[12px] font-semibold text-[var(--text-primary)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
