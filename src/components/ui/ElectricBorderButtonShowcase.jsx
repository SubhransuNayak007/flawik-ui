import React, { useState } from 'react';
import { Zap } from 'lucide-react';
import ElectricBorderButton from './ElectricBorderButton';

export default function ElectricBorderButtonShowcase() {
  const [armed, setArmed] = useState(false);

  return (
    <div className="flex flex-col items-center gap-4 px-4 py-8">
      <ElectricBorderButton onClick={() => setArmed((v) => !v)}>
        <Zap className="h-4 w-4 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
        <span>{armed ? 'Charge armed' : 'Arm catnip launcher'}</span>
      </ElectricBorderButton>
    </div>
  );
}
