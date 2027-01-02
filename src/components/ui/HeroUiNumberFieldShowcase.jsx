import React, { useState } from "react";
import HeroUiLabel from "./HeroUiLabel";
import HeroUiNumberField from "./HeroUiNumberField";

export default function HeroUiNumberFieldShowcase() {
  const [treats, setTreats] = useState(3);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="space-y-2">
        <HeroUiLabel htmlFor="cat-treats-input">Daily treats</HeroUiLabel>
        <HeroUiNumberField value={treats} onChange={setTreats} minValue={0} maxValue={10}>
          <HeroUiNumberField.Group>
            <HeroUiNumberField.DecrementButton />
            <HeroUiNumberField.Input id="cat-treats-input" />
            <HeroUiNumberField.IncrementButton />
          </HeroUiNumberField.Group>
        </HeroUiNumberField>
        <p className="text-xs text-[var(--text-subtle)]">
          Allowed range: 0 to 10 treats
        </p>
      </div>
    </div>
  );
}
