import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import GlassButton from './GlassButton';
import GlassCounter from './GlassCounter';

export default function GlassCounterShowcase() {
  const [count, setCount] = useState(42);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-4">
      <GlassCounter value={count} label="Cat naps logged" />
      <div className="flex items-center gap-2.5">
        <GlassButton
          variant="glass"
          size="icon"
          aria-label="Decrease count"
          onClick={() => setCount((c) => Math.max(0, c - 1))}
        >
          <Minus className="h-4 w-4" />
        </GlassButton>
        <GlassButton
          variant="accent"
          size="sm"
          onClick={() => setCount((c) => Math.min(999, c + 1))}
        >
          <Plus className="h-4 w-4" />
          Add nap
        </GlassButton>
      </div>
    </div>
  );
}
