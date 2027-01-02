import React, { useState } from 'react';
import { RadioGroup, RadioGroupItem } from './LwRadioGroup';

export default function LwRadioGroupShowcase() {
  const [value, setValue] = useState('miso');
  return (
    <RadioGroup value={value} onValueChange={setValue} className="space-y-2 p-4">
      {['miso', 'biscuit', 'pepper'].map((id) => (
        <label key={id} className="flex items-center gap-2 text-[13px] text-[var(--text-primary)]">
          <RadioGroupItem value={id} id={`lw-rg-${id}`} />
          <span className="capitalize">{id}</span>
        </label>
      ))}
    </RadioGroup>
  );
}
