import React, { useEffect, useState } from 'react';

/**
 * TypingAnimation — crisp typewriter reveal with blinking cursor bar.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function TypingAnimation({ text = 'Quietly purring…', speed = 58, className = '' }) {
  const [shown, setShown] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? text.length
      : 0
  );

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= text.length) window.clearInterval(id);
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{text.slice(0, shown)}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1.05em] w-[2px] bg-[var(--component-accent,#007aff)] animate-pulse motion-reduce:animate-none"
      />
    </span>
  );
}
