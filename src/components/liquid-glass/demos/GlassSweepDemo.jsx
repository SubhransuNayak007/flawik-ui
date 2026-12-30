import React, { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { GlassActionButton } from '../index';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

const GREEN = ['#009646', '#35ba00', '#8ceb5a', '#c4ff78'];

export function GlassSweepDemo() {
  const [paid, setPaid] = useState(false);
  const [order, setOrder] = useState(0);
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl flex-col items-center justify-center gap-6 text-center">
      <LiquidGlassGridBackdrop />
      <p className="flex h-10 items-end text-4xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white">
        {paid ? 'Paid' : '$48.00'}
      </p>
      <GlassActionButton
        resetKey={order}
        size="lg"
        material="tinted"
        className="bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30d158] dark:data-[state=success]:text-neutral-950"
        pendingLabel="Paying"
        successLabel="Paid"
        onAction={() => new Promise((done) => setTimeout(done, 600))}
        icon={<ArrowUp className="size-4" aria-hidden="true" />}
        sweep={{ from: 'center', colors: GREEN, change: () => setPaid(true) }}
      >
        Pay now
      </GlassActionButton>
      <p className="h-10 text-sm text-neutral-600 dark:text-neutral-400">
        {paid ? (
          <button
            type="button"
            onClick={() => {
              setPaid(false);
              setOrder((n) => n + 1);
            }}
            className="cursor-pointer underline underline-offset-4 hover:text-neutral-900 dark:hover:text-white"
          >
            Back to the order
          </button>
        ) : (
          'Two tickets, Friday at 20:00'
        )}
      </p>
    </div>
  );
}
