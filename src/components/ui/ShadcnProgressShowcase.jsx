import * as React from "react";
import { Progress } from "./ShadcnProgress";

export default function ShadcnProgressShowcase() {
  const [value, setValue] = React.useState(64);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col gap-3">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold text-[var(--text-primary,#0A0A0A)]">
            Cataloging cat photos
          </span>
          <span className="tabular-nums text-[var(--text-secondary,#525252)]">
            {value}%
          </span>
        </div>
        <Progress value={value} aria-label="Cataloging cat photos" />
        <div className="flex items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setValue((v) => Math.max(0, v - 16))}
            className="inline-flex h-8 items-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] px-3 text-xs font-semibold text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => setValue((v) => Math.min(100, v + 16))}
            className="inline-flex h-8 items-center rounded-md bg-[var(--component-accent-fill,#0071EB)] px-3 text-xs font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Advance
          </button>
        </div>
      </div>
    </div>
  );
}
