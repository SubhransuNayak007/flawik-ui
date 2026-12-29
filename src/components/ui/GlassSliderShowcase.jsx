import React, { useState } from 'react';
import GlassSlider from './GlassSlider';

export default function GlassSliderShowcase() {
  const [warmth, setWarmth] = useState(68);
  const [volume, setVolume] = useState(34);

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="flex w-full max-w-[360px] flex-col gap-6 rounded-[26px] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_12px_32px_-20px_rgba(0,0,0,0.2)]">
        <GlassSlider label="Sunbeam warmth" value={warmth} onChange={setWarmth} />
        <GlassSlider label="Purr volume" value={volume} onChange={setVolume} />
      </div>
    </div>
  );
}
