import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import FancyBoxCarousel from './FancyBoxCarousel';

const ITEMS = [
  { id: '1', type: 'image', src: '/images/cats/moon-cat.jpg', alt: 'Moon cat resting on a cushion' },
  { id: '2', type: 'image', src: '/images/arch/vase.jpg', alt: 'Minimalist ceramic vase' },
  { id: '3', type: 'image', src: '/images/cats/moon-cat.jpg', alt: 'Moon cat in afternoon light' },
  { id: '4', type: 'image', src: '/images/arch/vase.jpg', alt: 'Archival stoneware study' },
];

export default function FancyBoxCarouselShowcase() {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex w-full max-w-[460px] flex-col items-center gap-4 px-4">
      <div className="flex w-full flex-col items-center justify-center rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-6">
        <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
          <FancyBoxCarousel
            ref={carouselRef}
            items={ITEMS}
            width={220}
            height={220}
            direction="left"
            onIndexChange={setActiveIndex}
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => carouselRef.current?.prev()}
          aria-label="Previous slide"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="min-w-[64px] text-center text-[12px] font-semibold text-[var(--text-secondary)]">
          {activeIndex + 1} / {ITEMS.length}
        </span>
        <button
          type="button"
          onClick={() => carouselRef.current?.next()}
          aria-label="Next slide"
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
