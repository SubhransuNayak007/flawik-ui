import React, { useState } from 'react';
import GlassButton from './GlassButton';
import GlassProgress from './GlassProgress';

export default function GlassProgressShowcase() {
  const [value, setValue] = useState(64);
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-5 px-4">
      <div className="w-full max-w-[360px] rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6">
        <GlassProgress value={value} label="Library catalog sync" />
      </div>
      <div className="flex items-center gap-2">
        {[20, 64, 100].map((v) => (
          <GlassButton key={v} variant={value === v ? 'accent' : 'glass'} size="sm" onClick={() => setValue(v)}>
            {v}%
          </GlassButton>
        ))}
      </div>
    </div>
  );
}
