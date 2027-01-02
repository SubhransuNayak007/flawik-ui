import React, { useState } from 'react';
import { Cat } from 'lucide-react';
import SmoothFloatInput from './SmoothFloatInput';

export function SmoothFloatInputShowcase() {
  const [val, setVal] = useState('');

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="w-full max-w-[300px]">
        <SmoothFloatInput
          label="Cat Callsign"
          value={val}
          onChange={setVal}
          icon={<Cat />}
          placeholder="e.g. Miso"
        />
      </div>
    </div>
  );
}

export default SmoothFloatInputShowcase;
