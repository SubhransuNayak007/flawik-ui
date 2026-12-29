import React, { useEffect, useRef, useState } from 'react';

const COLS = 12;
const ROWS = 6;
const TOTAL = COLS * ROWS;

/**
 * Interactive grid of blocks that illuminate on pointer pass and softly fade out.
 */
export default function DotGridBlocks({ className = '' }) {
  const [activeSet, setActiveSet] = useState(() => new Map());
  const timersRef = useRef(new Map());

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers.clear();
    };
  }, []);

  const ignite = (index) => {
    setActiveSet((prev) => {
      const next = new Map(prev);
      next.set(index, Date.now());
      return next;
    });
    const prevTimer = timersRef.current.get(index);
    if (prevTimer) window.clearTimeout(prevTimer);
    const id = window.setTimeout(() => {
      timersRef.current.delete(index);
      setActiveSet((prev) => {
        const stamp = prev.get(index);
        if (!stamp || Date.now() - stamp < 540) return prev;
        const next = new Map(prev);
        next.delete(index);
        return next;
      });
    }, 560);
    timersRef.current.set(index, id);
  };

  return (
    <div
      className={`grid w-full max-w-[460px] gap-1.5 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.2)] ${className}`}
      style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
      aria-label="Interactive grid blocks"
    >
      {Array.from({ length: TOTAL }, (_, i) => {
        const lit = activeSet.has(i);
        return (
          <div
            key={i}
            onPointerEnter={() => ignite(i)}
            className="aspect-square rounded-[6px] border transition-[background-color,border-color,transform] duration-500 ease-out motion-reduce:transition-none"
            style={{
              backgroundColor: lit ? 'var(--component-accent,#007aff)' : 'var(--elevated)',
              borderColor: lit ? 'var(--component-accent,#007aff)' : 'var(--border)',
              transform: lit ? 'scale(0.92)' : 'scale(1)',
            }}
          />
        );
      })}
    </div>
  );
}
