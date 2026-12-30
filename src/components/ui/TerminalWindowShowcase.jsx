import React, { useState } from 'react';
import TerminalWindow from './TerminalWindow';
import GlassButton from './GlassButton';

const LINES = [
  { text: '$ npm run registry' },
  { text: 'Scanning docsRegistry.js...', muted: true },
  { text: 'Written: 214, Skipped: 0', accent: true },
  { text: 'Ready in 140ms.', muted: true },
];

export default function TerminalWindowShowcase() {
  const [tick, setTick] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <TerminalWindow lines={LINES} replayKey={tick} className="max-w-[360px]" />
      <GlassButton size="sm" onClick={() => setTick((n) => n + 1)}>Replay run</GlassButton>
    </div>
  );
}
