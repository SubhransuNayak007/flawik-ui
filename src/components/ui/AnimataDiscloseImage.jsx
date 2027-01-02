import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

/**
 * AnimataDiscloseImage — image frame whose split shutter doors slide open once loaded.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataDiscloseImage({
  className,
  doorClassName,
  vertical = false,
  src = '/images/cats/moon-cat.jpg',
  alt = 'Moonlit library cat',
  ...props
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <div className="relative h-64 w-52 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--sunken)]">
      <img
        src={src}
        alt={alt}
        onLoad={() => setImageLoaded(true)}
        {...props}
        className={cn('h-full w-full object-cover', className)}
      />

      {imageLoaded && !prefersReduced && (
        <>
          <motion.div
            initial={{ x: 0, y: 0 }}
            animate={vertical ? { y: '-100%' } : { x: '-100%' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'pointer-events-none absolute bg-[var(--component-accent-fill)]',
              vertical ? 'left-0 top-0 h-1/2 w-full' : 'bottom-0 left-0 top-0 w-1/2',
              doorClassName,
            )}
          />
          <motion.div
            initial={{ x: 0, y: 0 }}
            animate={vertical ? { y: '100%' } : { x: '100%' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'pointer-events-none absolute bg-[var(--component-accent-fill)]',
              vertical ? 'bottom-0 left-0 h-1/2 w-full' : 'bottom-0 right-0 top-0 w-1/2',
              doorClassName,
            )}
          />
        </>
      )}
    </div>
  );
}
