import React, { useState } from 'react';
import { RangeSlider } from '../controls/RangeSlider';

export function GlassSliderDemo() {
  const [brightness, setBrightness] = useState(40);
  return (
    <div className="w-full max-w-sm">
      <RangeSlider label="Brightness" value={brightness} onChange={setBrightness} startIcon="moon" endIcon="sun" />
    </div>
  );
}
