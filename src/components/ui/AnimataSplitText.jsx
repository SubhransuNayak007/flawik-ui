import React, { useRef, useState } from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

/**
 * AnimataSplitText — horizontal-split display letters whose top and bottom halves part around the hovered glyph.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSplitText({ text = 'FLAWIK', className = '' }) {
  const [activeIndex, setIndex] = useState();
  const timer = useRef(undefined);

  const letterClassName =
    'inline h-1/2 select-none overflow-y-hidden leading-none transition-transform duration-300 ease-out whitespace-pre motion-reduce:transition-none motion-reduce:translate-y-0';

  return (
    <div
      className={cn(
        'relative mx-auto text-5xl font-semibold uppercase tracking-tight text-[var(--text-primary)] md:text-6xl',
        className,
      )}
    >
      <div className="invisible leading-none">{text}</div>
      <div className="absolute top-0 flex h-full">
        {text.split('').map((letter, index) => (
          <div
            onMouseEnter={() => {
              if (timer.current) clearTimeout(timer.current);
              setIndex(index);
            }}
            onMouseLeave={() => {
              timer.current = setTimeout(() => {
                setIndex(undefined);
              }, 40);
            }}
            key={`${letter}-${index}`}
            className="relative inline-flex h-full cursor-pointer flex-col leading-none"
            aria-hidden="true"
          >
            <span
              className={cn(
                letterClassName,
                index === activeIndex && '-translate-y-4 text-[var(--component-accent)]',
                activeIndex !== undefined &&
                  (index === activeIndex - 1 || index === activeIndex + 1) &&
                  '-translate-y-2',
                activeIndex !== undefined &&
                  (index === activeIndex - 2 || index === activeIndex + 2) &&
                  '-translate-y-1',
              )}
            >
              {letter}
            </span>
            <span
              className={cn(
                letterClassName,
                index === activeIndex && 'translate-y-4 text-[var(--component-accent)]',
                activeIndex !== undefined &&
                  (index === activeIndex - 1 || index === activeIndex + 1) &&
                  'translate-y-2',
                activeIndex !== undefined &&
                  (index === activeIndex - 2 || index === activeIndex + 2) &&
                  'translate-y-1',
              )}
            >
              <span className="absolute -translate-y-1/2 leading-none">{letter}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
