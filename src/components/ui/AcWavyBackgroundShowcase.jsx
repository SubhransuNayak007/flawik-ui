import React, { useState } from 'react';
import AcWavyBackground from './AcWavyBackground';

export default function AcWavyBackgroundShowcase() {
  const [speed, setSpeed] = useState('slow');

  return (
    <div className="flex w-full flex-col items-center gap-4 p-4">
      <AcWavyBackground speed={speed} className="min-h-[220px]">
        <div className="mx-auto max-w-xs space-y-1.5 rounded-xl border border-[var(--border)] bg-[var(--elevated)]/85 px-4 py-3 backdrop-blur-sm">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">
            Harmonic Waves
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Layered sine ribbons drifting softly behind Whiskers&apos; purr telemetry.
          </p>
        </div>
      </AcWavyBackground>
      <button
        type="button"
        onClick={() => setSpeed((s) => (s === 'slow' ? 'fast' : 'slow'))}
        className="rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Speed: {speed === 'slow' ? 'Slow' : 'Fast'}
      </button>
    </div>
  );
}
