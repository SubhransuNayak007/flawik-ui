import React, { useCallback, useEffect, useRef } from 'react';
import { useAnimationFrame, useReducedMotion } from 'framer-motion';

function useMousePosRef(containerRef) {
  const posRef = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const update = (x, y) => {
      if (containerRef?.current) {
        const rect = containerRef.current.getBoundingClientRect();
        posRef.current = { x: x - rect.left, y: y - rect.top };
      } else {
        posRef.current = { x, y };
      }
    };
    const onMove = (e) => update(e.clientX, e.clientY);
    const onTouch = (e) => {
      if (e.touches[0]) update(e.touches[0].clientX, e.touches[0].clientY);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
    };
  }, [containerRef]);
  return posRef;
}

export default function FancyVariableFontAndCursor({
  children,
  as: Component = 'span',
  fontVariationMapping = {
    x: { name: 'wght', min: 200, max: 900 },
    y: { name: 'opsz', min: 14, max: 32 },
  },
  className = '',
  containerRef,
  ...props
}) {
  const mousePositionRef = useMousePosRef(containerRef);
  const spanRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const interpolateSettings = useCallback(
    (xPos, yPos) => {
      const container = containerRef?.current;
      if (!container) return `'${fontVariationMapping.x.name}' ${fontVariationMapping.x.min}`;
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;
      const xProgress = Math.min(Math.max(xPos / width, 0), 1);
      const yProgress = Math.min(Math.max(yPos / height, 0), 1);
      const xVal =
        fontVariationMapping.x.min +
        (fontVariationMapping.x.max - fontVariationMapping.x.min) * xProgress;
      const yVal =
        fontVariationMapping.y.min +
        (fontVariationMapping.y.max - fontVariationMapping.y.min) * yProgress;
      return `'${fontVariationMapping.x.name}' ${xVal.toFixed(1)}, '${fontVariationMapping.y.name}' ${yVal.toFixed(1)}`;
    },
    [fontVariationMapping, containerRef]
  );

  useAnimationFrame(() => {
    if (prefersReducedMotion || !spanRef.current) return;
    spanRef.current.style.fontVariationSettings = interpolateSettings(
      mousePositionRef.current.x,
      mousePositionRef.current.y
    );
  });

  return (
    <Component ref={spanRef} className={`inline-block ${className}`} {...props}>
      {children}
    </Component>
  );
}
