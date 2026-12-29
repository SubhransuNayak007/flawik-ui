import React, { useState } from 'react';
import LiquidSlideConfirm from './LiquidSlideConfirm';

export default function LiquidSlideConfirmShowcase() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="flex w-full max-w-[440px] flex-col items-center gap-6">
      <div className="flex w-full flex-col items-center gap-5 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] px-6 py-9 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        <div className="text-center">
          <p className="text-[12.5px] font-medium text-[var(--text-subtle)]">
            Salmon bowl status
          </p>
          <p className="mt-1 text-[20px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {count === 0 ? 'Waiting for dinner' : `Fed ${count} ${count === 1 ? 'time' : 'times'} today`}
          </p>
        </div>

        <LiquidSlideConfirm
          label="Slide to feed the cat"
          confirmedLabel="Bowl refilled"
          onConfirm={() => setCount((c) => c + 1)}
        />
      </div>
      </div>
    </div>
  );
}
