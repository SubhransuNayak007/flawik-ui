import React, { useState } from "react";
import HeroUiSwitch from "./HeroUiSwitch";

export default function HeroUiSwitchShowcase() {
  const [purrAlerts, setPurrAlerts] = useState(true);
  const [quietHours, setQuietHours] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <HeroUiSwitch isSelected={purrAlerts} onChange={setPurrAlerts}>
          <HeroUiSwitch.Content>
            <HeroUiSwitch.Control>
              <HeroUiSwitch.Thumb />
            </HeroUiSwitch.Control>
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              Cat nap alerts
            </span>
          </HeroUiSwitch.Content>
        </HeroUiSwitch>

        <HeroUiSwitch isSelected={quietHours} onChange={setQuietHours} size="sm">
          <HeroUiSwitch.Content>
            <HeroUiSwitch.Control>
              <HeroUiSwitch.Thumb />
            </HeroUiSwitch.Control>
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              Quiet reading hours
            </span>
          </HeroUiSwitch.Content>
        </HeroUiSwitch>

        <HeroUiSwitch defaultSelected={false} isDisabled size="sm">
          <HeroUiSwitch.Content>
            <HeroUiSwitch.Control>
              <HeroUiSwitch.Thumb />
            </HeroUiSwitch.Control>
            <span className="text-xs text-[var(--text-subtle)]">
              Courtyard latch override
            </span>
          </HeroUiSwitch.Content>
        </HeroUiSwitch>
      </div>
    </div>
  );
}
