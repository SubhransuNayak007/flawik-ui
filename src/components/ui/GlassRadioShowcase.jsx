import React, { useState } from 'react';
import GlassRadio from './GlassRadio';

const OPTIONS = [
  { value: 'salmon', label: 'Freeze-dried salmon', note: 'Top choice' },
  { value: 'tuna', label: 'Crunchy tuna bites', note: 'Weekday treat' },
  { value: 'catnip', label: 'Organic catnip', note: 'Friday evening' },
];

export default function GlassRadioShowcase() {
  const [val, setVal] = useState('salmon');
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassRadio options={OPTIONS} value={val} onChange={setVal} label="Favorite treat" />
    </div>
  );
}
