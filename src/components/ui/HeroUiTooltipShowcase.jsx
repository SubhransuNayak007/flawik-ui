import React from "react";
import { Info } from "lucide-react";
import HeroUiTooltip from "./HeroUiTooltip";

export default function HeroUiTooltipShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiTooltip delay={80}>
        <HeroUiTooltip.Trigger>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            <Info className="h-4 w-4 text-[var(--component-accent,#007AFF)]" aria-hidden="true" />
            <span>Hover for shelf note</span>
          </button>
        </HeroUiTooltip.Trigger>
        <HeroUiTooltip.Content placement="top" showArrow>
          Mittens naps here from 2 to 4 PM
        </HeroUiTooltip.Content>
      </HeroUiTooltip>
    </div>
  );
}
