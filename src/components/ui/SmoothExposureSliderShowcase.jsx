import React, { useState } from 'react';
import SmoothExposureSlider from './SmoothExposureSlider';

export function SmoothExposureSliderShowcase() {
  const [ev, setEv] = useState(4);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4">
      <SmoothExposureSlider defaultValue={ev} label="Cat photo exposure" max={20} min={-20} onChange={setEv} />
      <p className="text-xs text-[var(--text-secondary)]">
        Exposure value: <span className="font-semibold text-[var(--text-primary)]">{ev > 0 ? `+${ev}` : ev}</span>
      </p>
    </div>
  );
}

export default SmoothExposureSliderShowcase;
