import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import ClickSparkStage from './ClickSparkStage';

export default function ClickSparkStageShowcase() {
  const [clicks, setClicks] = useState(0);

  return (
    <ClickSparkStage className="flex h-52 w-full max-w-lg items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--elevated)]">
      <button
        type="button"
        onClick={() => setClicks((n) => n + 1)}
        className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-[14px] font-semibold text-[var(--accent-contrast)] outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--elevated)]"
      >
        <Sparkles className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
        <span>{clicks === 0 ? 'Tap anywhere here' : `Sparks fired ${clicks}`}</span>
      </button>
    </ClickSparkStage>
  );
}
