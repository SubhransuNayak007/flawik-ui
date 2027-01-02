import React, { useState } from "react";
import HeroUiColorInputGroup from "./HeroUiColorInputGroup";

export default function HeroUiColorInputGroupShowcase() {
  const [value, setValue] = useState("#007AFF");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiColorInputGroup>
        <HeroUiColorInputGroup.Prefix>
          <span
            className="h-4 w-4 rounded border border-[var(--border)]"
            style={{ backgroundColor: "var(--component-accent, #007AFF)" }}
            aria-hidden="true"
          />
        </HeroUiColorInputGroup.Prefix>
        <HeroUiColorInputGroup.Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Hex color"
        />
        <HeroUiColorInputGroup.Suffix>
          <span className="font-mono text-[11px]">HEX</span>
        </HeroUiColorInputGroup.Suffix>
      </HeroUiColorInputGroup>
    </div>
  );
}
