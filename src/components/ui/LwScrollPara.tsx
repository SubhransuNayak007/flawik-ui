// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';

const LINES = [
  'Copy source directly into your app.',
  'Style every token in pure grey and blue.',
  'Respect reduced motion at every layer.',
  'Ship components you completely own.',
];

export function ScrollPara() {
  const [progress, setProgress] = useState(0.65);

  return (
    <div className="w-full max-w-[400px] space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="space-y-1.5">
        {LINES.map((line, i) => {
          const threshold = (i + 0.3) / LINES.length;
          const opacity = Math.max(0.18, Math.min(1, (progress - threshold + 0.35) * 3));
          return (
            <p
              key={line}
              className="text-[16px] font-semibold leading-snug text-[var(--text-primary)] transition-opacity"
              style={{ opacity }}
            >
              {line}
            </p>
          );
        })}
      </div>
      <input
        type="range"
        min={0}
        max={1}
        step={0.02}
        value={progress}
        aria-label="Reveal progress"
        onChange={(e) => setProgress(Number(e.target.value))}
        className="w-full accent-[#007aff]"
      />
    </div>
  );
}

export default ScrollPara;
