import React from 'react';
import Meteors from './Meteors';

export default function MeteorsShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="relative flex h-[280px] w-full max-w-[460px] flex-col items-start justify-end overflow-hidden rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)] p-7 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.4)]">
        <Meteors count={14} />
        <p className="relative z-10 text-[12px] font-semibold text-[var(--component-accent,#007aff)]">Night sky</p>
        <h3 className="relative z-10 mt-1 text-[22px] font-semibold tracking-[-0.025em] text-[var(--text-primary)]">
          Meteor streaks
        </h3>
        <p className="relative z-10 mt-1 text-[13.5px] text-[var(--text-secondary)]">
          Quiet diagonal streaks layered behind any card content.
        </p>
      </div>
    </div>
  );
}
