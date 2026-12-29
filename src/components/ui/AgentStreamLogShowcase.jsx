import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import AgentStreamLog from './AgentStreamLog';

export default function AgentStreamLogShowcase() {
  const [runKey, setRunKey] = useState(0);

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-4 px-4">
      <AgentStreamLog key={runKey} runKey={runKey} />
      <button
        type="button"
        onClick={() => setRunKey((k) => k + 1)}
        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Replay stream</span>
      </button>
    </div>
  );
}
