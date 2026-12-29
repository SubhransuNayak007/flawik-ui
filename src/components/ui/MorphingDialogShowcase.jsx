import React from 'react';
import MorphingDialog from './MorphingDialog';

const CARDS = [
  {
    eyebrow: 'Library note',
    title: 'Whisker Motion Guide',
    subtitle: 'Spring curves tuned for calm UI',
    summary:
      'Every drawer, sheet, and card in Flawik settles with zero harsh bounce. Shared layout transitions let elements keep their identity as they expand.',
    details: [
      { label: 'Stiffness', value: '360' },
      { label: 'Damping', value: '32' },
    ],
  },
  {
    eyebrow: 'Cat care',
    title: 'Afternoon Sunbeam Map',
    subtitle: 'Best warm window sills by hour',
    summary:
      'Miso claims the east reading chair until noon, then moves to the rug beside the desk once the afternoon light crosses the shelf.',
    details: [
      { label: 'Peak warmth', value: '14:20' },
      { label: 'Nap rating', value: 'Unbothered' },
    ],
  },
];

export default function MorphingDialogShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <div className="grid w-full max-w-[560px] grid-cols-1 gap-4 sm:grid-cols-2">
        {CARDS.map((card) => (
          <MorphingDialog key={card.title} {...card} />
        ))}
      </div>
    </div>
  );
}
