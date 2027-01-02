import React, { useState } from "react";
import HeroUiColorField from "./HeroUiColorField";
import HeroUiColorInputGroup from "./HeroUiColorInputGroup";

export default function HeroUiColorFieldShowcase() {
  const [hex, setHex] = useState("#007AFF");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiColorField
        label="Accent swatch"
        description="Use a neutral grey or the library blue."
      >
        <HeroUiColorInputGroup fullWidth>
          <HeroUiColorInputGroup.Prefix>
            <span
              className="h-4 w-4 rounded border border-[var(--border)]"
              style={{ backgroundColor: "var(--component-accent, #007AFF)" }}
              aria-hidden="true"
            />
          </HeroUiColorInputGroup.Prefix>
          <HeroUiColorInputGroup.Input
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            aria-label="Color hex value"
          />
        </HeroUiColorInputGroup>
      </HeroUiColorField>
    </div>
  );
}
