import React, { useRef, useState } from 'react';
import FancyTextHighlighter from './FancyTextHighlighter';

export default function FancyTextHighlighterShowcase() {
  const ref = useRef(null);
  const [direction, setDirection] = useState('ltr');
  const [active, setActive] = useState(false);

  const toggle = () => {
    if (active) {
      ref.current?.reset();
      setActive(false);
    } else {
      ref.current?.animate(direction);
      setActive(true);
    }
  };

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[160px] w-full flex-col items-center justify-center gap-2 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 text-center">
        <p className="text-[18px] leading-relaxed text-[var(--text-primary)]">
          Hover over{' '}
          <FancyTextHighlighter
            triggerType="hover"
            direction={direction}
            className="cursor-pointer font-semibold"
          >
            moon cat notes
          </FancyTextHighlighter>{' '}
          or toggle{' '}
          <FancyTextHighlighter
            ref={ref}
            triggerType="ref"
            direction={direction}
            className="font-semibold"
          >
            studio archive
          </FancyTextHighlighter>
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {['ltr', 'rtl', 'ttb', 'btt'].map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => setDirection(dir)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[12px] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                direction === dir
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {dir}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={toggle}
          className="cursor-pointer rounded-xl bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          {active ? 'Reset highlight' : 'Highlight archive'}
        </button>
      </div>
    </div>
  );
}
