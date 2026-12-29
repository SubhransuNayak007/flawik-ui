import React, { useState } from 'react';
import SlidingNumber from './SlidingNumber';
import GlassButton from './GlassButton';

export default function SlidingNumberShowcase() {
  const [count, setCount] = useState(42);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 p-6">
      <div className="text-[52px] text-[var(--text-primary)]">
        <SlidingNumber value={count} />
      </div>
      <div className="flex items-center gap-2">
        <GlassButton size="sm" onClick={() => setCount((n) => Math.max(0, n - 1))}>-1</GlassButton>
        <GlassButton variant="accent" size="sm" onClick={() => setCount((n) => n + 1)}>+1</GlassButton>
        <GlassButton size="sm" onClick={() => setCount((n) => n + 13)}>+13</GlassButton>
      </div>
    </div>
  );
}
