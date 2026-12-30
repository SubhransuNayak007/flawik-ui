import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Check, LoaderCircle, RotateCcw } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassSweep — async glass button that turns an entire stage behind an
 * expanding radial monochrome-to-blue wave (`sweepPage` transition pattern).
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassSweep({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState('idle'); // idle | pending | done
  const [waveActive, setWaveActive] = useState(false);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const trigger = () => {
    if (phase !== 'idle') return;
    setPhase('pending');
    const t1 = setTimeout(() => {
      if (!reduceMotion) setWaveActive(true);
      const t2 = setTimeout(() => {
        setPhase('done');
        const t3 = setTimeout(() => setWaveActive(false), 360);
        timers.current.push(t3);
      }, reduceMotion ? 0 : 340);
      timers.current.push(t2);
    }, 520);
    timers.current.push(t1);
  };

  const reset = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setWaveActive(false);
    setPhase('idle');
  };

  const done = phase === 'done';

  return (
    <div
      className={`relative flex h-[280px] w-full max-w-[440px] flex-col items-center justify-center gap-5 overflow-hidden rounded-3xl border border-[var(--border-strong)] p-6 text-center shadow-xl transition-colors ${
        done ? 'bg-[#0071EB] text-white' : 'bg-[var(--surface)] text-[var(--text-primary)]'
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 opacity-40 ${done ? 'opacity-15' : ''}`}
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'radial-gradient(circle at center, #000 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle at center, #000 30%, transparent 80%)',
          opacity: done ? 0.1 : 0.08,
        }}
      />

      {/* Radial wave band expanding from center */}
      {waveActive && (
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.9 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: 'radial-gradient(circle, #FFFFFF 0%, #4DA3FF 36%, #0071EB 68%, transparent 72%)',
          }}
        />
      )}

      <p className="relative z-10 text-[34px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
        {done ? 'Confirmed' : '2 bags'}
      </p>

      <motion.button
        type="button"
        onClick={trigger}
        whileTap={reduceMotion || phase !== 'idle' ? undefined : { scale: 0.95 }}
        className={`relative z-10 inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full border px-6 text-[14px] font-semibold backdrop-blur-xl shadow-lg transition-colors ${
          done
            ? 'border-white/50 bg-white text-[#0A0A0A]'
            : 'border-[var(--border-strong)] bg-[var(--accent)] text-[var(--accent-contrast)]'
        } ${FOCUS}`}
      >
        {phase === 'pending' && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {phase === 'done' && <Check className="h-4 w-4 text-[#007AFF]" aria-hidden="true" />}
        {phase === 'idle' && <ArrowUp className="h-4 w-4" aria-hidden="true" />}
        {phase === 'idle' ? 'Order catnip' : phase === 'pending' ? 'Sweeping…' : 'Reserved'}
      </motion.button>

      <div className="relative z-10 h-6">
        {done ? (
          <button
            type="button"
            onClick={reset}
            className={`inline-flex cursor-pointer items-center gap-1 text-[12px] font-semibold text-white/90 underline underline-offset-4 hover:text-white ${FOCUS}`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Back to shelf
          </button>
        ) : (
          <p className="text-[12px] text-[var(--text-secondary)]">East windowsill pickup, Friday 20:00</p>
        )}
      </div>
    </div>
  );
}
