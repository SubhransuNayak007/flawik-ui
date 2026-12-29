import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

/**
 * UndoButton — action button that flips into a timed Undo countdown pill.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function UndoButton({ label = 'Archive cat note', onUndo, className = '' }) {
  const [undoing, setUndoing] = useState(false);
  const [secs, setSecs] = useState(5);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!undoing) return undefined;
    timerRef.current = window.setInterval(() => {
      setSecs((s) => {
        if (s <= 1) {
          setUndoing(false);
          return 5;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(timerRef.current);
  }, [undoing]);

  if (undoing) {
    return (
      <button
        type="button"
        onClick={() => {
          setUndoing(false);
          setSecs(5);
          onUndo?.();
        }}
        className={`inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--component-accent,#007aff)] bg-[var(--surface)] px-5 text-[13.5px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
      >
        <RotateCcw className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
        Undo ({secs}s)
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setSecs(5);
        setUndoing(true);
      }}
      className={`h-11 cursor-pointer rounded-full bg-[var(--accent)] px-5 text-[13.5px] font-semibold text-[var(--accent-contrast)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
    >
      {label}
    </button>
  );
}
