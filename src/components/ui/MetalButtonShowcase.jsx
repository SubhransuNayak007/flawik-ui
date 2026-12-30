import React, { useState } from 'react';
import MetalButton from './MetalButton';

export default function MetalButtonShowcase() {
  const [n, setN] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6">
      <MetalButton onClick={() => setN((v) => v + 1)}>Brushed metal</MetalButton>
      <p className="text-[12px] text-[var(--text-secondary)]">Pressed {n} times</p>
    </div>
  );
}
