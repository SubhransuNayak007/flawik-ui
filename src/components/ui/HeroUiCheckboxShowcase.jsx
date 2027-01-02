import React, { useState } from "react";
import HeroUiCheckbox from "./HeroUiCheckbox";

export default function HeroUiCheckboxShowcase() {
  const [checked, setChecked] = useState(true);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col gap-3">
        <HeroUiCheckbox isSelected={checked} onChange={setChecked}>
          <HeroUiCheckbox.Content>
            <HeroUiCheckbox.Control />
            <span>Leave the window latch open for Whiskers</span>
          </HeroUiCheckbox.Content>
        </HeroUiCheckbox>
        <HeroUiCheckbox isIndeterminate>
          <HeroUiCheckbox.Content>
            <HeroUiCheckbox.Control />
            <span>Partial brush session completed</span>
          </HeroUiCheckbox.Content>
        </HeroUiCheckbox>
      </div>
    </div>
  );
}
