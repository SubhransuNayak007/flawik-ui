import React from 'react';
import Choicebox from './Choicebox';

const OPTIONS = [
  { id: 'morning', title: 'Morning shift', desc: 'East windowsill sunlight.' },
  { id: 'afternoon', title: 'Afternoon shift', desc: 'Warm rug beside the desk.' },
  { id: 'evening', title: 'Evening shift', desc: 'Sofa blanket duty.' },
];

export default function ChoiceboxShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <Choicebox options={OPTIONS} />
    </div>
  );
}
