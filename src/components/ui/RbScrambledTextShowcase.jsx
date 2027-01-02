import React from 'react';
import RbScrambledText from './RbScrambledText';

export default function RbScrambledTextShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-4 px-4">
      <div className="flex min-h-[148px] w-full items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <RbScrambledText className="text-[17px]" />
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Sweep your pointer over the text to scramble nearby characters.
      </p>
    </div>
  );
}
