import React, { useState } from 'react';
import { BookOpen, Cat, Compass, Github, Layers, Sparkles, Square } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const SIZE_CLASSES = {
  1: 'h-6 w-6',
  2: 'h-7 w-7',
  3: 'h-8 w-8',
  4: 'h-10 w-10',
};

const TEXT_SIZE_CLASSES = {
  1: 'text-[13px]',
  2: 'text-[15px]',
  3: 'text-[15px]',
  4: 'text-lg',
};

const ICON_MAP = {
  github: Github,
  library: BookOpen,
  cats: Cat,
  archive: Layers,
  compass: Compass,
  sparkles: Sparkles,
};

function getIconForTitle(title) {
  const key = String(title || '').toLowerCase().trim();
  return ICON_MAP[key] || Square;
}

function capitalizeWithSlash(str) {
  return String(str || '')
    .split('/')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('/');
}

/**
 * AnimataHoverInteraction — label that springs its matching icon into view above on hover or focus.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataHoverInteraction({ title = 'Library', size = '4' }) {
  const [isHovered, setIsHovered] = useState(false);
  const prefersReduced = useReducedMotion();
  const DynamicIcon = getIconForTitle(title);

  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES[4];
  const textSizeClass = TEXT_SIZE_CLASSES[size] || TEXT_SIZE_CLASSES[4];
  const formattedTitle = capitalizeWithSlash(title);

  const logoVariants = prefersReduced
    ? {
        hidden: { opacity: 0, y: 8 },
        visible: { opacity: 1, y: 8, transition: { duration: 0.1 } },
        exit: { opacity: 0, y: 8, transition: { duration: 0.1 } },
      }
    : {
        hidden: { opacity: 0, y: 0, scale: 0.5, rotate: 90 },
        visible: {
          opacity: 1,
          y: 12,
          scale: 1,
          rotate: 0,
          transition: { type: 'spring', stiffness: 120, damping: 14 },
        },
        exit: { opacity: 0, y: 12, scale: 0.5, rotate: 90, transition: { duration: 0.2 } },
      };

  return (
    <button
      type="button"
      className="group/icon relative flex min-h-[120px] w-full cursor-pointer items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      <span
        className={cn(
          'relative text-center font-semibold text-[var(--text-secondary)] transition-colors duration-200 group-hover/icon:text-[var(--text-primary)]',
          textSizeClass,
        )}
      >
        {formattedTitle}
      </span>
      <AnimatePresence>
        {isHovered && (
          <motion.div
            className="pointer-events-none absolute bottom-full left-1/2 text-[var(--component-accent)]"
            variants={logoVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{ x: '-50%', originX: 0.5, originY: 1 }}
          >
            <DynamicIcon className={sizeClass} aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
