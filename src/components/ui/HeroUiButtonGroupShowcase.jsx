import React, { useState } from "react";
import HeroUiButton from "./HeroUiButton";
import HeroUiButtonGroup from "./HeroUiButtonGroup";

const MODES = ["Compact", "Default", "Roomy"];

export default function HeroUiButtonGroupShowcase() {
  const [active, setActive] = useState("Default");

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-3">
        <HeroUiButtonGroup variant="secondary">
          {MODES.map((m) => (
            <HeroUiButton
              key={m}
              variant={active === m ? "primary" : "secondary"}
              onPress={() => setActive(m)}
            >
              {m}
            </HeroUiButton>
          ))}
        </HeroUiButtonGroup>
        <span className="text-xs text-[var(--text-subtle)]">Spacing: {active}</span>
      </div>
    </div>
  );
}
