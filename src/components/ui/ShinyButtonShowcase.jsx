import React, { useState } from 'react';
import ShinyButton from './ShinyButton';

export default function ShinyButtonShowcase() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6">
      <ShinyButton onClick={() => setCount((n) => n + 1)}>Shiny action</ShinyButton>
      <p className="text-[12px] text-[var(--text-secondary)]">Count: {count}</p>
    </div>
  );
}
