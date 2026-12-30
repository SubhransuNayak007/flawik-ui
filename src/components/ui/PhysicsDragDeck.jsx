import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion';
import { Heart, RotateCcw, Undo2, X } from 'lucide-react';

const DECK = [
  { id: 'miso', name: 'Miso', trait: 'Window-sill napper', score: '98', note: 'Sleeps facing east until noon, then moves two tiles left.' },
  { id: 'clover', name: 'Clover', trait: 'Paper-box architect', score: '94', note: 'Prefers shallow cardboard trays over every woven cushion.' },
  { id: 'juniper', name: 'Juniper', trait: 'Quiet librarian', score: '96', note: 'Sits beside open notebooks without stepping on the margin.' },
  { id: 'nori', name: 'Nori', trait: 'Hallway sprinter', score: '91', note: 'Runs one crisp lap at 6pm and immediately asks for kibble.' },
  { id: 'biscuit', name: 'Biscuit', trait: 'Blanket folder', score: '95', note: 'Tests every freshly folded throw within thirty seconds.' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

function TopSwipeCard({ card, onCommit, reduceMotion }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], reduceMotion ? [0, 0, 0] : [-13, 0, 13]);
  const keepOpacity = useTransform(x, [28, 110], [0, 1]);
  const skipOpacity = useTransform(x, [-110, -28], [1, 0]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x > 95 || info.velocity.x > 480) {
      onCommit('keep');
    } else if (info.offset.x < -95 || info.velocity.x < -480) {
      onCommit('skip');
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      style={{ x, rotate, touchAction: 'none' }}
      onDragEnd={handleDragEnd}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={(dir) =>
        reduceMotion
          ? { opacity: 0, transition: { duration: 0.15 } }
          : {
              x: dir === 'keep' ? 320 : -320,
              rotate: dir === 'keep' ? 18 : -18,
              opacity: 0,
              transition: { duration: 0.28, ease: [0.32, 0.72, 0, 1] },
            }
      }
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      className="relative z-20 flex h-[230px] w-full cursor-grab flex-col justify-between rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-xl active:cursor-grabbing select-none"
    >
      <motion.span
        style={{ opacity: keepOpacity }}
        className="pointer-events-none absolute right-4 top-4 rounded-lg border-2 border-[var(--component-accent)] bg-[var(--surface)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--component-accent)]"
      >
        Keep
      </motion.span>
      <motion.span
        style={{ opacity: skipOpacity }}
        className="pointer-events-none absolute left-4 top-4 rounded-lg border-2 border-[var(--text-primary)] bg-[var(--surface)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--text-primary)]"
      >
        Skip
      </motion.span>

      <div className="flex items-start justify-between gap-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--sunken)] font-mono text-[16px] font-semibold text-[var(--text-primary)]">
          {card.name.slice(0, 2).toUpperCase()}
        </div>
        <span className="rounded-full bg-[var(--sunken)] px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums text-[var(--component-accent)]">
          Index {card.score}
        </span>
      </div>

      <div>
        <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">{card.name}</h3>
        <p className="mt-0.5 text-[12px] font-semibold text-[var(--text-secondary)]">{card.trait}</p>
        <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">{card.note}</p>
      </div>
    </motion.div>
  );
}

/**
 * PhysicsDragDeck — throwable spring card stack with velocity-aware tilt,
 * live Keep/Skip stamp overlays, stacked depth cards, and Undo history.
 */
export default function PhysicsDragDeck({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [history, setHistory] = useState([]);
  const [lastDir, setLastDir] = useState('keep');

  const remaining = DECK.slice(history.length);
  const top = remaining[0];
  const keptCount = history.filter((h) => h.action === 'keep').length;

  const commit = (action) => {
    if (!top) return;
    setLastDir(action);
    setHistory((prev) => [...prev, { card: top, action }]);
  };

  const undo = () => {
    setHistory((prev) => prev.slice(0, -1));
  };

  const reset = () => {
    setHistory([]);
  };

  return (
    <div className={`w-full max-w-[360px] rounded-3xl border border-[var(--border)] bg-[var(--elevated)] p-5 shadow-lg ${className}`}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Cat specimen deck</p>
          <p className="text-[12px] text-[var(--text-secondary)] tabular-nums">
            {remaining.length} left, {keptCount} kept
          </p>
        </div>
        <button
          type="button"
          onClick={undo}
          disabled={history.length === 0}
          aria-label="Undo last card"
          className={`flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors disabled:opacity-40 ${FOCUS}`}
        >
          <Undo2 className="h-3.5 w-3.5" />
          Undo
        </button>
      </div>

      <div className="relative h-[248px]">
        {remaining.slice(1, 3).map((card, i) => {
          const depth = i + 1;
          return (
            <motion.div
              key={card.id}
              aria-hidden="true"
              animate={{
                scale: 1 - depth * 0.045,
                y: depth * 10,
                opacity: 1 - depth * 0.22,
              }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 26 }}
              className="absolute inset-x-0 top-0 h-[230px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-sm"
              style={{ zIndex: 10 - depth }}
            />
          );
        })}

        <AnimatePresence custom={lastDir} mode="popLayout">
          {top ? (
            <TopSwipeCard
              key={top.id}
              card={top}
              onCommit={commit}
              reduceMotion={reduceMotion}
            />
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex h-[230px] w-full flex-col items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center"
            >
              <p className="text-[16px] font-semibold text-[var(--text-primary)]">Deck complete</p>
              <p className="mt-1 text-[13px] text-[var(--text-secondary)] tabular-nums">
                You kept {keptCount} of {DECK.length} profiles.
              </p>
              <button
                type="button"
                onClick={reset}
                className={`mt-4 flex items-center gap-1.5 rounded-xl bg-[var(--component-accent-fill)] px-4 py-2 text-[13px] font-semibold text-white transition-transform active:scale-95 ${FOCUS}`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Review again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => commit('skip')}
          disabled={!top}
          aria-label="Skip card"
          className={`flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-sm transition-transform active:scale-95 disabled:opacity-40 ${FOCUS}`}
        >
          <X className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => commit('keep')}
          disabled={!top}
          aria-label="Keep card"
          className={`flex h-12 w-12 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-white shadow-sm transition-transform active:scale-95 disabled:opacity-40 ${FOCUS}`}
        >
          <Heart className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
