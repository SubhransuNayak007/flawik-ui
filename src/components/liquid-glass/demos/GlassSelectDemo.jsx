import React, { useState } from 'react';
import { GlassSelect } from '../glass-select';
import { LiquidGlassGridBackdrop } from '../../ui/LiquidGlassGridBackdrop';

const options = [
  { value: 'standard', label: 'Standard' },
  { value: 'express', label: 'Express' },
  { value: 'same-day', label: 'Same day' },
  { value: 'pickup', label: 'Pickup (closed today)', disabled: true },
];

export function GlassSelectDemo() {
  const [value, setValue] = useState(null);
  return (
    <div className="relative isolate flex h-96 w-full max-w-xl items-center justify-center">
      <LiquidGlassGridBackdrop topClass="top-[calc(50%+14px)]" />
      <GlassSelect label="Delivery" placeholder="Choose a speed" options={options} value={value} onValueChange={setValue} />
    </div>
  );
}
