import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_ITEMS = [
  {
    image: '/images/cats/moon-cat.jpg',
    title: 'Moonlit Tabby',
  },
  {
    image: '/images/arch/vase.jpg',
    title: 'Stoneware Archive',
  },
  {
    image: '/images/cats/moon-cat.jpg',
    title: 'Quiet Reading Room',
  },
];

/**
 * AnimataExpandable — horizontal accordion image strip that expands the hovered or focused panel.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataExpandable({
  list = DEFAULT_ITEMS,
  autoPlay = true,
  className,
}) {
  const [activeItem, setActiveItem] = useState(0);
  const isHoveringRef = useRef(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!autoPlay || prefersReduced) return undefined;
    const interval = setInterval(() => {
      if (!isHoveringRef.current) {
        setActiveItem((prev) => (prev + 1) % list.length);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [autoPlay, list.length, prefersReduced]);

  return (
    <div className={cn('flex h-80 w-full max-w-2xl gap-1.5', className)}>
      {list.map((item, index) => {
        const isActive = index === activeItem;
        return (
          <button
            type="button"
            key={`${item.title}-${index}`}
            onClick={() => setActiveItem(index)}
            onMouseEnter={() => {
              setActiveItem(index);
              isHoveringRef.current = true;
            }}
            onMouseLeave={() => {
              isHoveringRef.current = false;
            }}
            aria-pressed={isActive}
            className={cn(
              'relative flex h-full w-20 min-w-12 cursor-pointer overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-0 text-left transition-[flex-grow] duration-300 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]',
              isActive && 'grow',
            )}
          >
            <img
              src={item.image}
              alt={item.title}
              className={cn(
                'h-full w-full object-cover transition-[filter] duration-300',
                !isActive && 'blur-[2px] brightness-75',
              )}
            />
            {isActive && (
              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 md:p-6"
              >
                <span className="text-xl font-semibold tracking-tight text-white md:text-3xl">
                  {item.title}
                </span>
              </motion.div>
            )}
          </button>
        );
      })}
    </div>
  );
}
