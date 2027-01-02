import React, { useState } from 'react';
import PhoneFrame from './PhoneFrame';

/**
 * Interactive twin for nikstar/VariableBlur (SwiftUI):
 * smooth progressive gradient Gaussian blur overlay with direction, radius, and offset controls.
 */
export default function VariableBlurTwin({ platform = 'ios', dark = false }) {
  const [direction, setDirection] = useState('bottom');
  const [radius, setRadius] = useState(18);
  const [offset, setOffset] = useState(0.2);

  const maskGradient =
    direction === 'top'
      ? `linear-gradient(to bottom, black ${Math.round(offset * 40)}%, transparent 100%)`
      : `linear-gradient(to top, black ${Math.round(offset * 40)}%, transparent 100%)`;

  return (
    <PhoneFrame platform={platform} dark={dark} title="VariableBlur">
      <div className="relative flex h-full flex-col overflow-hidden px-3.5 pb-3 pt-1">
        {/* High-contrast striped backdrop content so progressive blur reads crisply */}
        <div className="relative flex-1 overflow-hidden rounded-[22px] border border-[var(--m-border)]">
          <div className="grid h-full grid-cols-2 gap-2 p-2.5">
            {['01', '02', '03', '04', '05', '06', '07', '08'].map((n, idx) => (
              <div
                key={n}
                className="flex flex-col justify-between rounded-xl p-2.5"
                style={{
                  backgroundColor:
                    idx % 3 === 0
                      ? 'var(--m-accent-fill)'
                      : dark
                        ? 'var(--neutral-800)'
                        : 'var(--neutral-200)',
                  color: idx % 3 === 0 ? 'var(--neutral-0)' : 'var(--m-text)',
                }}
              >
                <span className="text-[10px] opacity-80">Tile</span>
                <span className="text-[18px] font-semibold tabular-nums leading-none">{n}</span>
              </div>
            ))}
          </div>

          {/* Progressive gradient Gaussian blur overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 h-[62%]"
            style={{
              [direction === 'top' ? 'top' : 'bottom']: 0,
              backdropFilter: `blur(${radius}px)`,
              WebkitBackdropFilter: `blur(${radius}px)`,
              maskImage: maskGradient,
              WebkitMaskImage: maskGradient,
            }}
          />

          <div
            className={`absolute inset-x-3 flex items-center justify-between text-[11px] font-semibold ${
              direction === 'top' ? 'top-2.5' : 'bottom-2.5'
            }`}
          >
            <span>Progressive mask</span>
            <span className="tabular-nums opacity-80">{radius}px</span>
          </div>
        </div>

        {/* Live controls */}
        <div className="mt-2.5 flex flex-col gap-2 rounded-2xl border border-[var(--m-border)] bg-[var(--m-surface)] p-2.5 text-[11px]">
          <div className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--m-border)] bg-[var(--m-bg)] p-0.5">
            {[
              { id: 'top', label: 'Top blur' },
              { id: 'bottom', label: 'Bottom blur' },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDirection(d.id)}
                className="cursor-pointer rounded-lg py-1 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
                style={{
                  backgroundColor: direction === d.id ? 'var(--m-accent-fill)' : 'transparent',
                  color: direction === d.id ? 'var(--neutral-0)' : 'var(--m-muted)',
                }}
              >
                {d.label}
              </button>
            ))}
          </div>
          <label className="flex items-center justify-between gap-2">
            <span className="text-[var(--m-muted)]">Radius</span>
            <input
              type="range"
              min={2}
              max={32}
              value={radius}
              onChange={(e) => setRadius(Number(e.target.value))}
              className="flex-1 cursor-pointer accent-[var(--component-accent)]"
            />
            <span className="w-8 text-right font-mono tabular-nums">{radius}</span>
          </label>
          <label className="flex items-center justify-between gap-2">
            <span className="text-[var(--m-muted)]">Offset</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={offset}
              onChange={(e) => setOffset(Number(e.target.value))}
              className="flex-1 cursor-pointer accent-[var(--component-accent)]"
            />
            <span className="w-8 text-right font-mono tabular-nums">{offset.toFixed(2)}</span>
          </label>
        </div>
      </div>
    </PhoneFrame>
  );
}
