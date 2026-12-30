import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MEMBERS = [
  { init: 'MS', name: 'Miso' },
  { init: 'BC', name: 'Biscuit' },
  { init: 'PX', name: 'Pixel' },
  { init: 'LN', name: 'Luna' },
  { init: 'OL', name: 'Olive' },
];

/**
 * SmoothAnimatedAvatarGroup — overlapping avatar stack that fans out
 * smoothly on hover and surfaces the focused member name.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAnimatedAvatarGroup({ className = '' }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div className="flex items-center justify-center" onMouseLeave={() => setHovered(null)}>
        {MEMBERS.map((m, i) => {
          const isHot = hovered === i;
          return (
            <motion.button
              key={m.name}
              type="button"
              onMouseEnter={() => setHovered(i)}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
              aria-label={m.name}
              animate={{
                y: isHot ? -8 : 0,
                scale: isHot ? 1.12 : 1,
                marginLeft: i === 0 ? 0 : hovered !== null ? 4 : -10,
              }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              className={`relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-2 border-[var(--surface)] text-[12px] font-semibold shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                isHot
                  ? 'z-20 bg-[var(--component-accent-fill,#0071eb)] text-white'
                  : 'z-10 bg-[var(--sunken)] text-[var(--text-primary)]'
              }`}
            >
              {m.init}
            </motion.button>
          );
        })}
      </div>
      <p className="text-[12px] font-semibold text-[var(--text-secondary)]">
        {hovered !== null ? `${MEMBERS[hovered].name} is reading` : 'Hover any avatar to fan stack'}
      </p>
    </div>
  );
}
