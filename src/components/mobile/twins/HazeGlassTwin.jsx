import React, { useState } from 'react';
import { Layers, Sliders } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

/**
 * Interactive twin for chrisbanes/haze (Jetpack Compose / KMP):
 * real-time background blur, tint alpha, and progressive refraction surface.
 */
export default function HazeGlassTwin({ platform = 'android', dark = false }) {
  const [blur, setBlur] = useState(16);
  const [progressive, setProgressive] = useState(true);
  const isIos = platform === 'ios';

  return (
    <PhoneFrame platform={platform} dark={dark} title="Haze">
      <div className="relative flex h-full flex-col overflow-hidden px-3.5 pb-3 pt-1">
        {/* Source content layer */}
        <div className="relative flex-1 overflow-hidden rounded-[22px] border border-[var(--m-border)]">
          <div className="grid h-full grid-cols-2 gap-2 p-2.5">
            {['Haze 01', 'Haze 02', 'Haze 03', 'Haze 04', 'Haze 05', 'Haze 06'].map((label, i) => (
              <div
                key={label}
                className="flex flex-col justify-between rounded-2xl p-3"
                style={{
                  backgroundColor:
                    i % 2 === 0
                      ? 'var(--m-accent-fill)'
                      : dark
                        ? 'var(--neutral-800)'
                        : 'var(--neutral-300)',
                  color: i % 2 === 0 ? 'var(--neutral-0)' : 'var(--m-text)',
                }}
              >
                <Layers className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                <span className="text-[11px] font-semibold">{label}</span>
              </div>
            ))}
          </div>

          {/* Real-time Haze glass overlay */}
          <div
            className={`absolute inset-x-2.5 bottom-2.5 border p-3 ${
              isIos ? 'rounded-[22px]' : 'rounded-[18px]'
            }`}
            style={{
              backgroundColor: dark ? 'rgba(18,18,18,0.58)' : 'rgba(255,255,255,0.62)',
              borderColor: dark ? 'var(--neutral-700)' : 'var(--neutral-200)',
              backdropFilter: `blur(${blur}px) saturate(1.35)`,
              WebkitBackdropFilter: `blur(${blur}px) saturate(1.35)`,
              maskImage: progressive ? 'linear-gradient(to top, black 72%, transparent 100%)' : 'none',
              WebkitMaskImage: progressive ? 'linear-gradient(to top, black 72%, transparent 100%)' : 'none',
            }}
          >
            <div className="flex items-center justify-between text-[11.5px] font-semibold">
              <span className="flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5" style={{ color: 'var(--m-accent)' }} aria-hidden="true" />
                HazeEffect surface
              </span>
              <span className="text-[10.5px] tabular-nums">{blur}dp</span>
            </div>
            <p className="mt-1 text-[10.5px] text-[var(--m-muted)]">
              {progressive ? 'Progressive gradient mask active' : 'Uniform blur active'}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="mt-2.5 flex items-center justify-between gap-2 rounded-2xl border border-[var(--m-border)] bg-[var(--m-surface)] px-3 py-2 text-[11px]">
          <input
            type="range"
            min={0}
            max={28}
            value={blur}
            onChange={(e) => setBlur(Number(e.target.value))}
            aria-label="Haze blur radius"
            className="flex-1 cursor-pointer accent-[var(--component-accent)]"
          />
          <button
            type="button"
            onClick={() => setProgressive((v) => !v)}
            className="cursor-pointer rounded-full px-2.5 py-1 font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
            style={{
              backgroundColor: progressive ? 'var(--m-accent-fill)' : 'var(--m-bg)',
              color: progressive ? 'var(--neutral-0)' : 'var(--m-text)',
            }}
          >
            {progressive ? 'Progressive' : 'Uniform'}
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
