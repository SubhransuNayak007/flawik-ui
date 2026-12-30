import React, { useState } from 'react';

const WORDS = 'Calm interfaces earn lasting trust every day.'.split(' ');

/**
 * MagicTextReveal — progressive word-opacity reveal driven by an accessible scrub slider.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicTextReveal() {
  const [pct, setPct] = useState(55);
  return (
    <div className="w-full max-w-[340px] space-y-4">
      <p className="text-[22px] font-semibold leading-snug tracking-[-0.02em]">
        {WORDS.map((w, i) => {
          const threshold = ((i + 1) / WORDS.length) * 100;
          const visible = pct >= threshold;
          return (
            <span key={w + i} className={`mr-1.5 inline-block transition-opacity duration-200 ${visible ? 'opacity-100 text-[var(--text-primary)]' : 'opacity-20 text-[var(--text-subtle)]'}`}>
              {w}
            </span>
          );
        })}
      </p>
      <input type="range" min={0} max={100} value={pct} aria-label="Reveal progress" onChange={(e) => setPct(Number(e.target.value))} className="w-full accent-[#007AFF]" />
    </div>
  );
}
