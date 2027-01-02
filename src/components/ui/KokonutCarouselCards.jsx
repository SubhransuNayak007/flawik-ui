import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

const DEFAULT_ITEMS = [
  { id: 'east-bay', title: 'East Window Bench', location: 'Floor 2 · Sunlit', image: '/images/cats/moon-cat.jpg', tag: '2 cats' },
  { id: 'conservatory', title: 'Botany Conservatory', location: 'Atrium · Quiet', image: '/images/arch/vase.jpg', tag: '3 seats' },
  { id: 'mezzanine', title: 'Lantern Mezzanine', location: 'Floor 3 · Lamps', image: '/images/cats/moon-cat.jpg', tag: '1 cat' },
  { id: 'archive', title: 'Folio Reading Alcove', location: 'Wing B · Felt', image: '/images/arch/vase.jpg', tag: '4 seats' },
];

/**
 * KokonutCarouselCards — horizontal scrolling card rail with navigation buttons and favorite toggles.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutCarouselCards({
  items = DEFAULT_ITEMS,
  title = 'Quiet Reading Nooks',
  eyebrow = 'Cat-friendly corners',
  className = '',
}) {
  const railRef = useRef(null);
  const [favorites, setFavorites] = useState([]);

  const toggleFav = (id) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const scrollBy = (dir) => {
    railRef.current?.scrollBy({ left: dir * 210, behavior: 'smooth' });
  };

  return (
    <div className={`w-full max-w-[440px] ${className}`}>
      <div className="mb-3 flex items-end justify-between">
        <div>
          <div className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">{eyebrow}</div>
          <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{title}</h3>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:none]"
      >
        {items.map((item) => {
          const isFav = favorites.includes(item.id);
          return (
            <div
              key={item.id}
              className="w-[188px] shrink-0 snap-start overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
            >
              <div className="relative h-[112px] w-full bg-[var(--sunken)]">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => toggleFav(item.id)}
                  aria-label={isFav ? `Remove ${item.title} from favorites` : `Save ${item.title}`}
                  className="absolute right-2 top-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${isFav ? 'fill-[var(--component-accent,#007aff)] text-[var(--component-accent,#007aff)]' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              <div className="p-3">
                <div className="truncate text-[13px] font-semibold text-[var(--text-primary)]">{item.title}</div>
                <div className="mt-0.5 flex items-center justify-between text-[11px] text-[var(--text-subtle)]">
                  <span>{item.location}</span>
                  <span className="font-semibold text-[var(--text-secondary)]">{item.tag}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
