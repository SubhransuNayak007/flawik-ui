import React, { useId, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';

const CATALOG = [
  { id: 1, title: 'WebGL2 Glass Lens', cat: 'Glass', rating: 98 },
  { id: 2, title: 'Spring Kanban Board', cat: 'Apps', rating: 94 },
  { id: 3, title: 'Parabolic Dock Pro', cat: 'Motion', rating: 97 },
  { id: 4, title: 'Silk Wave Shader', cat: 'Glass', rating: 88 },
  { id: 5, title: 'Audio Waveform Deck', cat: 'Apps', rating: 95 },
  { id: 6, title: 'Particle Orb Canvas', cat: 'Motion', rating: 99 },
];

const CATS = ['All', 'Glass', 'Motion', 'Apps'];

/**
 * MorphingFilterDrawer — multi-facet interactive explorer with shared layoutId tabs,
 * minimum score slider, sort toggle, and animated AnimatePresence layout reflow.
 */
export default function MorphingFilterDrawer({ className = '' }) {
  const layoutId = useId();
  const reduceMotion = useReducedMotion();
  const [cat, setCat] = useState('All');
  const [minScore, setMinScore] = useState(85);
  const [sortDesc, setSortDesc] = useState(true);

  const results = useMemo(() => {
    const filtered = CATALOG.filter((item) => (cat === 'All' || item.cat === cat) && item.rating >= minScore);
    return filtered.sort((a, b) => (sortDesc ? b.rating - a.rating : a.rating - b.rating));
  }, [cat, minScore, sortDesc]);

  const reset = () => {
    setCat('All');
    setMinScore(85);
    setSortDesc(true);
  };

  return (
    <div className={`w-full max-w-[440px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1 rounded-xl bg-[var(--sunken)] p-1">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className="relative rounded-lg px-2.5 py-1 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
            >
              {cat === c && (
                <motion.span
                  layoutId={`${layoutId}-cat`}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[var(--surface)] shadow-xs ring-1 ring-[var(--border)]"
                />
              )}
              <span className={`relative z-10 ${cat === c ? 'text-[var(--component-accent)]' : 'text-[var(--text-secondary)]'}`}>{c}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setSortDesc((v) => !v)}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)]"
        >
          <SlidersHorizontal className="h-3 w-3 text-[var(--component-accent)]" aria-hidden="true" />
          {sortDesc ? 'Top' : 'Low'}
        </button>
      </div>

      <div className="mb-3 flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2">
        <span className="shrink-0 text-[11px] font-semibold text-[var(--text-secondary)]">Min score</span>
        <input
          type="range"
          min={80}
          max={99}
          value={minScore}
          aria-label="Minimum score"
          onChange={(e) => setMinScore(Number(e.target.value))}
          className="flex-1 accent-[#007AFF]"
        />
        <span className="w-7 text-right font-mono text-[12px] font-semibold tabular-nums text-[var(--component-accent)]">{minScore}</span>
      </div>

      <div className="grid min-h-[120px] grid-cols-2 gap-2">
        <AnimatePresence mode="popLayout">
          {results.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-3"
            >
              <span className="text-[10px] font-semibold text-[var(--component-accent)]">{item.cat}</span>
              <p className="mt-1 text-[12px] font-semibold text-[var(--text-primary)]">{item.title}</p>
              <p className="mt-1 font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">{item.rating}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
        <span className="font-mono tabular-nums">{results.length} matching</span>
        {(cat !== 'All' || minScore !== 85 || !sortDesc) && (
          <button type="button" onClick={reset} className="inline-flex items-center gap-1 font-semibold text-[var(--component-accent)]">
            <X className="h-3 w-3" aria-hidden="true" /> Reset filters
          </button>
        )}
      </div>
    </div>
  );
}
