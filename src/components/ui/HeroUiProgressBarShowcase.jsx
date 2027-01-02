import React, { useState } from "react";
import HeroUiProgressBar from "./HeroUiProgressBar";

export default function HeroUiProgressBarShowcase() {
  const [value, setValue] = useState(48);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-4">
        <HeroUiProgressBar value={value} aria-label="Library import progress">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Loading cat archive
            </span>
            <HeroUiProgressBar.Output />
          </div>
          <HeroUiProgressBar.Track>
            <HeroUiProgressBar.Fill />
          </HeroUiProgressBar.Track>
        </HeroUiProgressBar>

        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label="Adjust progress"
          className="w-full accent-[var(--component-accent,#007AFF)]"
        />
      </div>
    </div>
  );
}
