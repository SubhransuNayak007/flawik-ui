import React, {
  forwardRef,
  memo,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

const CubeFace = memo(function CubeFace({ transform, className = '', children, style, debug }) {
  return (
    <div
      className={`absolute overflow-hidden ${debug ? 'opacity-60' : ''} ${className}`}
      style={{ transform, ...style }}
    >
      {children}
    </div>
  );
});

const MediaRenderer = memo(function MediaRenderer({ item, className = '', debug = false }) {
  if (!item) return null;
  if (!debug) {
    if (item.type === 'video') {
      return (
        <video
          src={item.src}
          poster={item.poster}
          className={`h-full w-full object-cover ${className}`}
          muted
          loop
          autoPlay
        />
      );
    }
    return (
      <img
        src={item.src}
        alt={item.alt || ''}
        draggable={false}
        className={`h-full w-full object-cover grayscale ${className}`}
      />
    );
  }
  return (
    <div
      className={`flex h-full w-full items-center justify-center border border-[var(--border)] bg-[var(--sunken)] text-xl font-semibold text-[var(--text-primary)] ${className}`}
    >
      {item.id}
    </div>
  );
});

const FancyBoxCarousel = forwardRef(function FancyBoxCarousel(
  {
    items = [],
    width = 240,
    height = 240,
    className = '',
    perspective = 600,
    debug = false,
    direction = 'left',
    transition = { duration: 0.9, ease: [0.953, 0.001, 0.019, 0.995] },
    snapTransition = { type: 'spring', damping: 30, stiffness: 200 },
    dragSpring = { stiffness: 200, damping: 30 },
    autoPlay = false,
    autoPlayInterval = 3000,
    onIndexChange,
    enableDrag = true,
    dragSensitivity = 0.5,
    ...props
  },
  ref
) {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [currentFrontFaceIndex, setCurrentFrontFaceIndex] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const activeTransition = useMemo(
    () => (prefersReducedMotion ? { duration: 0 } : transition),
    [prefersReducedMotion, transition]
  );

  const [prevIndex, setPrevIndex] = useState(Math.max(0, items.length - 1));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [nextIndex, setNextIndex] = useState(items.length > 1 ? 1 : 0);
  const [afterNextIndex, setAfterNextIndex] = useState(items.length > 2 ? 2 : 0);
  const [currentRotation, setCurrentRotation] = useState(0);

  const isRotating = useRef(false);
  const pendingIndexChange = useRef(null);
  const isDragging = useRef(false);
  const startPosition = useRef({ x: 0, y: 0 });
  const startRotation = useRef(0);

  const baseRotateX = useMotionValue(0);
  const baseRotateY = useMotionValue(0);
  const springRotateX = useSpring(baseRotateX, dragSpring);
  const springRotateY = useSpring(baseRotateY, dragSpring);

  const handleAnimationComplete = useCallback(
    (triggeredBy) => {
      if (isRotating.current && pendingIndexChange.current !== null && items.length > 0) {
        isRotating.current = false;
        const newFrontFaceIndex =
          triggeredBy === 'next'
            ? (currentFrontFaceIndex + 1) % 4
            : (currentFrontFaceIndex - 1 + 4) % 4;
        const currentBackFaceIndex =
          triggeredBy === 'next' ? (newFrontFaceIndex + 2) % 4 : (newFrontFaceIndex + 3) % 4;

        setCurrentItemIndex(pendingIndexChange.current);
        onIndexChange?.(pendingIndexChange.current);

        const indexOffset = triggeredBy === 'next' ? 2 : -1;
        const targetIdx = (pendingIndexChange.current + indexOffset + items.length) % items.length;
        if (currentBackFaceIndex === 0) setPrevIndex(targetIdx);
        else if (currentBackFaceIndex === 1) setCurrentIndex(targetIdx);
        else if (currentBackFaceIndex === 2) setNextIndex(targetIdx);
        else if (currentBackFaceIndex === 3) setAfterNextIndex(targetIdx);

        pendingIndexChange.current = null;
        setCurrentFrontFaceIndex(newFrontFaceIndex);
      }
    },
    [currentFrontFaceIndex, items.length, onIndexChange]
  );

  const handleDragStart = useCallback(
    (e) => {
      if (!enableDrag || isRotating.current) return;
      isDragging.current = true;
      const point = 'touches' in e ? e.touches[0] : e;
      startPosition.current = { x: point.clientX, y: point.clientY };
      startRotation.current = currentRotation;
      e.preventDefault();
    },
    [enableDrag, currentRotation]
  );

  const handleDragMove = useCallback(
    (e) => {
      if (!isDragging.current || isRotating.current) return;
      const point = 'touches' in e ? e.touches[0] : e;
      const deltaX = point.clientX - startPosition.current.x;
      const deltaY = point.clientY - startPosition.current.y;
      const isVertical = direction === 'top' || direction === 'bottom';
      const delta = isVertical ? deltaY : deltaX;
      const rotationDelta = (delta * dragSensitivity) / 2;

      let newRotation = startRotation.current;
      newRotation += direction === 'top' || direction === 'right' ? rotationDelta : -rotationDelta;
      newRotation = Math.max(
        startRotation.current - 120,
        Math.min(startRotation.current + 120, newRotation)
      );

      if (isVertical) baseRotateX.set(newRotation);
      else baseRotateY.set(newRotation);
    },
    [direction, dragSensitivity, baseRotateX, baseRotateY]
  );

  const handleDragEnd = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const isVertical = direction === 'top' || direction === 'bottom';
    const currentValue = isVertical ? baseRotateX.get() : baseRotateY.get();
    const snappedRotation = Math.round(currentValue / 90) * 90;
    const steps = Math.round((snappedRotation - currentRotation) / 90);
    const targetMotionValue = isVertical ? baseRotateX : baseRotateY;

    if (steps !== 0 && items.length > 0) {
      isRotating.current = true;
      let newItemIndex = currentItemIndex;
      for (let i = 0; i < Math.abs(steps); i += 1) {
        newItemIndex =
          steps > 0
            ? (newItemIndex + 1) % items.length
            : newItemIndex === 0
              ? items.length - 1
              : newItemIndex - 1;
      }
      pendingIndexChange.current = newItemIndex;
      animate(targetMotionValue, snappedRotation, {
        ...snapTransition,
        onComplete: () => {
          handleAnimationComplete(steps > 0 ? 'next' : 'prev');
          setCurrentRotation(snappedRotation);
        },
      });
    } else {
      animate(targetMotionValue, currentRotation, snapTransition);
    }
  }, [
    direction,
    baseRotateX,
    baseRotateY,
    currentRotation,
    currentItemIndex,
    items.length,
    snapTransition,
    handleAnimationComplete,
  ]);

  useEffect(() => {
    if (!enableDrag) return undefined;
    window.addEventListener('mousemove', handleDragMove);
    window.addEventListener('mouseup', handleDragEnd);
    window.addEventListener('touchmove', handleDragMove);
    window.addEventListener('touchend', handleDragEnd);
    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchmove', handleDragMove);
      window.removeEventListener('touchend', handleDragEnd);
    };
  }, [enableDrag, handleDragMove, handleDragEnd]);

  const rotateBy = useCallback(
    (stepDir) => {
      if (items.length === 0 || isRotating.current) return;
      isRotating.current = true;
      const newIndex =
        stepDir === 'next'
          ? (currentItemIndex + 1) % items.length
          : currentItemIndex === 0
            ? items.length - 1
            : currentItemIndex - 1;
      pendingIndexChange.current = newIndex;

      const isVertical = direction === 'top' || direction === 'bottom';
      const sign =
        stepDir === 'next'
          ? direction === 'top' || direction === 'right'
            ? 1
            : -1
          : direction === 'top' || direction === 'right'
            ? -1
            : 1;
      const nextRot = currentRotation + sign * 90;
      const mv = isVertical ? baseRotateX : baseRotateY;

      animate(mv, nextRot, {
        ...activeTransition,
        onComplete: () => {
          handleAnimationComplete(stepDir);
          setCurrentRotation(nextRot);
        },
      });
    },
    [
      items.length,
      currentItemIndex,
      direction,
      currentRotation,
      baseRotateX,
      baseRotateY,
      activeTransition,
      handleAnimationComplete,
    ]
  );

  const next = useCallback(() => rotateBy('next'), [rotateBy]);
  const prev = useCallback(() => rotateBy('prev'), [rotateBy]);

  useImperativeHandle(
    ref,
    () => ({
      next,
      prev,
      getCurrentItemIndex: () => currentItemIndex,
    }),
    [next, prev, currentItemIndex]
  );

  const depth = useMemo(
    () => (direction === 'top' || direction === 'bottom' ? height : width),
    [direction, width, height]
  );

  const transform = useTransform([springRotateX, springRotateY], ([x, y]) => {
    const rx = isDragging.current ? x : baseRotateX.get();
    const ry = isDragging.current ? y : baseRotateY.get();
    return `translateZ(-${depth / 2}px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  });

  const faceTransforms = useMemo(() => {
    switch (direction) {
      case 'top':
        return [
          `rotateX(90deg) translateZ(${height / 2}px)`,
          `rotateY(0deg) translateZ(${depth / 2}px)`,
          `rotateX(-90deg) translateZ(${height / 2}px)`,
          `rotateY(180deg) translateZ(${depth / 2}px) rotateZ(180deg)`,
        ];
      case 'right':
        return [
          `rotateY(90deg) translateZ(${width / 2}px)`,
          `rotateY(0deg) translateZ(${depth / 2}px)`,
          `rotateY(-90deg) translateZ(${width / 2}px)`,
          `rotateY(180deg) translateZ(${depth / 2}px)`,
        ];
      case 'bottom':
        return [
          `rotateX(-90deg) translateZ(${height / 2}px)`,
          `rotateY(0deg) translateZ(${depth / 2}px)`,
          `rotateX(90deg) translateZ(${height / 2}px)`,
          `rotateY(180deg) translateZ(${depth / 2}px) rotateZ(180deg)`,
        ];
      case 'left':
      default:
        return [
          `rotateY(-90deg) translateZ(${width / 2}px)`,
          `rotateY(0deg) translateZ(${depth / 2}px)`,
          `rotateY(90deg) translateZ(${width / 2}px)`,
          `rotateY(180deg) translateZ(${depth / 2}px)`,
        ];
    }
  }, [direction, width, height, depth]);

  useEffect(() => {
    if (!autoPlay || items.length === 0) return undefined;
    const interval = window.setInterval(next, autoPlayInterval);
    return () => window.clearInterval(interval);
  }, [autoPlay, items.length, next, autoPlayInterval]);

  const handleKeyDown = useCallback(
    (e) => {
      if (isRotating.current) return;
      if ((e.key === 'ArrowLeft' && (direction === 'left' || direction === 'right')) ||
          (e.key === 'ArrowUp' && (direction === 'top' || direction === 'bottom'))) {
        e.preventDefault();
        prev();
      } else if ((e.key === 'ArrowRight' && (direction === 'left' || direction === 'right')) ||
                 (e.key === 'ArrowDown' && (direction === 'top' || direction === 'bottom'))) {
        e.preventDefault();
        next();
      }
    },
    [direction, next, prev]
  );

  return (
    <div
      className={`relative rounded-xl focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${enableDrag ? 'cursor-grab active:cursor-grabbing' : ''} ${className}`}
      style={{ width, height, perspective: `${perspective}px` }}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label={`3D carousel with ${items.length} items`}
      onMouseDown={handleDragStart}
      onTouchStart={handleDragStart}
      {...props}
    >
      <motion.div className="relative h-full w-full [transform-style:preserve-3d]" style={{ transform }}>
        <CubeFace transform={faceTransforms[0]} style={{ width, height }} debug={debug}>
          <MediaRenderer item={items[prevIndex]} debug={debug} />
        </CubeFace>
        <CubeFace transform={faceTransforms[1]} style={{ width, height }} debug={debug}>
          <MediaRenderer item={items[currentIndex]} debug={debug} />
        </CubeFace>
        <CubeFace transform={faceTransforms[2]} style={{ width, height }} debug={debug}>
          <MediaRenderer item={items[nextIndex]} debug={debug} />
        </CubeFace>
        <CubeFace transform={faceTransforms[3]} style={{ width, height }} debug={debug}>
          <MediaRenderer item={items[afterNextIndex]} debug={debug} />
        </CubeFace>
      </motion.div>
    </div>
  );
});

export default FancyBoxCarousel;
