import React, { useState } from "react";
import HeroUiMeter from "./HeroUiMeter";

export default function HeroUiMeterShowcase() {
  const [naps, setNaps] = useState(64);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-4">
        <HeroUiMeter value={naps} aria-label="Afternoon nap storage">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Cat shelf capacity
            </span>
            <HeroUiMeter.Output />
          </div>
          <HeroUiMeter.Track>
            <HeroUiMeter.Fill />
          </HeroUiMeter.Track>
        </HeroUiMeter>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNaps((v) => Math.max(0, v - 16))}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            -16%
          </button>
          <button
            type="button"
            onClick={() => setNaps((v) => Math.min(100, v + 16))}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            +16%
          </button>
        </div>
      </div>
    </div>
  );
}
