import React, { useMemo } from 'react';

const DEFAULT_WORDS = ['quiet', 'curious', 'gentle', 'playful', 'quiet'];

const FLIP_CSS = `
@keyframes animata-flip-words {
  0%, 18% { transform: translateY(0%); }
  25%, 43% { transform: translateY(-100%); }
  50%, 68% { transform: translateY(-200%); }
  75%, 93% { transform: translateY(-300%); }
  100% { transform: translateY(-400%); }
}
.animata-flip-words {
  animation: animata-flip-words 7s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
@media (prefers-reduced-motion: reduce) {
  .animata-flip-words {
    animation: none;
  }
}
`;

/**
 * AnimataTextFlip — vertical slot-roller headline that cycles through rotating adjectives.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataTextFlip({
  prefix = 'Reading is',
  words = DEFAULT_WORDS,
}) {
  const list = useMemo(() => (words.length >= 2 ? words : DEFAULT_WORDS), [words]);

  return (
    <>
      <style>{FLIP_CSS}</style>
      <div className="box-content flex items-baseline gap-2.5 text-2xl font-semibold">
        <p className="text-[var(--text-primary)]">{prefix}</p>
        <div className="flex h-8 flex-col overflow-hidden leading-8 text-[var(--component-accent)]">
          {list.map((word, index) => (
            <span key={index} className="animata-flip-words block h-8 shrink-0">
              {word}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
