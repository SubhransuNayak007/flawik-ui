import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mic, RotateCcw, Square } from 'lucide-react';

const BARS = 22;
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutAiVoice — interactive voice recorder card with live animated audio
 * level bars, timer readout, stop/transcript flow, and reset.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiVoice({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [status, setStatus] = useState('idle');
  const [sec, setSec] = useState(0);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (status !== 'recording') return undefined;
    const t = setInterval(() => {
      setSec((s) => s + 1);
      setTick((k) => k + 1);
    }, 250);
    return () => clearInterval(t);
  }, [status]);

  const displaySec = Math.floor(sec / 4);
  const mm = String(Math.floor(displaySec / 60)).padStart(2, '0');
  const ss = String(displaySec % 60).padStart(2, '0');

  const toggle = () => {
    if (status === 'recording') {
      setStatus('done');
    } else {
      setSec(0);
      setStatus('recording');
    }
  };

  return (
    <div className={`w-full max-w-[380px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Voice Prompt</p>
          <p className="text-[11px] text-[var(--text-secondary)]">
            {status === 'recording' ? 'Listening live...' : status === 'done' ? 'Transcript ready' : 'Tap mic to capture a note'}
          </p>
        </div>
        <span className="rounded-full bg-[var(--sunken)] px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums text-[var(--component-accent)]">
          {mm}:{ss}
        </span>
      </div>

      <div className="my-5 flex h-16 items-center justify-center gap-1 rounded-2xl border border-[var(--border)] bg-[var(--elevated)] px-4">
        {Array.from({ length: BARS }, (_, i) => {
          const active = status === 'recording';
          const level = active
            ? 0.22 + Math.abs(Math.sin(i * 0.72 + tick * 0.9)) * 0.74
            : status === 'done'
            ? 0.2 + Math.abs(Math.cos(i * 0.5)) * 0.45
            : 0.14;
          return (
            <motion.span
              key={i}
              animate={{ scaleY: level }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.18 }}
              className={`h-full w-1.5 origin-center rounded-full ${
                active ? 'bg-[var(--component-accent)]' : 'bg-[var(--border-strong)]'
              }`}
            />
          );
        })}
      </div>

      {status === 'done' && (
        <p className="mb-4 rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 text-[12px] leading-relaxed text-[var(--text-primary)]">
          &ldquo;Keep the east windowsill cushion warm and add two more spring cards.&rdquo;
        </p>
      )}

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={toggle}
          aria-label={status === 'recording' ? 'Stop recording' : 'Start recording'}
          className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold shadow-sm transition-transform active:scale-95 ${
            status === 'recording'
              ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
              : 'bg-[var(--component-accent-fill)] text-white'
          } ${FOCUS}`}
        >
          {status === 'recording' ? <Square className="h-3.5 w-3.5 fill-current" /> : <Mic className="h-4 w-4" />}
          {status === 'recording' ? 'Stop' : status === 'done' ? 'Record again' : 'Start'}
        </button>
        {status !== 'idle' && (
          <button
            type="button"
            onClick={() => { setStatus('idle'); setSec(0); }}
            aria-label="Reset voice note"
            className={`flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] ${FOCUS}`}
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
