import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, Pause, SkipForward } from 'lucide-react';

const TRACKS = [
  { title: 'Rain on the Sill', artist: 'Miso Sessions' },
  { title: 'Quiet Carpet', artist: 'Nori Beats' },
  { title: '4 PM Patrol', artist: 'Tabby Tape' },
];

/**
 * NowPlaying — compact audio pill with animated equalizer bars and track controls.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function NowPlaying({ className = '' }) {
  const [playing, setPlaying] = useState(true);
  const [idx, setIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const track = TRACKS[idx];

  return (
    <div className={`flex w-full items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-sm ${className}`}>
      <div className="flex h-10 w-10 shrink-0 items-end justify-center gap-[3px] rounded-xl bg-[var(--sunken)] pb-2.5">
        {[0.5, 0.9, 0.65].map((h, i) => (
          <motion.span
            key={i}
            animate={playing && !reduceMotion ? { scaleY: [0.35, 1, 0.45] } : { scaleY: h }}
            transition={{ repeat: Infinity, duration: 0.8 + i * 0.16, ease: 'easeInOut' }}
            className="h-4 w-[3px] origin-bottom rounded-full bg-[var(--component-accent)]"
          />
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-semibold text-[var(--text-primary)]">{track.title}</p>
        <p className="truncate text-[11px] text-[var(--text-secondary)]">{track.artist}</p>
      </div>
      <button
        type="button"
        aria-label={playing ? 'Pause' : 'Play'}
        onClick={() => setPlaying((p) => !p)}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-white focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        {playing ? <Pause className="h-3.5 w-3.5" aria-hidden="true" /> : <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />}
      </button>
      <button
        type="button"
        aria-label="Next track"
        onClick={() => setIdx((i) => (i + 1) % TRACKS.length)}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--sunken)] text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
