import React, { useState } from "react";
import HeroUiProgressCircle from "./HeroUiProgressCircle";

export default function HeroUiProgressCircleShowcase() {
  const [value, setValue] = useState(72);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-4">
        <div className="flex items-center gap-6">
          <HeroUiProgressCircle value={value} size="lg" aria-label="Purr level">
            <HeroUiProgressCircle.Track>
              <HeroUiProgressCircle.TrackCircle />
              <HeroUiProgressCircle.FillCircle />
            </HeroUiProgressCircle.Track>
          </HeroUiProgressCircle>

          <HeroUiProgressCircle isIndeterminate size="md" aria-label="Checking shelves">
            <HeroUiProgressCircle.Track>
              <HeroUiProgressCircle.TrackCircle />
              <HeroUiProgressCircle.FillCircle />
            </HeroUiProgressCircle.Track>
          </HeroUiProgressCircle>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label="Adjust circular progress"
          className="w-40 accent-[var(--component-accent,#007AFF)]"
        />
        <span className="text-xs font-semibold text-[var(--text-subtle)] tabular-nums">
          {value}% complete
        </span>
      </div>
    </div>
  );
}
