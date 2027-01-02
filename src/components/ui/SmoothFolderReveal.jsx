import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const ASPECT = 0.78;
const FLAP_TOP_RATIO = 0.44;
const CARD_WIDTH_RATIO = 0.6;
const CARD_HEIGHT_RATIO = 0.5;
const CARD_BOTTOM_RATIO = 0.16;
const FAN_LIFT_RATIO = 0.36;
const CLOSED_SCALE = 0.97;
const FLAP_OPEN_ROTATE_X = -32;
const STAGGER_STEP = 0.035;
const CLOSE_STAGGER_STEP = 0.018;
const PERSPECTIVE = 1000;
const BACK_PANEL_PATH =
  'M 0 14 Q 0 0 14 0 L 108 0 Q 118 0 124 8 L 137 25 Q 143 33 153 33 L 306 33 Q 320 33 320 47 L 320 236 Q 320 250 306 250 L 14 250 Q 0 250 0 236 Z';

const FOLDER_SKINS = {
  slate: {
    back: '#525252',
    backDeep: '#404040',
    edge: '#d4d4d4',
    flap: '#737373',
    flapDeep: '#525252',
    label: '#fafafa',
  },
  blue: {
    back: '#0071eb',
    backDeep: '#005ec4',
    edge: '#99c9ff',
    flap: '#1a88ff',
    flapDeep: '#007aff',
    label: '#ffffff',
  },
};

const OPEN_TRANSITION = { bounce: 0.1, duration: 0.25, type: 'spring' };
const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFolderReveal — interactive 3D-hinged folder that fans out stacked
 * preview cards on hover, focus, or click.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFolderReveal({
  className = '',
  color = 'slate',
  items = [],
  label = 'Folder',
  onOpenChange,
  open: openProp,
  rotation = 7,
  size = 240,
  spread = 56,
  trigger = 'hover',
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = openProp !== undefined;
  const open = isControlled ? openProp : internalOpen;
  const isHoverCapableRef = useRef(false);
  const gradientId = useId();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    isHoverCapableRef.current = mediaQuery.matches;
    const handleChange = (event) => {
      isHoverCapableRef.current = event.matches;
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const setOpen = useCallback(
    (next) => {
      if (!isControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const height = size * ASPECT;
  const flapHeight = height * (1 - FLAP_TOP_RATIO);
  const cardWidth = size * CARD_WIDTH_RATIO;
  const cardHeight = height * CARD_HEIGHT_RATIO;
  const skin = FOLDER_SKINS[color] ?? FOLDER_SKINS.slate;
  const itemCount = items.length;
  const center = (itemCount - 1) / 2;
  const topCardId = items.at(-1)?.id;

  return (
    <div
      className={cn('relative select-none', className)}
      onMouseEnter={() => {
        if (trigger === 'hover' && isHoverCapableRef.current) setOpen(true);
      }}
      onMouseLeave={() => {
        if (trigger === 'hover' && isHoverCapableRef.current) setOpen(false);
      }}
      style={{ height, perspective: shouldReduceMotion ? undefined : PERSPECTIVE, width: size }}
    >
      <motion.div
        animate={{ opacity: open ? 0.5 : 0.25, scaleX: open ? 1.06 : 0.88 }}
        aria-hidden="true"
        className="absolute -bottom-3 left-1/2 h-5 w-[88%] -translate-x-1/2 rounded-[50%] bg-black/35 blur-lg"
        initial={false}
        transition={shouldReduceMotion ? { duration: 0 } : OPEN_TRANSITION}
      />

      <svg aria-hidden="true" className="absolute inset-0 h-full w-full" fill="none" viewBox="0 0 320 250">
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={skin.back} />
            <stop offset="100%" stopColor={skin.backDeep} />
          </linearGradient>
        </defs>
        <path d={BACK_PANEL_PATH} fill={`url(#${gradientId})`} />
      </svg>

      <span
        aria-hidden="true"
        className="absolute top-0 left-0 flex items-center truncate px-3 text-[11px] font-semibold tracking-[0.01em]"
        style={{ color: skin.label, height: height * 0.132, maxWidth: size * 0.34 }}
      >
        {label}
      </span>

      <div
        aria-hidden={!open}
        className="pointer-events-none absolute inset-x-0 flex justify-center"
        style={{ bottom: height * CARD_BOTTOM_RATIO, zIndex: 10 }}
      >
        {items.map((item, index) => {
          const offset = index - center;
          const isTopCard = item.id === topCardId;
          return (
            <motion.div
              animate={
                open
                  ? {
                      opacity: 1,
                      rotate: shouldReduceMotion ? 0 : offset * rotation,
                      scale: 1,
                      x: shouldReduceMotion ? 0 : offset * spread,
                      y: shouldReduceMotion ? 0 : -height * FAN_LIFT_RATIO,
                    }
                  : {
                      opacity: isTopCard || shouldReduceMotion ? 1 : 0,
                      rotate: 0,
                      scale: CLOSED_SCALE,
                      x: 0,
                      y: 0,
                    }
              }
              className="absolute bottom-0 origin-bottom overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface)] shadow-md"
              initial={false}
              key={item.id}
              style={{ backgroundColor: item.color, height: cardHeight, width: cardWidth, zIndex: index }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      ...OPEN_TRANSITION,
                      delay: open ? index * STAGGER_STEP : (itemCount - 1 - index) * CLOSE_STAGGER_STEP,
                    }
              }
            >
              {item.content}
            </motion.div>
          );
        })}
      </div>

      <motion.button
        animate={shouldReduceMotion ? { rotateX: 0 } : { rotateX: open ? FLAP_OPEN_ROTATE_X : 0 }}
        aria-expanded={open}
        aria-label={label}
        className="absolute inset-x-0 bottom-0 cursor-pointer rounded-t-[8px] rounded-b-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2"
        initial={false}
        onBlur={() => {
          if (trigger === 'hover') setOpen(false);
        }}
        onClick={() => {
          if (trigger === 'click' || !isHoverCapableRef.current) setOpen(!open);
        }}
        onFocus={(event) => {
          if (trigger === 'hover' && event.currentTarget.matches(':focus-visible')) setOpen(true);
        }}
        onKeyDown={(event) => {
          if (open && event.key === 'Escape') {
            event.preventDefault();
            setOpen(false);
          } else if (trigger === 'hover' && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            setOpen(!open);
          }
        }}
        style={{
          backgroundImage: `linear-gradient(to bottom, ${skin.flap}, ${skin.flapDeep})`,
          boxShadow: `inset 0 1px 0 ${skin.edge}, 0 8px 18px -10px rgba(0,0,0,0.4)`,
          height: flapHeight,
          transformOrigin: 'bottom',
          transformStyle: 'preserve-3d',
          zIndex: 20,
        }}
        transition={shouldReduceMotion ? { duration: 0 } : OPEN_TRANSITION}
        type="button"
      />
    </div>
  );
}
