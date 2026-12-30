import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothBreakableVinyl — interactive rotating monochrome vinyl player with
 * tonearm engage animation, play/pause toggle, and 33/45 RPM selector.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothBreakableVinyl({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [playing, setPlaying] = useState(true);
  const [rpm, setRpm] = useState(33);

  return (
    <div className={`w-full max-w-[380px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="relative flex h-[196px] items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--elevated)]">
        <motion.div
          animate={playing && !reduceMotion ? { rotate: 360 } : { rotate: 0 }}
          transition={
            playing && !reduceMotion
              ? { duration: rpm === 45 ? 1.8 : 2.8, repeat: Infinity, ease: 'linear' }
              : { duration: 0.4 }
          }
          className="relative flex h-36 w-36 items-center justify-center rounded-full bg-[#0A0A0A] shadow-xl"
          style={{
            backgroundImage:
              'repeating-radial-gradient(circle, #0A0A0A 0px, #0A0A0A 4px, #1F1F1F 5px, #0A0A0A 6px)',
          }}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0071EB] text-[10px] font-semibold text-white">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0A0A0A]" />
          </div>
        </motion.div>

        {/* Tonearm */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: playing ? 24 : -6 }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 200, damping: 24 }}
          style={{ transformOrigin: 'top center' }}
          className="absolute right-8 top-4 h-24 w-1.5 rounded-full bg-[var(--text-primary)]"
        >
          <span className="absolute -bottom-1 -left-1 h-3 w-3.5 rounded-sm bg-[var(--component-accent)]" />
        </motion.div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Sunbeam Lofi</p>
          <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">Side A, {rpm} RPM</p>
        </div>
        <div className="flex items-center gap-1.5">
          {[33, 45].map((speed) => (
            <button
              key={speed}
              type="button"
              aria-pressed={rpm === speed}
              onClick={() => setRpm(speed)}
              className={`rounded-lg px-2 py-1 font-mono text-[11px] font-semibold ${
                rpm === speed ? 'bg-[var(--sunken)] text-[var(--component-accent)]' : 'text-[var(--text-subtle)]'
              } ${FOCUS}`}
            >
              {speed}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause record' : 'Play record'}
            className={`ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-white ${FOCUS}`}
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
