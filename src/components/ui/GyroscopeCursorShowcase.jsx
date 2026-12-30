import React, { useCallback, useState } from 'react';
import { Compass } from 'lucide-react';
import GyroscopeCursor from './GyroscopeCursor';

export default function GyroscopeCursorShowcase() {
  const [showAngle, setShowAngle] = useState(true);
  const [accentTip, setAccentTip] = useState(true);
  const [heading, setHeading] = useState(0);
  const [speed, setSpeed] = useState(0);

  const handleHeading = useCallback((deg, spd) => {
    setHeading(deg);
    setSpeed(Math.round(spd));
  }, []);

  return (
    <div className="flex w-full max-w-[540px] flex-col gap-3 px-4 py-4">
      <GyroscopeCursor
        showAngle={showAngle}
        accentTip={accentTip}
        onHeadingChange={handleHeading}
        className="flex h-[260px] w-full flex-col items-center justify-center gap-3 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6 text-center select-none"
      >
        {/* Subtle concentric polar compass rings */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 240"
          className="pointer-events-none absolute inset-0 m-auto h-[220px] w-[220px] text-[var(--border)]"
          fill="none"
        >
          <circle cx="120" cy="120" r="108" stroke="currentColor" strokeDasharray="3 5" />
          <circle cx="120" cy="120" r="72" stroke="currentColor" />
          <circle cx="120" cy="120" r="36" stroke="currentColor" strokeOpacity="0.65" />
          <line x1="120" y1="6" x2="120" y2="234" stroke="currentColor" strokeOpacity="0.45" />
          <line x1="6" y1="120" x2="234" y2="120" stroke="currentColor" strokeOpacity="0.45" />
        </svg>

        <div className="relative z-10 flex flex-col items-center gap-1.5">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--elevated)]">
            <Compass
              className="h-4 w-4 text-[var(--component-accent,#007aff)]"
              style={{ transform: `rotate(${heading}deg)` }}
              aria-hidden="true"
            />
          </div>
          <p className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
            Whiskers compass floor
          </p>
          <p className="max-w-[260px] text-[12.5px] leading-[1.5] text-[var(--text-secondary)]">
            Move across the floor to steer the arrow along your velocity vector.
          </p>
          <div className="mt-1 flex items-center gap-2 font-mono text-[11.5px] tabular-nums text-[var(--text-subtle)]">
            <span className="rounded-md border border-[var(--border)] bg-[var(--elevated)] px-2 py-0.5 text-[var(--text-primary)]">
              {String(heading).padStart(3, '0')}°
            </span>
            <span className="rounded-md border border-[var(--border)] bg-[var(--elevated)] px-2 py-0.5">
              {speed} px/f
            </span>
          </div>
        </div>
      </GyroscopeCursor>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setShowAngle((v) => !v)}
          aria-pressed={showAngle}
          className={`inline-flex min-h-[34px] cursor-pointer items-center rounded-full border px-3.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
            showAngle
              ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Bearing readout
        </button>
        <button
          type="button"
          onClick={() => setAccentTip((v) => !v)}
          aria-pressed={accentTip}
          className={`inline-flex min-h-[34px] cursor-pointer items-center rounded-full border px-3.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
            accentTip
              ? 'border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] text-white'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          Accent tip
        </button>
      </div>
    </div>
  );
}
