import React from 'react';
import AcCardHoverEffect from './AcCardHoverEffect';

const ITEMS = [
  {
    title: 'Mochi Tokens',
    description: 'Pure neutral grey steps paired with one sharp blue focus ring.',
    href: '#mochi',
  },
  {
    title: 'Biscuit Motion',
    description: 'Spring-damped transitions tuned for calm library interactions.',
    href: '#biscuit',
  },
  {
    title: 'Oliver Grids',
    description: 'Responsive card layouts with zero layout shift on hover.',
    href: '#oliver',
  },
  {
    title: 'Luna Type',
    description: 'SF Pro Regular body copy anchored by Semibold headings.',
    href: '#luna',
  },
  {
    title: 'Nori Shaders',
    description: 'Lightweight procedural surfaces that respect reduced motion.',
    href: '#nori',
  },
  {
    title: 'Whiskers Dock',
    description: 'Pointer-aware magnification and keyboard-first navigation.',
    href: '#whiskers',
  },
];

export default function AcCardHoverEffectShowcase() {
  return (
    <div className="w-full p-4">
      <AcCardHoverEffect items={ITEMS} />
    </div>
  );
}
