import React, { useState } from 'react';
import HighlighterText from './HighlighterText';
import GlassButton from './GlassButton';

export default function HighlighterTextShowcase() {
  const [tick, setTick] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="max-w-[340px] text-[19px] leading-snug text-[var(--text-secondary)]">
        Every cat deserves a <HighlighterText replayKey={tick}>warm windowsill</HighlighterText> and a{' '}
        <HighlighterText variant="underline" replayKey={tick}>quiet afternoon</HighlighterText>.
      </p>
      <GlassButton size="sm" onClick={() => setTick((n) => n + 1)}>Replay highlight</GlassButton>
    </div>
  );
}
