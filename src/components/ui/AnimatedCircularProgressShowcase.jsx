import React, { useState } from 'react';
import AnimatedCircularProgress from './AnimatedCircularProgress';
import GlassButton from './GlassButton';

export default function AnimatedCircularProgressShowcase() {
  const [pct, setPct] = useState(72);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-6">
      <AnimatedCircularProgress value={pct} />
      <div className="flex gap-2">
        <GlassButton size="sm" onClick={() => setPct((p) => Math.max(0, p - 15))}>-15%</GlassButton>
        <GlassButton variant="accent" size="sm" onClick={() => setPct((p) => Math.min(100, p + 15))}>+15%</GlassButton>
      </div>
    </div>
  );
}
