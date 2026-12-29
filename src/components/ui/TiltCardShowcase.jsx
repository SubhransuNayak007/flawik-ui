import React from 'react';
import { Cat } from 'lucide-react';
import TiltCard from './TiltCard';

export default function TiltCardShowcase() {
  return (
    <div className="flex w-full items-center justify-center px-4">
      <TiltCard>
        <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl border border-[var(--border)] bg-[var(--elevated)] text-[var(--component-accent,#007aff)]">
          <Cat className="h-5 w-5" aria-hidden="true" />
        </div>
        <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          Mochi Studio Pass
        </h3>
        <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">
          Unlimited sunny rugs, late-night sprints, and first inspection of every cardboard box.
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3.5 font-mono text-[11.5px] text-[var(--text-subtle)]">
          <span>Member 0042</span>
          <span className="text-[var(--text-primary)]">Active</span>
        </div>
      </TiltCard>
    </div>
  );
}
