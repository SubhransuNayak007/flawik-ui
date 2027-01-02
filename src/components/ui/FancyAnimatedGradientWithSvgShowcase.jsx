import React, { useState } from 'react';
import FancyAnimatedGradientWithSvg from './FancyAnimatedGradientWithSvg';

const MODES = [
  {
    id: 'monochrome',
    label: 'Monochrome',
    colors: ['var(--neutral-400, #a3a3a3)', 'var(--neutral-300, #d4d4d4)', 'var(--neutral-500, #737373)'],
  },
  {
    id: 'accent',
    label: 'Blue accent',
    colors: ['var(--neutral-300, #d4d4d4)', 'var(--component-accent, #007aff)', 'var(--neutral-400, #a3a3a3)'],
  },
];

export default function FancyAnimatedGradientWithSvgShowcase() {
  const [mode, setMode] = useState('accent');
  const [blur, setBlur] = useState('medium');
  const current = MODES.find((m) => m.id === mode) || MODES[0];

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-4 px-4">
      <div className="relative flex h-[240px] w-full flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6">
        <FancyAnimatedGradientWithSvg colors={current.colors} blur={blur} speed={6} />
        <div className="relative z-10 flex items-center justify-between text-[12px] text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">Flawik Reading Room</span>
          <span>Ambient SVG Mesh</span>
        </div>
        <div className="relative z-10 max-w-[320px]">
          <p className="text-[22px] font-semibold leading-tight tracking-[-0.02em] text-[var(--text-primary)]">
            Soft monochrome light for quiet cat naps
          </p>
          <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
            Drifting SVG circles layered behind a single CSS blur pass.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {MODES.map((m) => {
            const active = m.id === mode;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                  active
                    ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {['light', 'medium', 'heavy'].map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBlur(b)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[12px] capitalize transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                blur === b
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
