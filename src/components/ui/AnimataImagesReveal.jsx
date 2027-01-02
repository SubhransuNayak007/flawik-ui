import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_CARDS = [
  { src: '/images/cats/moon-cat.jpg', angle: 8, alt: 'Moonlit tabby' },
  { src: '/images/arch/vase.jpg', angle: -12, alt: 'Ceramic vase' },
  { src: '/images/cats/moon-cat.jpg', angle: -5, alt: 'Quiet reader' },
  { src: '/images/arch/vase.jpg', angle: 10, alt: 'Stoneware jar' },
  { src: '/images/cats/moon-cat.jpg', angle: -4, alt: 'Evening cat' },
];

/**
 * AnimataImagesReveal — fanned stack of framed photos that spring into place and straighten on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataImagesReveal({
  title = 'Archive Snapshots',
  cards = DEFAULT_CARDS,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div>
      <h2 className="text-center text-lg font-semibold leading-tight text-[var(--text-primary)]">
        {title}
      </h2>
      <div className="relative my-8 ml-8 flex flex-row justify-center md:ml-14">
        {cards.map((card, i) => (
          <motion.img
            key={`${card.alt}-${i}`}
            className="relative -ml-8 h-24 w-24 rounded-xl border-4 border-[var(--surface)] object-cover shadow-lg md:-ml-14 md:h-32 md:w-32"
            src={card.src}
            alt={card.alt}
            initial={prefersReduced ? { opacity: 1, rotate: card.angle } : { opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1, rotate: card.angle }}
            transition={{
              delay: prefersReduced ? 0 : i * 0.08,
              duration: 0.3,
              type: 'spring',
              stiffness: 150,
              damping: 20,
            }}
            whileHover={
              prefersReduced
                ? undefined
                : {
                    scale: 1.06,
                    rotate: 0,
                    zIndex: 10,
                    transition: { duration: 0.25 },
                  }
            }
          />
        ))}
      </div>
    </div>
  );
}
