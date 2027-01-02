import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, LoaderCircle, OctagonPause } from 'lucide-react';

const CRACK_PATHS = [
  'M 120 44 L 84 22 L 58 6',
  'M 120 44 L 156 18 L 194 8',
  'M 120 44 L 74 58 L 28 74',
  'M 120 44 L 166 64 L 214 78',
  'M 120 44 L 118 84',
];

/**
 * KokonutBreakGlassButton — safety-glass-covered action button that cracks and shatters after N taps.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutBreakGlassButton({
  title = 'Emergency Catnip Release',
  description = 'Tap the glass to arm the quiet shelf.',
  label = 'Release',
  runningLabel = 'Releasing...',
  doneLabel = 'Released',
  taps = 3,
  liveFor = 6,
  onAction,
  className = '',
}) {
  const [hits, setHits] = useState(0);
  const [phase, setPhase] = useState('sealed');
  const timerRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const scheduleReglaze = () => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setPhase('sealed');
      setHits(0);
    }, liveFor * 1000);
  };

  const handleGlassTap = () => {
    if (phase !== 'sealed') return;
    const next = hits + 1;
    setHits(next);
    if (next >= taps) {
      setPhase('open');
      scheduleReglaze();
    }
  };

  const handleFire = async () => {
    if (phase !== 'open') return;
    clearTimeout(timerRef.current);
    setPhase('running');
    try {
      if (onAction) {
        await onAction();
      } else {
        await new Promise((r) => setTimeout(r, 900));
      }
      setPhase('done');
    } finally {
      scheduleReglaze();
    }
  };

  const visibleCracks = Math.ceil((hits / taps) * CRACK_PATHS.length);

  return (
    <div
      className={`relative w-full max-w-[300px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 ${className}`}
    >
      <div className="mb-3">
        <div className="text-[13px] font-semibold text-[var(--text-primary)]">{title}</div>
        <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{description}</div>
      </div>

      <button
        type="button"
        disabled={phase === 'sealed' || phase === 'running'}
        onClick={handleFire}
        className={`flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
          phase === 'done'
            ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
            : 'bg-neutral-900 text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60'
        }`}
      >
        {phase === 'running' ? (
          <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : phase === 'done' ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <OctagonPause className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{phase === 'running' ? runningLabel : phase === 'done' ? doneLabel : label}</span>
      </button>

      <AnimatePresence>
        {phase === 'sealed' && (
          <motion.button
            type="button"
            onClick={handleGlassTap}
            aria-label={`Break safety glass (${taps - hits} taps remaining)`}
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 36, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-0 flex cursor-pointer flex-col items-center justify-end bg-white/35 p-3 backdrop-blur-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] dark:bg-black/35"
          >
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 240 120"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {CRACK_PATHS.slice(0, visibleCracks).map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  className="text-neutral-700 dark:text-neutral-200"
                />
              ))}
            </svg>
            <span className="relative rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)] shadow-sm">
              {hits === 0 ? `Tap ${taps}× to break glass` : `${taps - hits} tap${taps - hits === 1 ? '' : 's'} left`}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
