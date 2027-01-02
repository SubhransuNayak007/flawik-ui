import * as React from "react";
import { Slider } from "./ShadcnSlider";

export default function ShadcnSliderShowcase() {
  const [purr, setPurr] = React.useState([42]);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-xs flex-col gap-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-[var(--text-primary,#0A0A0A)]">
            Purr volume
          </span>
          <span className="tabular-nums text-[var(--text-secondary,#525252)]">
            {purr[0]}%
          </span>
        </div>
        <Slider
          value={purr}
          onValueChange={setPurr}
          max={100}
          step={1}
          aria-label="Purr volume"
        />
      </div>
    </div>
  );
}
