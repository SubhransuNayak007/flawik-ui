import React, { useState } from 'react';
import FancySimpleCarousel from './FancySimpleCarousel';

const SLIDES = [
  { title: 'Moon Cat', caption: 'Radiator nap', img: '/images/cats/moon-cat.jpg' },
  { title: 'Stoneware Vase', caption: 'Archival shelf', img: '/images/arch/vase.jpg' },
  { title: 'Miso', caption: 'Paperclip hunter', img: '/images/cats/moon-cat.jpg' },
];

export default function FancySimpleCarouselShowcase() {
  const [direction, setDirection] = useState('left');

  return (
    <div className="flex w-full max-w-[540px] flex-col items-center gap-4 px-4">
      <div className="w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] py-6">
        <FancySimpleCarousel direction={direction} baseVelocity={8} slowdownOnHover draggable>
          <div className="flex gap-3 pr-3">
            {SLIDES.map((item) => (
              <div
                key={item.title}
                className="w-[160px] shrink-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)]"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  draggable={false}
                  className="h-24 w-full object-cover grayscale"
                />
                <div className="p-2.5">
                  <p className="text-[12px] font-semibold text-[var(--text-primary)]">{item.title}</p>
                  <p className="text-[11px] text-[var(--text-secondary)]">{item.caption}</p>
                </div>
              </div>
            ))}
          </div>
        </FancySimpleCarousel>
      </div>

      <button
        type="button"
        onClick={() => setDirection((d) => (d === 'left' ? 'right' : 'left'))}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Direction: {direction === 'left' ? 'Left' : 'Right'}
      </button>
    </div>
  );
}
