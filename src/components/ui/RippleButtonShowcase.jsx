import React, { useState } from 'react';
import RippleButton from './RippleButton';

export default function RippleButtonShowcase() {
  const [clicks, setClicks] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6">
      <RippleButton onClick={() => setClicks((n) => n + 1)}>Click for ripple</RippleButton>
      <p className="text-[12px] text-[var(--text-secondary)]">Triggered {clicks} times</p>
    </div>
  );
}
