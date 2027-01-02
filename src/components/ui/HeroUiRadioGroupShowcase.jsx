import React, { useState } from "react";
import HeroUiLabel from "./HeroUiLabel";
import HeroUiRadio from "./HeroUiRadio";
import HeroUiRadioGroup from "./HeroUiRadioGroup";

export default function HeroUiRadioGroupShowcase() {
  const [size, setSize] = useState("md");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <HeroUiLabel className="block">Component preview size</HeroUiLabel>
        <HeroUiRadioGroup
          name="preview-size"
          value={size}
          onChange={setSize}
          aria-label="Component preview size"
        >
          <HeroUiRadio value="sm">
            <HeroUiRadio.Content>
              <HeroUiRadio.Control>
                <HeroUiRadio.Indicator />
              </HeroUiRadio.Control>
              <span>Compact card</span>
            </HeroUiRadio.Content>
          </HeroUiRadio>
          <HeroUiRadio value="md">
            <HeroUiRadio.Content>
              <HeroUiRadio.Control>
                <HeroUiRadio.Indicator />
              </HeroUiRadio.Control>
              <span>Standard canvas</span>
            </HeroUiRadio.Content>
          </HeroUiRadio>
          <HeroUiRadio value="lg">
            <HeroUiRadio.Content>
              <HeroUiRadio.Control>
                <HeroUiRadio.Indicator />
              </HeroUiRadio.Control>
              <span>Wide reading view</span>
            </HeroUiRadio.Content>
          </HeroUiRadio>
        </HeroUiRadioGroup>
        <p className="text-xs text-[var(--text-subtle)]">Selected: {size}</p>
      </div>
    </div>
  );
}
