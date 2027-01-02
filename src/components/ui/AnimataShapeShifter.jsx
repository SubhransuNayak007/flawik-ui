import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_IMAGES = [
  { src: '/images/cats/moon-cat.jpg', alt: 'Moonlit cat' },
  { src: '/images/arch/vase.jpg', alt: 'Ceramic vase' },
  { src: '/images/cats/moon-cat.jpg', alt: 'Library cat' },
  { src: '/images/arch/vase.jpg', alt: 'Stoneware vessel' },
];

/**
 * AnimataShapeShifter — inline headline with a morphing viewport marquee between prefix and suffix.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataShapeShifter({
  prefix = 'Shape',
  suffix = 'Shifter',
  images = DEFAULT_IMAGES,
  className,
  containerClassName,
  children,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={cn(
        'group/shifter flex min-h-56 w-full flex-col items-center justify-center gap-4 text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:flex-row',
        containerClassName,
      )}
    >
      <div>{prefix}</div>
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                borderRadius: ['20%', '50%', '16%', '36%', '20%'],
                scale: [1, 1.04, 0.96, 1.02, 1],
              }
        }
        transition={
          prefersReduced
            ? undefined
            : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
        }
        className={cn(
          'relative h-28 w-44 overflow-hidden border border-[var(--border-strong)] bg-[var(--sunken)] shadow-md',
          className,
        )}
      >
        {children ?? (
          <motion.div
            className="flex h-full w-max gap-1"
            animate={prefersReduced ? undefined : { x: ['0%', '-50%'] }}
            transition={
              prefersReduced
                ? undefined
                : { duration: 10, repeat: Infinity, ease: 'linear' }
            }
          >
            {[...images, ...images].map((img, i) => (
              <img
                key={`${img.alt}-${i}`}
                src={img.src}
                alt={img.alt}
                className="h-full w-28 shrink-0 object-cover"
              />
            ))}
          </motion.div>
        )}
      </motion.div>
      <div>{suffix}</div>
    </div>
  );
}
