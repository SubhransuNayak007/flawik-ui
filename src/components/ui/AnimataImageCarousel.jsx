import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DEFAULT_ITEMS = [
  { id: 1, title: 'Moonlit Tabby', image: '/images/cats/moon-cat.jpg' },
  { id: 2, title: 'Ceramic Vase', image: '/images/arch/vase.jpg' },
  { id: 3, title: 'Quiet Study', image: '/images/cats/moon-cat.jpg' },
];

/**
 * AnimataImageCarousel — 3-card fanned image carousel with blurred side previews.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataImageCarousel({ items = DEFAULT_ITEMS }) {
  const [currentIndex, setCurrentIndex] = useState(1 % items.length);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const visibleIndices = [
    (currentIndex - 1 + items.length) % items.length,
    currentIndex,
    (currentIndex + 1) % items.length,
  ];
  const visibleItems = visibleIndices.map((idx) => items[idx]);

  return (
    <div className="relative h-96 w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
      <button
        type="button"
        aria-label="Previous slide"
        onClick={handlePrev}
        className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-primary)] backdrop-blur-sm transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={handleNext}
        className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-primary)] backdrop-blur-sm transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {visibleItems.map((item, index) => (
        <div
          key={`${item.id}-${index}`}
          role="img"
          aria-label={item.title}
          className="absolute left-1/2 top-16 h-60 w-44 rounded-xl border border-[var(--border)] bg-[var(--sunken)] shadow-md"
          style={{
            backgroundImage: `url(${item.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform:
              index === 1
                ? 'translateX(-50%) scale(1.08)'
                : index === 0
                  ? 'translateX(-145%) rotate(-16deg)'
                  : 'translateX(45%) rotate(16deg)',
            transition: 'transform 0.45s ease, filter 0.45s ease',
            filter: index === 1 ? 'none' : 'blur(3px) brightness(0.85)',
            zIndex: index === 1 ? 10 : 1,
          }}
        />
      ))}
    </div>
  );
}
