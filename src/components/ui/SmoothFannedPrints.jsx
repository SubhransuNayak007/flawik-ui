import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const SPRING_DEFAULT = { bounce: 0.1, duration: 0.36, type: 'spring' };
const DURATION_INSTANT = { duration: 0 };
const cn = (...args) => args.filter(Boolean).join(' ');

/**
 * SmoothFannedPrints — fanned deck of photo prints that lift and part
 * when hovered, focused, or selected.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothFannedPrints({
  images = [],
  onSelection,
  className = '',
  ...props
}) {
  const reduced = Boolean(useReducedMotion());
  const [hover, setHover] = useState(null);
  const [focus, setFocus] = useState(null);
  const [chosen, setChosen] = useState(null);
  const active = images.findIndex(({ src, alt }, idx) => `${src}-${idx}` === (hover ?? focus ?? chosen));
  const width = Math.min(37, 92 / (1 + 0.79 * Math.max(0, images.length - 1)));
  const stride = width * 0.79;
  const middle = (images.length - 1) / 2;
  const transition = reduced ? DURATION_INSTANT : SPRING_DEFAULT;

  return (
    <div {...props} className={cn('relative isolate aspect-[1.93] min-h-44 w-full max-w-xl', className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [perspective:680px]">
        {images.map((image, index) => {
          const slot = index - middle;
          const offset = middle > 0 ? slot / middle : 0;
          const raised = active === index;
          const key = `${image.src}-${index}`;
          return (
            <motion.div
              key={key}
              animate={{
                rotate: raised ? 0 : offset * 15,
                rotateY: raised || reduced ? 0 : -offset * 8,
                scale: raised ? 1.12 : 1,
                x: active < 0 || raised ? 0 : `${Math.sign(index - active) * 7}%`,
                y: `${offset ** 2 * 13 - (raised ? 19 : 0)}%`,
              }}
              className={cn(
                'absolute top-1/2 aspect-[0.8] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-md sm:p-1.5',
                focus === key && 'ring-2 ring-[var(--component-accent,#007aff)] ring-offset-2 ring-offset-[var(--bg)]',
              )}
              initial={false}
              style={{
                left: `${50 + slot * stride}%`,
                width: `${width}%`,
                zIndex: raised ? images.length + 1 : images.length - Math.abs(slot),
              }}
              transition={transition}
            >
              <img
                alt=""
                className="size-full rounded-lg object-cover"
                draggable={false}
                src={image.src}
              />
            </motion.div>
          );
        })}
      </div>
      {images.map((image, index) => {
        const key = `${image.src}-${index}`;
        return (
          <button
            key={key}
            aria-label={image.alt}
            aria-pressed={chosen === key}
            className="absolute inset-y-[16%] z-20 min-w-8 -translate-x-1/2 cursor-pointer appearance-none bg-transparent focus-visible:outline-none"
            onBlur={() => setFocus(null)}
            onClick={() => {
              setChosen(chosen === key ? null : key);
              onSelection?.(index);
            }}
            onFocus={(event) => {
              if (event.currentTarget.matches(':focus-visible')) setFocus(key);
            }}
            onPointerEnter={(event) => {
              if (
                event.pointerType === 'mouse' &&
                window.matchMedia('(hover: hover) and (pointer: fine)').matches
              ) {
                setHover(key);
              }
            }}
            onPointerLeave={() => setHover((value) => (value === key ? null : value))}
            style={{
              left: `${50 + (index - middle) * stride}%`,
              width: `${images.length <= 1 ? width : stride}%`,
            }}
            type="button"
          />
        );
      })}
    </div>
  );
}
