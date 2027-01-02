import React, { useState } from "react";
import HeroUiColorSlider from "./HeroUiColorSlider";

export default function HeroUiColorSliderShowcase() {
  const [lightness, setLightness] = useState(55);
  const [alpha, setAlpha] = useState(80);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="space-y-4">
        <HeroUiColorSlider channel="lightness" value={lightness} onChange={setLightness}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-primary)]">Lightness</span>
            <HeroUiColorSlider.Output />
          </div>
          <HeroUiColorSlider.Track>
            <HeroUiColorSlider.Thumb />
          </HeroUiColorSlider.Track>
        </HeroUiColorSlider>

        <HeroUiColorSlider channel="alpha" value={alpha} onChange={setAlpha}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-primary)]">Opacity</span>
            <HeroUiColorSlider.Output />
          </div>
          <HeroUiColorSlider.Track>
            <HeroUiColorSlider.Thumb />
          </HeroUiColorSlider.Track>
        </HeroUiColorSlider>
      </div>
    </div>
  );
}
