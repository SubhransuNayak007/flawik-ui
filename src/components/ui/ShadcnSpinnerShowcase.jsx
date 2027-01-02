import * as React from "react";
import { Spinner } from "./ShadcnSpinner";

export default function ShadcnSpinnerShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex items-center gap-3 rounded-lg border border-[var(--border,#E5E5E5)] bg-[var(--surface,#FFFFFF)] px-4 py-2.5 text-sm text-[var(--text-primary,#0A0A0A)]">
        <Spinner className="text-[var(--component-accent,#007AFF)]" />
        <span>Fetching cat catalog...</span>
      </div>
    </div>
  );
}
