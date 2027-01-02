import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { ButtonGroup, ButtonGroupText, ButtonGroupSeparator } from "./ShadcnButtonGroup";

export default function ShadcnButtonGroupShowcase() {
  const [naps, setNaps] = useState(3);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex flex-col items-center gap-4">
        <ButtonGroup aria-label="Daily cat nap counter">
          <button
            type="button"
            aria-label="Decrease naps"
            onClick={() => setNaps((n) => Math.max(0, n - 1))}
            className="inline-flex size-9 items-center justify-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <ButtonGroupSeparator />
          <ButtonGroupText className="min-w-20 justify-center tabular-nums">
            {naps} {naps === 1 ? "nap" : "naps"}
          </ButtonGroupText>
          <ButtonGroupSeparator />
          <button
            type="button"
            aria-label="Increase naps"
            onClick={() => setNaps((n) => n + 1)}
            className="inline-flex size-9 items-center justify-center rounded-md border border-[var(--border-strong,#D4D4D4)] bg-[var(--surface,#FFFFFF)] text-[var(--text-primary,#0A0A0A)] transition-colors hover:bg-[var(--sunken,#F5F5F5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </ButtonGroup>
      </div>
    </div>
  );
}
