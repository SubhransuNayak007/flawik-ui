import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { GlassActionButton } from '../index';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const BLUE = ['#0b3fb8', '#0a6cff', '#5aa9ff', '#d6e9ff'];

export function GlassActionButtonDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassActionButton
        resetKey={run}
        size="lg"
        material="tinted"
        className="bg-[#0a6cff] text-white"
        pendingLabel="Deploying"
        successLabel="Deployed"
        onAction={() => wait(1400)}
        sweep={{ from: 'center', colors: BLUE }}
      >
        Deploy to production
      </GlassActionButton>
      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="flex cursor-pointer items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
      >
        <RotateCcw className="size-3.5" aria-hidden="true" />
        Start over
      </button>
    </div>
  );
}
