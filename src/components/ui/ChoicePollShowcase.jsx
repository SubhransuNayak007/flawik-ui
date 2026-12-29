import React from 'react';
import ChoicePoll from './ChoicePoll';

const OPTIONS = [
  { label: 'East windowsill', votes: 18 },
  { label: 'Cardboard shipping box', votes: 26 },
  { label: 'Warm laptop keyboard', votes: 14 },
];

export default function ChoicePollShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <ChoicePoll question="Preferred afternoon spot?" options={OPTIONS} />
    </div>
  );
}
