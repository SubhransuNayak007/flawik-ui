import React from 'react';
import RippleField from './RippleField';

export default function RippleFieldShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="relative flex h-[280px] w-full max-w-[460px] items-center justify-center overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)]">
        <RippleField rings={6} />
        <span className="relative z-10 text-[16px] font-semibold text-[var(--text-primary)]">
          Quiet signal
        </span>
      </div>
    </div>
  );
}
