import React, { useState } from 'react';
import CultColorPicker from './CultColorPicker';

export default function CultColorPickerShowcase() {
  const [hex, setHex] = useState('#007AFF');

  return (
    <div className="flex flex-col items-center justify-center gap-3 p-6">
      <CultColorPicker value={hex} onChange={setHex} />
    </div>
  );
}
