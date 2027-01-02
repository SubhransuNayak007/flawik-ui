import React from 'react';
import { motion, useReducedMotion, useSpring, useTransform } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function FeatureCard({ feature, className, zIndexOffset = 0, ...props }) {
  const { title, category, imageUrl } = feature;
  const springValue = useSpring(0, { bounce: 0 });
  const zIndex = useTransform(springValue, (value) => Math.floor(value * 10) + 10 + zIndexOffset);
  const scale = useTransform(springValue, [0, 1], [1, 1.08]);

  return (
    <motion.div
      onMouseEnter={() => springValue.set(1)}
      onMouseLeave={() => springValue.set(0)}
      style={{ zIndex, scale }}
      className={cn(
        'relative flex h-60 w-44 flex-col overflow-hidden rounded-2xl border border-[var(--border)] shadow-sm transition-shadow duration-300 ease-in-out hover:shadow-xl',
        className,
      )}
      {...props}
    >
      <img src={imageUrl} alt={title} className="absolute inset-0 z-0 h-full w-full object-cover" />
      <div className="relative z-10 flex h-full w-full flex-col gap-2 bg-gradient-to-t from-black/75 via-black/20 to-transparent p-3">
        <small className="inline w-fit rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold leading-none text-white backdrop-blur-sm">
          {category}
        </small>
        <div className="flex-1" />
        <h3 className="rounded-xl bg-black/45 p-2.5 text-sm font-semibold leading-snug text-white backdrop-blur-sm">
          {title}
        </h3>
      </div>
    </motion.div>
  );
}

/**
 * AnimataProductFeatures — hero showcase with fanned, spring-zooming feature cards.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataProductFeatures({ className }) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      className={cn(
        'flex w-full flex-col items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] px-4 py-8',
        className,
      )}
    >
      <motion.header
        initial={prefersReduced ? { opacity: 1 } : { y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex max-w-md flex-col items-center gap-2 text-center"
      >
        <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Ceramics &amp; Quiet Cats
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Hand-thrown stoneware and nocturnal reading companions from the Flawik archive.
        </p>
      </motion.header>

      <button
        type="button"
        className="inline-flex h-10 cursor-pointer items-center justify-center rounded-full border-b-4 border-black/25 bg-[var(--component-accent-fill)] px-5 text-sm font-semibold text-[var(--text-inverse)] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0.5 active:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
      >
        Explore Shelf
      </button>

      <div className="relative flex w-full flex-wrap justify-center gap-4 py-6 sm:flex-nowrap sm:gap-0">
        <FeatureCard
          feature={{
            category: 'Feline',
            imageUrl: '/images/cats/moon-cat.jpg',
            title: 'Moonlit Tabby Edition',
          }}
          initial={prefersReduced ? { opacity: 1 } : { x: 40, opacity: 0 }}
          animate={{ x: 16, y: 8, opacity: 1, rotate: -6, scale: 0.95 }}
          transition={{ type: 'spring', delay: prefersReduced ? 0 : 0.25 }}
        />

        <FeatureCard
          feature={{
            category: 'Vases',
            title: 'Artisanal Stoneware Vase',
            imageUrl: '/images/arch/vase.jpg',
          }}
          initial={prefersReduced ? { opacity: 1 } : { y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', delay: prefersReduced ? 0 : 0.1 }}
          zIndexOffset={1}
        />

        <FeatureCard
          feature={{
            category: 'Archive',
            title: 'Midnight Study Folio',
            imageUrl: '/images/cats/moon-cat.jpg',
          }}
          initial={prefersReduced ? { opacity: 1 } : { x: -40, opacity: 0 }}
          animate={{ x: -16, y: 8, opacity: 1, rotate: 6, scale: 0.95 }}
          transition={{ type: 'spring', delay: prefersReduced ? 0 : 0.2 }}
        />
      </div>
    </section>
  );
}
