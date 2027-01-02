import React from 'react';
import KokonutLiquidSlider from './KokonutLiquidSlider';

export default function KokonutLiquidSliderShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <KokonutLiquidSlider label="Water fountain" defaultValue={650} max={1000} unit="ml" />
    </div>
  );
}
