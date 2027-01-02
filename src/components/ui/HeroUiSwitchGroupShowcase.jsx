import React, { useState } from "react";
import HeroUiSwitch from "./HeroUiSwitch";
import HeroUiSwitchGroup from "./HeroUiSwitchGroup";

export default function HeroUiSwitchGroupShowcase() {
  const [orientation, setOrientation] = useState("vertical");
  const [state, setState] = useState({
    snacks: true,
    brush: false,
    recipes: true,
  });

  const toggle = (key) => (next) => setState((prev) => ({ ...prev, [key]: next }));

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-4">
        <div className="flex gap-1.5">
          {["vertical", "horizontal"].map((o) => (
            <button
              key={o}
              type="button"
              onClick={() => setOrientation(o)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                orientation === o
                  ? "border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] text-[var(--text-inverse)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {o}
            </button>
          ))}
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <HeroUiSwitchGroup orientation={orientation} aria-label="Library preferences">
            <HeroUiSwitch isSelected={state.snacks} onChange={toggle("snacks")} size="sm">
              <HeroUiSwitch.Content>
                <HeroUiSwitch.Control>
                  <HeroUiSwitch.Thumb />
                </HeroUiSwitch.Control>
                <span className="text-sm text-[var(--text-primary)]">Snack log</span>
              </HeroUiSwitch.Content>
            </HeroUiSwitch>
            <HeroUiSwitch isSelected={state.brush} onChange={toggle("brush")} size="sm">
              <HeroUiSwitch.Content>
                <HeroUiSwitch.Control>
                  <HeroUiSwitch.Thumb />
                </HeroUiSwitch.Control>
                <span className="text-sm text-[var(--text-primary)]">Brush schedule</span>
              </HeroUiSwitch.Content>
            </HeroUiSwitch>
            <HeroUiSwitch isSelected={state.recipes} onChange={toggle("recipes")} size="sm">
              <HeroUiSwitch.Content>
                <HeroUiSwitch.Control>
                  <HeroUiSwitch.Thumb />
                </HeroUiSwitch.Control>
                <span className="text-sm text-[var(--text-primary)]">Recipe notes</span>
              </HeroUiSwitch.Content>
            </HeroUiSwitch>
          </HeroUiSwitchGroup>
        </div>
      </div>
    </div>
  );
}
