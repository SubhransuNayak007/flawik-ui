import React from 'react';
import SmoothFoldTunnel from './SmoothFoldTunnel';

const ITEMS = [
  { label: 'Miso Study', src: '/images/cats/moon-cat.jpg' },
  { label: 'Ceramic Vase', src: '/images/arch/vase.jpg' },
  { label: 'Evening Cat', src: '/images/cats/moon-cat.jpg' },
  { label: 'Gallery Vessel', src: '/images/arch/vase.jpg' },
];

export function SmoothFoldTunnelShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <SmoothFoldTunnel items={ITEMS} />
    </div>
  );
}

export default SmoothFoldTunnelShowcase;
