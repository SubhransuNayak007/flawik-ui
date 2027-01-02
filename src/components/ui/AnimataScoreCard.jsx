import React, { useState } from 'react';
import { BookOpen, Cat } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataScoreCard — live scoreboard card that expands an accent banner when a point is scored.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataScoreCard({
  homeTeam = { name: 'Tabbies' },
  awayTeam = { name: 'Calicos' },
  homeScore = 2,
  awayScore = 1,
  matchTime = '2nd Half',
  scorer = 'Miso',
}) {
  const [scored, setScored] = useState(false);
  const [awayScoreDelta, setAwayScoreDelta] = useState(0);
  const [popAnimation, setPopAnimation] = useState(false);
  const prefersReduced = useReducedMotion();
  const awScore = awayScore + awayScoreDelta;

  const handleScore = () => {
    setScored(true);
    setPopAnimation(true);
    setTimeout(() => setAwayScoreDelta((d) => d + 1), 350);
    setTimeout(() => setScored(false), 2800);
  };

  return (
    <div className="flex w-[400px] max-w-full flex-col items-end gap-3">
      <div
        className={cn(
          'w-full overflow-hidden rounded-3xl border border-[var(--border)] p-1 transition-colors duration-300',
          scored ? 'bg-[var(--component-accent-fill)] shadow-md' : 'bg-[var(--sunken)]',
        )}
      >
        <div className="flex h-28 items-center justify-evenly rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-sm">
          <div className="flex w-24 flex-col items-center gap-1.5">
            <Cat className="h-7 w-7 text-[var(--text-primary)]" aria-hidden="true" />
            {!scored && <span className="text-sm font-semibold">{homeTeam.name}</span>}
          </div>

          <div className="flex flex-col items-center gap-1 text-center">
            <motion.div
              className="text-3xl font-semibold leading-none tabular-nums tracking-tight"
              animate={
                popAnimation && !prefersReduced ? { opacity: [1, 0.2, 1] } : { opacity: 1 }
              }
              transition={{ duration: 0.4 }}
              onAnimationComplete={() => setPopAnimation(false)}
            >
              {homeScore}-{awScore}
            </motion.div>
            <div className="text-xs text-[var(--text-secondary)]">{matchTime}</div>
          </div>

          <div className="flex w-24 flex-col items-center gap-1.5">
            <BookOpen className="h-7 w-7 text-[var(--component-accent)]" aria-hidden="true" />
            {!scored && <span className="text-sm font-semibold">{awayTeam.name}</span>}
          </div>
        </div>

        <AnimatePresence>
          {scored && (
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex h-10 items-center justify-between px-4 text-[var(--text-inverse)]"
            >
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Cat className="h-4 w-4" aria-hidden="true" />
                <span>{scorer} scores!</span>
              </div>
              <span className="text-xs opacity-75">now</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button
        type="button"
        onClick={handleScore}
        className="h-9 cursor-pointer rounded-md bg-[var(--text-primary)] px-4 text-sm font-semibold text-[var(--text-inverse)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
      >
        Score
      </button>
    </div>
  );
}
