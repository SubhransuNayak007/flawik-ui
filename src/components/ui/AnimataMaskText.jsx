import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const CIRCLE_MASK =
  'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Ccircle cx=%2750%27 cy=%2750%27 r=%2750%27 fill=%27black%27/%3E%3C/svg%3E")';

function useMousePosition(ref, callback) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const handleMouseMove = (event) => {
      const rect = el.getBoundingClientRect();
      callback({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });
    };
    el.addEventListener('mousemove', handleMouseMove);
    return () => el.removeEventListener('mousemove', handleMouseMove);
  }, [ref, callback]);
}

/**
 * AnimataMaskText — pointer-following circular spotlight mask revealing alternate copy underneath.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataMaskText({
  revealText = 'Miso is awake!',
  originalText = 'Quiet reading room',
  className = '',
}) {
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef(null);
  const [{ x, y }, setMousePosition] = useState({ x: 140, y: 90 });
  const reduceMotion = useReducedMotion();
  useMousePosition(containerRef, setMousePosition);
  const size = isHovered ? 240 : 48;

  const common =
    'flex h-full w-full items-center justify-center px-6 text-center text-3xl font-semibold leading-snug';

  return (
    <div
      className={cn(
        'relative h-48 w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]',
        className,
      )}
      ref={containerRef}
    >
      <motion.div
        className={cn(common, 'absolute inset-0 bg-[var(--component-accent-fill)] text-white')}
        style={{
          maskImage: CIRCLE_MASK,
          WebkitMaskImage: CIRCLE_MASK,
          maskRepeat: 'no-repeat',
          WebkitMaskRepeat: 'no-repeat',
        }}
        animate={{
          WebkitMaskPosition: `${x - size / 2}px ${y - size / 2}px`,
          maskPosition: `${x - size / 2}px ${y - size / 2}px`,
          WebkitMaskSize: `${size}px`,
          maskSize: `${size}px`,
        }}
        transition={reduceMotion ? { duration: 0 } : { type: 'tween', ease: 'backOut', duration: 0.4 }}
      >
        <p
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="cursor-default select-none"
        >
          {revealText}
        </p>
      </motion.div>

      <div className={cn(common, 'text-[var(--text-primary)]')}>{originalText}</div>
    </div>
  );
}
