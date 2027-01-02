import React, { useMemo, useState } from 'react';
import SmoothFaviconSearch from './SmoothFaviconSearch';

const ITEMS = [
  { id: '1', title: 'Miso Archive', description: 'Tabby cat shelf studies', url: 'https://flawik.dev/miso', favicon: '/images/cats/moon-cat.jpg' },
  { id: '2', title: 'Ceramic Vessels', description: 'Monochrome object references', url: 'https://flawik.dev/vase', favicon: '/images/arch/vase.jpg' },
  { id: '3', title: 'Flawik Tokens', description: 'Neutral ramp & blue accent', url: 'https://flawik.dev/tokens' },
  { id: '4', title: 'Spring Presets', description: 'Motion timing guidelines', url: 'https://flawik.dev/springs' },
];

export function SmoothFaviconSearchShowcase() {
  const [query, setQuery] = useState('');
  const filtered = useMemo(
    () => ITEMS.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()) || (i.description ?? '').toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  return (
    <div className="flex h-full w-full items-start justify-center px-4 pt-12">
      <SmoothFaviconSearch
        results={filtered}
        value={query}
        onValueChange={setQuery}
        showShortcut
      />
    </div>
  );
}

export default SmoothFaviconSearchShowcase;
