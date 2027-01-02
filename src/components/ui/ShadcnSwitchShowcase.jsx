import * as React from "react";
import { Switch } from "./ShadcnSwitch";

export default function ShadcnSwitchShowcase() {
  const [napMode, setNapMode] = React.useState(true);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex items-center gap-3 rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] px-4 py-3">
        <Switch id="nap-mode" checked={napMode} onCheckedChange={setNapMode} />
        <label
          htmlFor="nap-mode"
          className="cursor-pointer text-sm font-semibold text-[var(--text-primary,#0A0A0A)]"
        >
          Quiet nap mode
        </label>
        <span className="text-xs text-[var(--text-subtle,#737373)]">
          {napMode ? "On" : "Off"}
        </span>
      </div>
    </div>
  );
}
