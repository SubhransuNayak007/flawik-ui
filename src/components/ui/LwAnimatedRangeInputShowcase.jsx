import React, { useState } from 'react';
import AnimatedRangeInput from './LwAnimatedRangeInput';
export default function LwAnimatedRangeInputShowcase() {
  const [v, setV] = useState(48);
  return <div className="w-full max-w-[280px] p-4"><AnimatedRangeInput value={v} onChange={setV} labelId="lw-ri" /></div>;
}
