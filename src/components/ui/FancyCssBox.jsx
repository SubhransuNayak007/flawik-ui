import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';

function CubeFace({ transform, className = '', showBackface = false, children, style }) {
  return (
    <div
      className={`absolute ${showBackface ? 'backface-visible' : 'backface-hidden'} ${className}`}
      style={{ transform, ...style }}
    >
      {children}
    </div>
  );
}

const FancyCssBox = forwardRef(function FancyCssBox(
  {
    width = 160,
    height = 160,
    depth = 160,
    className = '',
    perspective = 600,
    stiffness = 120,
    damping = 26,
    showBackface = false,
    faces = {},
    draggable = true,
    ...props
  },
  ref
) {
  const isDragging = useRef(false);
  const startPosition = useRef({ x: 0, y: 0 });
  const startRotation = useRef({ x: -18, y: 24 });
  const prefersReducedMotion = useReducedMotion();

  const baseRotateX = useMotionValue(-18);
  const baseRotateY = useMotionValue(24);

  const springConfig = prefersReducedMotion
    ? { stiffness: 1000, damping: 100 }
    : { stiffness, damping };

  const springRotateX = useSpring(baseRotateX, springConfig);
  const springRotateY = useSpring(baseRotateY, springConfig);
  const currentRotation = useRef({ x: -18, y: 24 });

  useImperativeHandle(
    ref,
    () => ({
      showFront: () => {
        baseRotateX.set(0);
        baseRotateY.set(0);
      },
      showBack: () => {
        baseRotateX.set(0);
        baseRotateY.set(180);
      },
      showLeft: () => {
        baseRotateX.set(0);
        baseRotateY.set(-90);
      },
      showRight: () => {
        baseRotateX.set(0);
        baseRotateY.set(90);
      },
      showTop: () => {
        baseRotateX.set(-90);
        baseRotateY.set(0);
      },
      showBottom: () => {
        baseRotateX.set(90);
        baseRotateY.set(0);
      },
      rotateTo: (x, y) => {
        baseRotateX.set(x);
        baseRotateY.set(y);
      },
      getCurrentRotation: () => currentRotation.current,
    }),
    [baseRotateX, baseRotateY]
  );

  const transform = useTransform(
    [springRotateX, springRotateY],
    ([x, y]) => `translateZ(-${depth / 2}px) rotateX(${x}deg) rotateY(${y}deg)`
  );

  const handleStart = useCallback(
    (e) => {
      if (!draggable) return;
      isDragging.current = true;
      const point = 'touches' in e ? e.touches[0] : e;
      startPosition.current = { x: point.clientX, y: point.clientY };
      startRotation.current = { x: baseRotateX.get(), y: baseRotateY.get() };
    },
    [draggable, baseRotateX, baseRotateY]
  );

  const handleMove = useCallback(
    (e) => {
      if (!isDragging.current) return;
      const point = 'touches' in e ? e.touches[0] : e;
      const deltaX = point.clientX - startPosition.current.x;
      const deltaY = point.clientY - startPosition.current.y;
      baseRotateX.set(startRotation.current.x - deltaY / 2);
      baseRotateY.set(startRotation.current.y + deltaX / 2);
    },
    [baseRotateX, baseRotateY]
  );

  const handleEnd = useCallback(() => {
    isDragging.current = false;
  }, []);

  useEffect(() => {
    if (!draggable) return undefined;
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleEnd);
    window.addEventListener('touchmove', handleMove);
    window.addEventListener('touchend', handleEnd);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [draggable, handleMove, handleEnd]);

  useEffect(() => {
    const unsubX = baseRotateX.on('change', (v) => {
      currentRotation.current.x = v;
    });
    const unsubY = baseRotateY.on('change', (v) => {
      currentRotation.current.y = v;
    });
    return () => {
      unsubX();
      unsubY();
    };
  }, [baseRotateX, baseRotateY]);

  return (
    <div
      className={`select-none ${draggable ? 'cursor-grab active:cursor-grabbing' : ''} ${className}`}
      style={{ width, height, perspective: `${perspective}px` }}
      onMouseDown={handleStart}
      onTouchStart={handleStart}
      {...props}
    >
      <motion.div className="relative h-full w-full [transform-style:preserve-3d]" style={{ transform }}>
        <CubeFace transform={`rotateY(0deg) translateZ(${depth / 2}px)`} style={{ width, height }} showBackface={showBackface}>
          {faces.front}
        </CubeFace>
        <CubeFace transform={`rotateY(180deg) translateZ(${depth / 2}px)`} style={{ width, height }} showBackface={showBackface}>
          {faces.back}
        </CubeFace>
        <CubeFace
          transform={`rotateY(90deg) translateZ(${width / 2}px)`}
          style={{ width: depth, height, left: (width - depth) / 2 }}
          showBackface={showBackface}
        >
          {faces.right}
        </CubeFace>
        <CubeFace
          transform={`rotateY(-90deg) translateZ(${width / 2}px)`}
          style={{ width: depth, height, left: (width - depth) / 2 }}
          showBackface={showBackface}
        >
          {faces.left}
        </CubeFace>
        <CubeFace
          transform={`rotateX(90deg) translateZ(${height / 2}px)`}
          style={{ width, height: depth, top: (height - depth) / 2 }}
          showBackface={showBackface}
        >
          {faces.top}
        </CubeFace>
        <CubeFace
          transform={`rotateX(-90deg) translateZ(${height / 2}px)`}
          style={{ width, height: depth, top: (height - depth) / 2 }}
          showBackface={showBackface}
        >
          {faces.bottom}
        </CubeFace>
      </motion.div>
    </div>
  );
});

export default FancyCssBox;
