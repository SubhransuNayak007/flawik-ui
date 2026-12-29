import React, { useState } from 'react';
import SegmentedControl from './SegmentedControl';

const DESCRIPTIONS = {
  nap: 'Fourteen quiet hours beside the radiator.',
  zoomies: 'Unsupervised sprint across the hallway at 03:00.',
  treats: 'Salmon crunchies negotiated before dinner.',
  purr: 'Low idle vibration at twenty-five hertz.',
};

export default function SegmentedControlShowcase() {
  const [mode, setMode] = useState('nap');

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-5 px-4">
      <div className="flex w-full flex-col items-center gap-5 rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        <SegmentedControl value={mode} onChange={setMode} />
        <p className="max-w-[34ch] text-center text-[13.5px] leading-relaxed text-[var(--text-secondary)]">
          {DESCRIPTIONS[mode]}
        </p>
      </div>
    </div>
  );
}
