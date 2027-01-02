import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion';

export default function FancyElasticLine({
  isVertical = false,
  grabThreshold = 14,
  releaseThreshold = 90,
  strokeWidth = 2,
  transition = { type: 'spring', stiffness: 300, damping: 8 },
  animateInTransition = { duration: 0.35, ease: 'easeInOut' },
  className = '',
}) {
  const containerRef = useRef(null);
  const pathRef = useRef(null);
  const [dims, setDims] = useState({ width: 320, height: 120 });
  const prefersReducedMotion = useReducedMotion();
  const [hasAnimatedIn, setHasAnimatedIn] = useState(Boolean(prefersReducedMotion));
  const [isGrabbed, setIsGrabbed] = useState(false);
  const controlPointRef = useRef({ x: 160, y: 60 });

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          setDims({ width: rect.width, height: rect.height });
        }
      }
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const x = useMotionValue(dims.width / 2);
  const y = useMotionValue(dims.height / 2);
  const pathLength = useMotionValue(prefersReducedMotion ? 1 : 0);

  useEffect(() => {
    if (!hasAnimatedIn && dims.width > 0 && dims.height > 0) {
      animate(pathLength, 1, {
        ...animateInTransition,
        onComplete: () => setHasAnimatedIn(true),
      });
    }
    x.jump(dims.width / 2);
    y.jump(dims.height / 2);
  }, [dims, hasAnimatedIn, animateInTransition, pathLength, x, y]);

  useEffect(() => {
    if (!isGrabbed && hasAnimatedIn) {
      x.jump(x.get());
      y.jump(y.get());
      const t = prefersReducedMotion ? { duration: 0 } : transition;
      animate(x, dims.width / 2, t);
      animate(y, dims.height / 2, t);
    }
  }, [isGrabbed, hasAnimatedIn, dims.width, dims.height, transition, x, y, prefersReducedMotion]);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const clampedRelease = Math.min(
      releaseThreshold,
      isVertical ? dims.width / 2 : dims.height / 2
    );

    if (isVertical) {
      const midX = dims.width / 2;
      const dist = Math.abs(px - midX);
      controlPointRef.current = { x: midX + 2.0 * (px - midX), y: py };
      if (!isGrabbed && dist < grabThreshold) setIsGrabbed(true);
      else if (isGrabbed && dist > clampedRelease) setIsGrabbed(false);
    } else {
      const midY = dims.height / 2;
      const dist = Math.abs(py - midY);
      controlPointRef.current = { x: px, y: midY + 2.0 * (py - midY) };
      if (!isGrabbed && dist < grabThreshold) setIsGrabbed(true);
      else if (isGrabbed && dist > clampedRelease) setIsGrabbed(false);
    }
  };

  useAnimationFrame(() => {
    if (isGrabbed) {
      x.jump(controlPointRef.current.x);
      y.jump(controlPointRef.current.y);
    }
    const cx = hasAnimatedIn ? x.get() : dims.width / 2;
    const cy = hasAnimatedIn ? y.get() : dims.height / 2;
    if (pathRef.current) {
      pathRef.current.setAttribute(
        'd',
        isVertical
          ? `M${dims.width / 2} 0 Q${cx} ${cy} ${dims.width / 2} ${dims.height}`
          : `M0 ${dims.height / 2} Q${cx} ${cy} ${dims.width} ${dims.height / 2}`
      );
    }
  });

  return (
    <svg
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setIsGrabbed(false)}
      className={`h-full w-full touch-none ${className}`}
      viewBox={`0 0 ${dims.width} ${dims.height}`}
      preserveAspectRatio="none"
    >
      <motion.path
        ref={pathRef}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        style={{ pathLength }}
        fill="none"
      />
    </svg>
  );
}
