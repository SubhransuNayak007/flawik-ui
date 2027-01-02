import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

const DEFAULT_IMAGES = [
  { src: '/images/cats/moon-cat.jpg', alt: 'Moon cat resting by the window', caption: 'Moonlight Perch · Wing A' },
  { src: '/images/arch/vase.jpg', alt: 'Ceramic library vase', caption: 'Stoneware Study · Shelf 4' },
  { src: '/images/cats/moon-cat.jpg', alt: 'Quiet afternoon nap', caption: 'Evening Watch · Mezzanine' },
  { src: '/images/arch/vase.jpg', alt: 'Reading room still life', caption: 'Morning Light · Conservatory' },
];

/**
 * KokonutLightboxGrid — photo grid that opens into a keyboard-navigable lightbox modal.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutLightboxGrid({ images = DEFAULT_IMAGES, className = '' }) {
  const [openIdx, setOpenIdx] = useState(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (openIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenIdx(null);
      if (e.key === 'ArrowRight') setOpenIdx((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft') setOpenIdx((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [images.length, openIdx]);

  const current = openIdx !== null ? images[openIdx] : null;

  return (
    <div className={`w-full max-w-[340px] ${className}`}>
      <div className="grid grid-cols-2 gap-2">
        {images.map((img, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setOpenIdx(i)}
            className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setOpenIdx(null)}
          >
            <motion.div
              initial={reduceMotion ? false : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 text-white shadow-2xl"
            >
              <img src={current.src} alt={current.alt} className="max-h-[320px] w-full object-cover" />
              <div className="flex items-center justify-between px-4 py-3 text-[12px]">
                <span className="font-semibold">{current.caption || current.alt}</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => setOpenIdx((i) => (i - 1 + images.length) % images.length)}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-white/10"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setOpenIdx((i) => (i + 1) % images.length)}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-white/10"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Close lightbox"
                    onClick={() => setOpenIdx(null)}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-white/10"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
