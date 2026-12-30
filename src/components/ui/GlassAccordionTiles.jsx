import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const ITEMS = [
  {
    id: 'dawn',
    q: 'When does the east windowsill warm up?',
    a: 'Direct sunlight lands across the east shelf right after 08:15 and stays warm until noon.',
  },
  {
    id: 'box',
    q: 'Why do cats pick shallow cardboard trays?',
    a: 'Low raised edges trap body heat and give a crisp sightline down the hallway while resting.',
  },
  {
    id: 'tokens',
    q: 'Why monochrome plus a single blue accent?',
    a: 'Keeping the chrome pure grey ensures the active focus ring and interactive widgets stay effortless to spot.',
  },
  {
    id: 'motion',
    q: 'How does reduced motion behave?',
    a: 'Every tile parts and reveals instantaneously with zero spring travel when prefers-reduced-motion is enabled.',
  },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassAccordionTiles — parting-tile liquid glass accordion whose open tile
 * separates cleanly from its neighbours with rounded corners and blur-clear reveal.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassAccordionTiles({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [openId, setOpenId] = useState('dawn');

  return (
    <div className={`w-full max-w-[440px] space-y-0 ${className}`}>
      {ITEMS.map((item, idx) => {
        const isOpen = openId === item.id;
        const isFirst = idx === 0;
        const isLast = idx === ITEMS.length - 1;
        const radiusClass = isOpen
          ? 'my-2.5 rounded-[22px] border-[var(--component-accent,#007aff)]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_16px_32px_-18px_rgba(0,0,0,0.45)]'
          : `${isFirst ? 'rounded-t-[22px]' : ''} ${isLast ? 'rounded-b-[22px]' : ''} border-[var(--border)]`;

        return (
          <motion.div
            key={item.id}
            layout
            transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 28 }}
            className={`overflow-hidden border bg-[var(--surface)]/80 backdrop-blur-xl transition-colors ${radiusClass}`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenId(isOpen ? '' : item.id)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-[13px] font-semibold text-[var(--text-primary)] ${FOCUS}`}
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform duration-200 ${isOpen ? 'rotate-180 text-[var(--component-accent,#007aff)]' : ''}`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="answer"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, filter: 'blur(4px)', y: -4 }}
                  animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, filter: 'blur(3px)', transition: { duration: 0.12 } }}
                  transition={{ duration: 0.22 }}
                  className="px-4 pb-4 text-[12px] leading-relaxed text-[var(--text-secondary)]"
                >
                  {item.a}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
