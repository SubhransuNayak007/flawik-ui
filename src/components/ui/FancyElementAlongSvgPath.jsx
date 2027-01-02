import React, { createContext, useContext, useId, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const ElementAlongPathContext = createContext(null);

export function FancyElementAlongSvgPathItem({
  children,
  className = '',
  startOffset = 0,
  transition: itemTransition,
}) {
  const ctx = useContext(ElementAlongPathContext);
  if (!ctx) {
    throw new Error('FancyElementAlongSvgPathItem must be used within FancyElementAlongSvgPath');
  }

  const {
    path,
    animationType,
    scrollYProgress,
    scrollTransformValues,
    direction,
    transition: parentTransition,
    reducedMotion,
  } = ctx;

  const transition = itemTransition || parentTransition;
  const initialOffset = direction === 'normal' ? `${startOffset}%` : `${100 - startOffset}%`;
  const animateOffset = direction === 'normal' ? '100%' : '0%';
  const scp = useTransform(scrollYProgress, [0, 1], [
    `${scrollTransformValues[0]}%`,
    `${scrollTransformValues[1]}%`,
  ]);

  return (
    <motion.div
      className={`absolute top-0 left-0 ${className}`}
      initial={{ offsetDistance: initialOffset }}
      animate={
        reducedMotion
          ? { offsetDistance: initialOffset }
          : animationType === 'auto'
            ? { offsetDistance: animateOffset }
            : undefined
      }
      style={{
        offsetPath: `path('${path}')`,
        offsetDistance: animationType === 'scroll' ? scp : undefined,
      }}
      transition={reducedMotion ? { duration: 0 } : transition}
    >
      {children}
    </motion.div>
  );
}

export default function FancyElementAlongSvgPath({
  children,
  path,
  pathId,
  preserveAspectRatio = 'xMidYMid meet',
  showPath = true,
  className = '',
  width = '100%',
  height = '100%',
  viewBox = '0 0 320 140',
  animationType = 'auto',
  direction = 'normal',
  duration = 5,
  transition,
  scrollContainer,
  scrollOffset = ['start end', 'end start'],
  scrollTransformValues = [0, 100],
}) {
  const containerRef = useRef(null);
  const generatedId = useId();
  const id = pathId || `fancy-path-${generatedId}`;
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    container: scrollContainer || undefined,
    target: scrollContainer ? undefined : containerRef,
    offset: scrollOffset,
  });

  const resolvedTransition = transition || {
    duration,
    repeat: Infinity,
    ease: 'linear',
  };

  return (
    <ElementAlongPathContext.Provider
      value={{
        path,
        animationType,
        direction,
        scrollYProgress,
        scrollTransformValues,
        transition: resolvedTransition,
        reducedMotion: prefersReducedMotion,
      }}
    >
      <div ref={containerRef} className={`relative ${className}`}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={viewBox}
          width={width}
          height={height}
          preserveAspectRatio={preserveAspectRatio}
          className="h-full w-full"
        >
          <path
            id={id}
            d={path}
            fill="none"
            stroke={showPath ? 'var(--border-strong)' : 'none'}
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>
        {children}
      </div>
    </ElementAlongPathContext.Provider>
  );
}
