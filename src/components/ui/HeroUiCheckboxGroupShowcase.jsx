import React, { useState } from "react";
import HeroUiCheckbox from "./HeroUiCheckbox";
import HeroUiCheckboxGroup from "./HeroUiCheckboxGroup";

const TASKS = [
  { value: "water", label: "Fresh water bowl" },
  { value: "comb", label: "Evening brush" },
  { value: "litter", label: "Scoop litter tray" },
];

export default function HeroUiCheckboxGroupShowcase() {
  const [selected, setSelected] = useState(["water", "comb"]);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="space-y-3">
        <HeroUiCheckboxGroup label="Evening cat routine" value={selected} onChange={setSelected}>
          {TASKS.map((t) => (
            <HeroUiCheckbox key={t.value} value={t.value}>
              <HeroUiCheckbox.Content>
                <HeroUiCheckbox.Control />
                <span>{t.label}</span>
              </HeroUiCheckbox.Content>
            </HeroUiCheckbox>
          ))}
        </HeroUiCheckboxGroup>
        <p className="text-xs text-[var(--text-subtle)]">
          Selected: {selected.length ? selected.join(", ") : "None"}
        </p>
      </div>
    </div>
  );
}
