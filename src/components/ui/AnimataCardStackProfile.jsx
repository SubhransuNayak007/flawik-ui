import React, { useState } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_PROFILES = [
  {
    id: 'miso',
    title: 'Miso',
    tagline: 'Midnight archivist',
    image: '/images/cats/moon-cat.jpg',
    maskId: 'animata_mask_ellipse',
    counts: { like: 142, comment: 18 },
  },
  {
    id: 'soba',
    title: 'Soba',
    tagline: 'Ceramic shelf curator',
    image: '/images/arch/vase.jpg',
    maskId: 'animata_mask_flower',
    counts: { like: 98, comment: 11 },
  },
  {
    id: 'nori',
    title: 'Nori',
    tagline: 'Quiet reading monitor',
    image: '/images/cats/moon-cat.jpg',
    maskId: 'animata_mask_clover',
    counts: { like: 214, comment: 27 },
  },
];

function MaskDefs() {
  return (
    <svg aria-hidden="true" width={0} height={0} className="pointer-events-none absolute">
      <defs>
        <mask id="animata_mask_ellipse" width="200" height="200" x="0" y="0" maskUnits="userSpaceOnUse">
          <circle cx="100" cy="100" r="96" fill="#fff" />
        </mask>
        <mask id="animata_mask_flower" width="200" height="200" x="0" y="0" maskUnits="userSpaceOnUse">
          <path
            d="M60.87 29.427c14.184-35.236 64.076-35.236 78.26 0a25.028 25.028 0 0021.519 15.608c37.828 2.56 53.333 49.971 24.205 74.248a24.967 24.967 0 00-8.222 25.283c9.275 36.775-31.175 65.993-63.313 45.867a25.138 25.138 0 00-26.638 0c-32.138 20.126-72.587-9.092-63.313-45.867a24.967 24.967 0 00-8.221-25.283C-13.983 95.006 1.522 47.594 39.35 45.035A25.028 25.028 0 0060.87 29.427z"
            fill="#fff"
          />
        </mask>
        <mask id="animata_mask_clover" width="200" height="200" x="0" y="0" maskUnits="userSpaceOnUse">
          <path
            d="M150 128.86c66.68 38.48-50 105.83-50 28.86 0 76.97-116.66 9.62-50-28.86-66.68 38.48-66.68-96.21 0-57.73-66.68-38.48 50-105.83 50-28.86 0-76.97 116.66-9.62 50 28.86 66.66-38.48 66.66 96.21 0 57.73z"
            fill="#fff"
          />
        </mask>
      </defs>
    </svg>
  );
}

/**
 * AnimataCardStackProfile — interactive masked-portrait profile card stack.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataCardStackProfile({ items = DEFAULT_PROFILES, className }) {
  const [index, setIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const ordered = items.map((_, offset) => items[(index + offset) % items.length]);
  const advance = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div className={cn('relative flex h-[23rem] w-72 items-center justify-center', className)}>
      <MaskDefs />
      <p className="sr-only" aria-live="polite">
        Showing {ordered[0]?.title}, {ordered[0]?.tagline}
      </p>
      <AnimatePresence initial={false}>
        {ordered
          .slice(0, 3)
          .reverse()
          .map((item, revIdx, arr) => {
            const stackIdx = arr.length - 1 - revIdx;
            const isFront = stackIdx === 0;
            return (
              <motion.button
                type="button"
                key={item.id}
                onClick={isFront ? advance : undefined}
                aria-label={isFront ? `Next profile (currently ${item.title})` : undefined}
                tabIndex={isFront ? 0 : -1}
                initial={prefersReduced ? { opacity: 0 } : { scale: 0.9, y: -18, opacity: 0 }}
                animate={{
                  scale: 1 - stackIdx * 0.08,
                  y: -stackIdx * 14,
                  rotate: stackIdx === 1 ? -2 : stackIdx === 2 ? 2 : 0,
                  opacity: 1,
                  zIndex: 10 - stackIdx,
                }}
                exit={prefersReduced ? { opacity: 0 } : { y: 40, opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.25 }}
                className="absolute flex aspect-[3/4] w-68 cursor-pointer flex-col justify-between gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left shadow-lg focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
              >
                <header className="flex items-center gap-3">
                  <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[var(--border)]">
                    <img src={item.image} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-[14px] font-semibold leading-tight text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="truncate text-[12px] leading-tight text-[var(--text-secondary)]">
                      {item.tagline}
                    </p>
                  </div>
                </header>

                <figure className="mx-auto flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden">
                  <img
                    src={item.image}
                    alt={`Portrait of ${item.title}`}
                    draggable={false}
                    className="aspect-square h-full max-h-44 w-auto max-w-full object-cover"
                    style={{
                      maskImage: `url(#${item.maskId})`,
                      WebkitMaskImage: `url(#${item.maskId})`,
                      maskSize: 'cover',
                      WebkitMaskSize: 'cover',
                      maskPosition: 'center',
                      WebkitMaskPosition: 'center',
                      maskRepeat: 'no-repeat',
                      WebkitMaskRepeat: 'no-repeat',
                    }}
                  />
                </figure>

                <footer className="flex items-center gap-4 text-[13px] tabular-nums text-[var(--text-primary)]">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />
                    {item.counts?.like ?? 0}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MessageCircle className="h-4 w-4 text-[var(--text-secondary)]" aria-hidden="true" />
                    {item.counts?.comment ?? 0}
                  </span>
                </footer>
              </motion.button>
            );
          })}
      </AnimatePresence>
    </div>
  );
}
