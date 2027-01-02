import React, { useState } from "react";
import HeroUiCloseButton from "./HeroUiCloseButton";

export default function HeroUiCloseButtonShowcase() {
  const [closed, setClosed] = useState(false);

  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      {closed ? (
        <button
          type="button"
          onClick={() => setClosed(false)}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          Show note again
        </button>
      ) : (
        <div className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-[var(--shadow-sm)]">
          <span className="text-sm text-[var(--text-primary)]">Dismiss cat shelf reminder</span>
          <HeroUiCloseButton onPress={() => setClosed(true)} />
        </div>
      )}
    </div>
  );
}
