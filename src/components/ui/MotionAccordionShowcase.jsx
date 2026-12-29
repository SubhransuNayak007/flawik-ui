import React from 'react';
import MotionAccordion from './MotionAccordion';

const ITEMS = [
  { id: 'nap', title: 'How long should a sunlit nap last?', body: 'Most house cats favor 90-minute afternoon cycles on a warm windowsill, rotating every 30 minutes.' },
  { id: 'treat', title: 'When are salmon treats restocked?', body: 'The jar refills right after the 4 PM patrol across the living room rug.' },
  { id: 'box', title: 'Why does a cardboard box beat a plush bed?', body: 'Crisp walls block drafts, trap body heat, and offer prime ambush sightlines.' },
];

export default function MotionAccordionShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-[380px]">
        <MotionAccordion items={ITEMS} />
      </div>
    </div>
  );
}
