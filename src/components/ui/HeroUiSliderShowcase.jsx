import React, { useState } from "react";
import HeroUiSlider from "./HeroUiSlider";

export default function HeroUiSliderShowcase() {
  const [volume, setVolume] = useState(65);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <HeroUiSlider value={volume} onChange={setVolume} minValue={0} maxValue={100} step={5}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Purr volume
            </span>
            <HeroUiSlider.Output>{volume}%</HeroUiSlider.Output>
          </div>
          <HeroUiSlider.Track aria-label="Purr volume" />
        </HeroUiSlider>
      </div>
    </div>
  );
}
