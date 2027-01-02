import React, { useCallback, useEffect, useId, useMemo, useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const wrap = (min, max, value) => {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
};

function MarqueePathItem({
  child,
  repeatIndex,
  itemIndex,
  totalItems,
  baseOffset,
  path,
  easing,
  enableRollingZIndex,
  zIndexBase,
  zIndexRange,
  draggable,
  grabCursor,
  isHoveredRef,
}) {
  const itemOffset = useTransform(baseOffset, (v) => {
    const position = (itemIndex * 100) / Math.max(1, totalItems);
    const wrappedValue = wrap(0, 100, v + position);
    return `${easing ? easing(wrappedValue / 100) * 100 : wrappedValue}%`;
  });

  const currentOffsetDistance = useMotionValue(0);

  useEffect(() => {
    const unsub = itemOffset.on('change', (val) => {
      const match = String(val).match(/^([\d.]+)%$/);
      if (match && match[1]) {
        currentOffsetDistance.set(parseFloat(match[1]));
      }
    });
    return unsub;
  }, [itemOffset, currentOffsetDistance]);

  const zIndex = useTransform(currentOffsetDistance, (val) => {
    if (!enableRollingZIndex) return undefined;
    return Math.floor(zIndexBase + (val / 100) * zIndexRange);
  });

  return (
    <motion.div
      className={`absolute top-0 left-0 will-change-transform ${draggable && grabCursor ? 'cursor-grab' : ''}`}
      style={{
        offsetPath: `path('${path}')`,
        offsetDistance: itemOffset,
        zIndex: enableRollingZIndex ? zIndex : undefined,
        backfaceVisibility: 'hidden',
      }}
      aria-hidden={repeatIndex > 0}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
    >
      {child}
    </motion.div>
  );
}

export default function FancyMarqueeAlongSvgPath({
  children,
  className = '',
  path,
  pathId,
  preserveAspectRatio = 'xMidYMid meet',
  showPath = true,
  width = '100%',
  height = '100%',
  viewBox = '0 0 320 140',
  baseVelocity = 8,
  direction = 'normal',
  easing,
  slowdownOnHover = true,
  slowDownFactor = 0.25,
  slowDownSpringConfig = { damping: 50, stiffness: 400 },
  useScrollVelocity = false,
  scrollAwareDirection = false,
  scrollSpringConfig = { damping: 50, stiffness: 400 },
  scrollContainer,
  repeat = 2,
  draggable = true,
  dragSensitivity = 0.2,
  dragVelocityDecay = 0.96,
  dragAwareDirection = false,
  grabCursor = true,
  enableRollingZIndex = true,
  zIndexBase = 1,
  zIndexRange = 10,
  responsive = false,
}) {
  const container = useRef(null);
  const marqueeContainerRef = useRef(null);
  const baseOffset = useMotionValue(0);
  const generatedId = useId();
  const id = pathId || `fancy-marquee-path-${generatedId}`;
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!responsive) return undefined;
    const [, , vbWidth, vbHeight] = viewBox.split(' ').map(Number);
    const originalWidth = vbWidth || 320;
    const originalHeight = vbHeight || 140;

    const updateScale = () => {
      const wrapper = container.current;
      const marqueeContainer = marqueeContainerRef.current;
      if (!wrapper || !marqueeContainer) return;
      const scale = Math.min(wrapper.clientWidth / originalWidth, wrapper.clientHeight / originalHeight);
      const offsetX = (wrapper.clientWidth - originalWidth * scale) / 2;
      const offsetY = (wrapper.clientHeight - originalHeight * scale) / 2;
      marqueeContainer.style.width = `${originalWidth}px`;
      marqueeContainer.style.height = `${originalHeight}px`;
      marqueeContainer.style.transform = `translate(${offsetX}px, ${offsetY}px) scale(${scale})`;
      marqueeContainer.style.transformOrigin = 'top left';
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [responsive, viewBox]);

  const items = useMemo(() => {
    const childrenArray = React.Children.toArray(children);
    return childrenArray.flatMap((child, childIndex) =>
      Array.from({ length: repeat }, (_, repeatIndex) => ({
        child,
        repeatIndex,
        itemIndex: repeatIndex * childrenArray.length + childIndex,
        key: `${childIndex}-${repeatIndex}`,
      }))
    );
  }, [children, repeat]);

  const { scrollY } = useScroll({
    container: scrollContainer || undefined,
  });
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, scrollSpringConfig);

  const isHovered = useRef(false);
  const isDragging = useRef(false);
  const dragVelocity = useRef(0);
  const directionFactor = useRef(direction === 'normal' ? 1 : -1);
  const hoverFactorValue = useMotionValue(1);
  const defaultVelocity = useMotionValue(1);
  const smoothHoverFactor = useSpring(hoverFactorValue, slowDownSpringConfig);

  useEffect(() => {
    directionFactor.current = direction === 'normal' ? 1 : -1;
  }, [direction]);

  const velocityFactor = useTransform(
    useScrollVelocity ? smoothVelocity : defaultVelocity,
    [0, 1000],
    [0, 5],
    { clamp: false }
  );

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion) return;
    if (isDragging.current && draggable) {
      baseOffset.set(baseOffset.get() + dragVelocity.current);
      dragVelocity.current *= 0.9;
      if (Math.abs(dragVelocity.current) < 0.01) dragVelocity.current = 0;
      return;
    }

    hoverFactorValue.set(isHovered.current && slowdownOnHover ? slowDownFactor : 1);
    let moveBy =
      directionFactor.current * baseVelocity * (delta / 1000) * smoothHoverFactor.get();

    if (scrollAwareDirection && !isDragging.current) {
      if (velocityFactor.get() < 0) directionFactor.current = -1;
      else if (velocityFactor.get() > 0) directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    if (draggable) {
      moveBy += dragVelocity.current;
      if (dragAwareDirection && Math.abs(dragVelocity.current) > 0.1) {
        directionFactor.current = Math.sign(dragVelocity.current);
      }
      if (!isDragging.current && Math.abs(dragVelocity.current) > 0.01) {
        dragVelocity.current *= dragVelocityDecay;
      } else if (!isDragging.current) {
        dragVelocity.current = 0;
      }
    }

    baseOffset.set(baseOffset.get() + moveBy);
  });

  const lastPointerPosition = useRef({ x: 0, y: 0 });

  const handlePointerDown = useCallback(
    (e) => {
      if (!draggable) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      isDragging.current = true;
      lastPointerPosition.current = { x: e.clientX, y: e.clientY };
      dragVelocity.current = 0;
    },
    [draggable]
  );

  const handlePointerMove = useCallback(
    (e) => {
      if (!draggable || !isDragging.current) return;
      const dx = e.clientX - lastPointerPosition.current.x;
      const dy = e.clientY - lastPointerPosition.current.y;
      const mag = Math.hypot(dx, dy);
      dragVelocity.current = (dx >= 0 ? mag : -mag) * dragSensitivity;
      lastPointerPosition.current = { x: e.clientX, y: e.clientY };
    },
    [draggable, dragSensitivity]
  );

  const handlePointerUp = useCallback(
    (e) => {
      if (!draggable) return;
      e.currentTarget.releasePointerCapture(e.pointerId);
      isDragging.current = false;
    },
    [draggable]
  );

  return (
    <div
      ref={container}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative select-none ${className}`}
    >
      <div ref={marqueeContainerRef} className="relative">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={width}
          height={height}
          viewBox={viewBox}
          preserveAspectRatio={preserveAspectRatio}
          className="h-full w-full"
        >
          <path
            id={id}
            d={path}
            stroke={showPath ? 'var(--border-strong)' : 'none'}
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none"
          />
        </svg>

        {items.map((item) => (
          <MarqueePathItem
            key={item.key}
            child={item.child}
            repeatIndex={item.repeatIndex}
            itemIndex={item.itemIndex}
            totalItems={items.length}
            baseOffset={baseOffset}
            path={path}
            easing={easing}
            enableRollingZIndex={enableRollingZIndex}
            zIndexBase={zIndexBase}
            zIndexRange={zIndexRange}
            draggable={draggable}
            grabCursor={grabCursor}
            isHoveredRef={isHovered}
          />
        ))}
      </div>
    </div>
  );
}
