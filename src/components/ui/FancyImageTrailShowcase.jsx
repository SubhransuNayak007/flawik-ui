import React from 'react';
import FancyImageTrail, { FancyImageTrailItem } from './FancyImageTrail';

const CARDS = [
  { src: '/images/cats/moon-cat.jpg', label: 'Moon Cat' },
  { src: '/images/arch/vase.jpg', label: 'Studio Vase' },
  { src: '/images/cats/moon-cat.jpg', label: 'Night Watch' },
  { src: '/images/arch/vase.jpg', label: 'Stoneware' },
];

export default function FancyImageTrailShowcase() {
  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-3 px-4">
      <div className="relative h-[260px] w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <FancyImageTrail threshold={70} repeatChildren={2}>
          {CARDS.map((card, i) => (
            <FancyImageTrailItem key={i} className="h-24 w-20 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--elevated)] shadow-md">
              <img
                src={card.src}
                alt={card.label}
                className="h-full w-full object-cover grayscale"
                draggable={false}
              />
            </FancyImageTrailItem>
          ))}
        </FancyImageTrail>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Move cursor to scatter prints
          </p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
            Fading photo trail with momentum interpolation
          </p>
        </div>
      </div>
    </div>
  );
}
