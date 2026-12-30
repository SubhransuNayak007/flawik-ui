import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';

/**
 * KokonutAiMusic — compact focus audio card with animated equalizer
 * bars, play/pause button, and interactive progress scrubber.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiMusic({ className = '' }) {
  const [playing, setPlaying] = useState(true);
  const [pos, setPos] = useState(38);

  return (
    <div className={`w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">Rainy Shelf Loop</p>
          <p className="text-[11.5px] text-[var(--text-secondary)]">Ambient Library Mix</p>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? 'Pause track' : 'Play track'}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071eb)] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>

      <div className="mt-4 flex h-7 items-end justify-between gap-1" aria-hidden="true">
        {[0.5, 0.9, 0.65, 1, 0.45, 0.8, 0.6, 0.95, 0.55, 0.75, 0.4, 0.85].map((h, i) => (
          <motion.span
            key={i}
            animate={playing ? { scaleY: [0.3, h, 0.3] } : { scaleY: 0.25 }}
            transition={playing ? { duration: 1.1, repeat: Infinity, delay: i * 0.08, ease: 'easeInOut' } : { duration: 0.2 }}
            className="h-full flex-1 origin-bottom rounded-full bg-[var(--component-accent,#007aff)]"
          />
        ))}
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Track position"
        className="mt-3 w-full accent-[var(--component-accent,#007aff)]"
      />
    </div>
  );
}
