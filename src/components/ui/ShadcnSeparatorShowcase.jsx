import * as React from "react";
import { Separator } from "./ShadcnSeparator";

export default function ShadcnSeparatorShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-xs rounded-xl border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] p-5">
        <div className="space-y-1">
          <h4 className="text-sm font-semibold leading-none text-[var(--text-primary,#0A0A0A)]">
            Flawik Primitives
          </h4>
          <p className="text-sm text-[var(--text-secondary,#525252)]">
            Monochrome UI blocks and cat demos.
          </p>
        </div>
        <Separator className="my-4" />
        <div className="flex h-5 items-center gap-4 text-sm text-[var(--text-primary,#0A0A0A)]">
          <span>Buttons</span>
          <Separator orientation="vertical" />
          <span>Overlays</span>
          <Separator orientation="vertical" />
          <span>Inputs</span>
        </div>
      </div>
    </div>
  );
}
