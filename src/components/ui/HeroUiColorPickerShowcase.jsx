import React, { useState } from "react";
import HeroUiColorPicker from "./HeroUiColorPicker";
import HeroUiColorArea from "./HeroUiColorArea";
import HeroUiColorSlider from "./HeroUiColorSlider";

export default function HeroUiColorPickerShowcase() {
  const [pos, setPos] = useState({ x: 0.7, y: 0.3 });
  const [alpha, setAlpha] = useState(85);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiColorPicker defaultOpen>
        <HeroUiColorPicker.Trigger>
          <span
            className="h-4 w-4 rounded-full border border-[var(--border)]"
            style={{
              backgroundColor: "var(--component-accent, #007AFF)",
              opacity: alpha / 100,
            }}
            aria-hidden="true"
          />
          <span>Accent tone</span>
        </HeroUiColorPicker.Trigger>
        <HeroUiColorPicker.Popover className="space-y-3">
          <HeroUiColorArea value={pos} onChange={setPos} className="h-36 w-52">
            <HeroUiColorArea.Thumb />
          </HeroUiColorArea>
          <HeroUiColorSlider channel="alpha" value={alpha} onChange={setAlpha}>
            <HeroUiColorSlider.Track>
              <HeroUiColorSlider.Thumb />
            </HeroUiColorSlider.Track>
          </HeroUiColorSlider>
        </HeroUiColorPicker.Popover>
      </HeroUiColorPicker>
    </div>
  );
}
