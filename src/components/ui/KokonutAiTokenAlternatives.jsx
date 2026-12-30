import React, { useState } from 'react';

const TOKENS = [
  { word: 'The', alts: [['The', 94], ['One', 4], ['A', 2]] },
  { word: 'sleepy', alts: [['sleepy', 62], ['curious', 24], ['quiet', 14]] },
  { word: 'tabby', alts: [['tabby', 58], ['calico', 27], ['kitten', 15]] },
  { word: 'claimed', alts: [['claimed', 71], ['found', 19], ['chose', 10]] },
  { word: 'the', alts: [['the', 96], ['that', 3], ['this', 1]] },
  { word: 'sunbeam.', alts: [['sunbeam.', 64], ['windowsill.', 25], ['bench.', 11]] },
];

/**
 * KokonutAiTokenAlternatives — clickable token probability inspector
 * displaying top-k model candidates inline.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiTokenAlternatives({ className = '' }) {
  const [selected, setSelected] = useState(1);
  const [chosen, setChosen] = useState(() => TOKENS.map((t) => t.word));

  const current = TOKENS[selected];

  return (
    <div className={`w-full max-w-[350px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <p className="text-[11.5px] font-semibold text-[var(--text-secondary)]">Click a token to inspect probabilities</p>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {TOKENS.map((t, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setSelected(i)}
            aria-pressed={selected === i}
            className={`cursor-pointer rounded-lg px-2 py-1 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              selected === i
                ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                : 'bg-[var(--sunken)] text-[var(--text-primary)] hover:bg-[var(--border)]'
            }`}
          >
            {chosen[i]}
          </button>
        ))}
      </div>

      <div className="mt-3.5 space-y-2 border-t border-[var(--border)] pt-3">
        {current.alts.map(([alt, prob]) => {
          const isPicked = chosen[selected] === alt;
          return (
            <button
              key={alt}
              type="button"
              onClick={() => setChosen((prev) => prev.map((w, idx) => (idx === selected ? alt : w)))}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-1.5 py-1 text-left hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
            >
              <span className={`w-24 truncate text-[12px] font-semibold ${isPicked ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-primary)]'}`}>
                {alt}
              </span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--sunken)]">
                <span
                  className="block h-full origin-left rounded-full bg-[var(--component-accent,#007aff)]"
                  style={{ width: `${prob}%`, opacity: isPicked ? 1 : 0.45 }}
                />
              </span>
              <span className="w-9 text-right text-[11px] font-semibold tabular-nums text-[var(--text-secondary)]">
                {prob}%
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
