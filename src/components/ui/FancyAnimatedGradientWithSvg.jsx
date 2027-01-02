import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function useContainerDimensions(ref) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    let timeoutId;
    const update = () => {
      if (ref.current) {
        const { width, height } = ref.current.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };
    const debounced = () => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(update, 200);
    };
    update();
    window.addEventListener('resize', debounced);
    return () => {
      window.removeEventListener('resize', debounced);
      window.clearTimeout(timeoutId);
    };
  }, [ref]);

  return dimensions;
}

const DEFAULT_COLORS = [
  'var(--neutral-300, #d4d4d4)',
  'var(--neutral-400, #a3a3a3)',
  'var(--component-accent, #007aff)',
];

const BLOB_SEEDS = [
  { top: 8, left: 10, sizeMul: 0.9, dx: [0, 48, -32, 24, 0], dy: [0, -36, 40, -18, 0] },
  { top: 32, left: 42, sizeMul: 1.15, dx: [0, -44, 36, -28, 0], dy: [0, 34, -26, 42, 0] },
  { top: 18, left: 55, sizeMul: 0.85, dx: [0, 32, -46, 18, 0], dy: [0, 44, -24, -34, 0] },
  { top: 48, left: 18, sizeMul: 1.05, dx: [0, -28, 42, 16, 0], dy: [0, -42, 22, 36, 0] },
];

export default function FancyAnimatedGradientWithSvg({
  colors = DEFAULT_COLORS,
  speed = 6,
  blur = 'medium',
  className = '',
}) {
  const containerRef = useRef(null);
  const dimensions = useContainerDimensions(containerRef);
  const prefersReducedMotion = useReducedMotion();

  const circleSize = useMemo(
    () => Math.max(dimensions.width, dimensions.height, 240),
    [dimensions.width, dimensions.height]
  );

  const blurClass =
    blur === 'light' ? 'blur-2xl' : blur === 'medium' ? 'blur-3xl' : 'blur-[80px]';

  return (
    <div ref={containerRef} className={`absolute inset-0 overflow-hidden ${className}`}>
      <div className={`absolute inset-0 ${blurClass}`}>
        {colors.map((color, index) => {
          const seed = BLOB_SEEDS[index % BLOB_SEEDS.length];
          const size = Math.round(circleSize * seed.sizeMul);
          return (
            <motion.svg
              key={index}
              aria-hidden="true"
              className="pointer-events-none absolute will-change-transform"
              width={size}
              height={size}
              viewBox="0 0 100 100"
              style={{
                top: `${seed.top}%`,
                left: `${seed.left}%`,
                opacity: 0.55,
              }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      x: seed.dx,
                      y: seed.dy,
                      scale: [1, 1.08, 0.94, 1.04, 1],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: speed + index * 1.1,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
            >
              <circle cx="50" cy="50" r="50" fill={color} />
            </motion.svg>
          );
        })}
      </div>
    </div>
  );
}
