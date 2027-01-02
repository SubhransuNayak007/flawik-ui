import React, { useRef, useState } from 'react';
import FancyBasicNumberTicker from './FancyBasicNumberTicker';

const TARGETS = [42, 128, 1024];

export default function FancyBasicNumberTickerShowcase() {
  const tickerRef = useRef(null);
  const [target, setTarget] = useState(128);

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[160px] w-full flex-col items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <span className="text-[12px] font-semibold text-[var(--text-secondary)]">
          Cats catalogued
        </span>
        <FancyBasicNumberTicker
          ref={tickerRef}
          from={0}
          target={target}
          className="mt-1 text-[48px] font-semibold leading-none tracking-[-0.03em] text-[var(--text-primary)]"
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {TARGETS.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setTarget(val)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                target === val
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {val}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => tickerRef.current?.startAnimation()}
          className="cursor-pointer rounded-xl bg-[var(--component-accent-fill,#0071eb)] px-3.5 py-1.5 text-[12px] font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Replay
        </button>
      </div>
    </div>
  );
}
