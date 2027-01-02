import React from 'react';
import AcNavbarMenu from './AcNavbarMenu';

const MENU_ITEMS = [
  {
    id: 'cats',
    label: 'Cats',
    links: [
      { title: 'Mochi Profile', description: 'Window-ledge thermodynamics and nap cadence.' },
      { title: 'Biscuit Archive', description: 'Cardboard box fitment and purr telemetry.' },
    ],
  },
  {
    id: 'library',
    label: 'Library',
    links: [
      { title: 'Monochrome Tokens', description: 'Pure grey ramp plus one blue focus accent.' },
      { title: 'Motion Primitives', description: 'Spring physics with reduced-motion fallbacks.' },
      { title: 'SF Pro Scale', description: 'Regular body text paired with Semibold headings.' },
    ],
  },
  {
    id: 'guides',
    label: 'Guides',
    links: [
      { title: 'Keyboard Access', description: 'Instant focus-visible rings on every control.' },
    ],
  },
];

export default function AcNavbarMenuShowcase() {
  return (
    <div className="flex min-h-[260px] w-full items-start justify-center p-6">
      <AcNavbarMenu items={MENU_ITEMS} />
    </div>
  );
}
