import React, { useState } from 'react';
import AcHeroHighlight, { AcHighlight } from './AcHeroHighlight';

export default function AcHeroHighlightShowcase() {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="flex w-full flex-col items-center gap-4 p-4">
      <AcHeroHighlight key={replayKey} className="min-h-[210px]">
        <h3 className="text-lg font-semibold leading-snug text-[var(--text-primary)]">
          Flawik keeps every cat interface{' '}
          <AcHighlight>quiet, fast, and monochrome.</AcHighlight>
        </h3>
      </AcHeroHighlight>
      <button
        type="button"
        onClick={() => setReplayKey((k) => k + 1)}
        className="rounded-full border border-[var(--border-strong)] bg-[var(--elevated)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Replay highlight
      </button>
    </div>
  );
}
