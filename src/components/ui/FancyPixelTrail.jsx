import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'framer-motion';

function useContainerSize(ref) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  useEffect(() => {
    const update = () => {
      if (ref.current) {
        const rect = ref.current.getBoundingClientRect();
        setSize({ width: rect.width, height: rect.height });
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [ref]);
  return size;
}

const PixelDot = React.memo(function PixelDot({
  id,
  size,
  fadeDuration,
  delay,
  pixelClassName,
  reducedMotion,
}) {
  const controls = useAnimationControls();

  const animatePixel = useCallback(() => {
    if (reducedMotion) {
      controls.set({ opacity: 0.5 });
      window.setTimeout(() => controls.set({ opacity: 0 }), fadeDuration);
      return;
    }
    controls.start({
      opacity: [1, 0],
      transition: { duration: fadeDuration / 1000, delay: delay / 1000 },
    });
  }, [controls, fadeDuration, delay, reducedMotion]);

  const setRef = useCallback(
    (node) => {
      if (node) {
        node.__animatePixel = animatePixel;
      }
    },
    [animatePixel]
  );

  return (
    <motion.div
      id={id}
      ref={setRef}
      className={pixelClassName}
      style={{ width: `${size}px`, height: `${size}px` }}
      initial={{ opacity: 0 }}
      animate={controls}
    />
  );
});

export default function FancyPixelTrail({
  pixelSize = 24,
  fadeDuration = 500,
  delay = 0,
  className = '',
  pixelClassName = 'bg-[var(--component-accent,#007aff)]',
}) {
  const containerRef = useRef(null);
  const dimensions = useContainerSize(containerRef);
  const trailId = useId();
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = useCallback(
    (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.floor((e.clientX - rect.left) / pixelSize);
      const y = Math.floor((e.clientY - rect.top) / pixelSize);
      const el = document.getElementById(`${trailId}-pixel-${x}-${y}`);
      if (el && typeof el.__animatePixel === 'function') {
        el.__animatePixel();
      }
    },
    [pixelSize, trailId]
  );

  const columns = useMemo(
    () => Math.ceil(dimensions.width / pixelSize),
    [dimensions.width, pixelSize]
  );
  const rows = useMemo(
    () => Math.ceil(dimensions.height / pixelSize),
    [dimensions.height, pixelSize]
  );

  return (
    <div
      ref={containerRef}
      className={`pointer-events-auto absolute inset-0 h-full w-full overflow-hidden ${className}`}
      onMouseMove={handlePointerMove}
      onTouchMove={(e) => {
        if (e.touches[0]) handlePointerMove(e.touches[0]);
      }}
    >
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex">
          {Array.from({ length: columns }).map((__, colIndex) => (
            <PixelDot
              key={`${colIndex}-${rowIndex}`}
              id={`${trailId}-pixel-${colIndex}-${rowIndex}`}
              size={pixelSize}
              fadeDuration={fadeDuration}
              delay={delay}
              pixelClassName={pixelClassName}
              reducedMotion={prefersReducedMotion}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
