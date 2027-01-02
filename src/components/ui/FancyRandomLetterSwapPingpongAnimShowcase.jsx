import React from 'react';
import FancyRandomLetterSwapPingpongAnim from './FancyRandomLetterSwapPingpongAnim';

export default function FancyRandomLetterSwapPingpongAnimShowcase() {
  return (
    <div className="flex w-full max-w-[480px] flex-col items-center px-4">
      <div className="flex min-h-[150px] w-full flex-col items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8">
        <FancyRandomLetterSwapPingpongAnim
          label="Nori Watches Birds"
          className="cursor-pointer text-[28px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
        />
        <p className="mt-2 text-[12px] text-[var(--text-secondary)]">
          Hover in and out for random ping-pong swap
        </p>
      </div>
    </div>
  );
}
