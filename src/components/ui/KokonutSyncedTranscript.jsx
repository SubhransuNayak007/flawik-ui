import React, { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';

const LINES = [
  { t: '0:00', text: 'Welcome to the quiet reading room.' },
  { t: '0:04', text: 'Every glass control bends the grid behind it.' },
  { t: '0:08', text: 'Miso supervises the east windowsill shelf.' },
  { t: '0:12', text: 'Tap any line to seek directly.' },
];

/**
 * KokonutSyncedTranscript — audio transcript player highlighting the
 * active cue automatically with click-to-seek navigation.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutSyncedTranscript({ className = '' }) {
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(1);

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % LINES.length), 2200);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <div className={`w-full max-w-[350px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">Library note</span>
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3 py-1 text-[11.5px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {playing ? <Pause className="h-3 w-3" aria-hidden="true" /> : <Play className="h-3 w-3" aria-hidden="true" />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="space-y-1.5">
        {LINES.map((line, i) => {
          const isOn = active === i;
          return (
            <button
              key={line.t}
              type="button"
              onClick={() => setActive(i)}
              className={`flex w-full cursor-pointer items-baseline gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                isOn ? 'bg-[var(--sunken)]' : 'hover:bg-[var(--sunken)]/60'
              }`}
            >
              <span className={`text-[11px] font-semibold tabular-nums ${isOn ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-subtle)]'}`}>
                {line.t}
              </span>
              <span className={`text-[12.5px] leading-snug ${isOn ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>
                {line.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
