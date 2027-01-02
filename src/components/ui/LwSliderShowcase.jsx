import React, { useState } from 'react';
import { Slider } from './LwSlider';
export default function LwSliderShowcase() {
  const [v, setV] = useState([55]);
  return <div className="w-full max-w-[260px] p-4"><Slider value={v} onValueChange={setV} max={100} /></div>;
}
