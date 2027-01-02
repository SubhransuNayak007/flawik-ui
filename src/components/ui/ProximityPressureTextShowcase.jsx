import React from 'react';
import ProximityPressureText from './ProximityPressureText';

export default function ProximityPressureTextShowcase() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-3 px-4 py-8">
      <ProximityPressureText text="FLAWIK CATS" radius={140} />
      <p className="text-[12px] text-[var(--text-secondary)]">
        Sweep across the headline to bend scale, weight, and focus.
      </p>
    </div>
  );
}
