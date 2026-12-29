import React, { useState } from 'react';
import GlassTabs from './GlassTabs';

const TABS = [
  { id: 'overview', label: 'Overview', content: 'Miso prefers the east windowsill between nine and noon, switching to the sofa rug at dusk.' },
  { id: 'treats', label: 'Treats', content: 'Freeze-dried salmon flakes rank first; crunchy tuna bites are acceptable only on weekdays.' },
  { id: 'toys', label: 'Toys', content: 'A crumpled library receipt consistently outperforms every motorized feather wand.' },
];

export default function GlassTabsShowcase() {
  const [active, setActive] = useState('overview');
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <GlassTabs tabs={TABS} activeId={active} onChange={setActive} />
    </div>
  );
}
