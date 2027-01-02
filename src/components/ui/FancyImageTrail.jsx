import React, { useEffect, useMemo, useRef } from 'react';
import { useAnimate, useReducedMotion } from 'framer-motion';

const MathUtils = {
  lerp: (a, b, n) => (1 - n) * a + n * b,
  distance: (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1),
};

export function FancyImageTrailItem({
  className = '',
  children,
  as: Component = 'div',
  ...props
}) {
  return (
    <Component
      {...props}
      className={`fancy-image-trail-item pointer-events-none absolute top-0 left-0 hidden will-change-transform ${className}`}
    >
      {children}
    </Component>
  );
}

export default function FancyImageTrail({
  className = '',
  as: Component = 'div',
  children,
  threshold = 80,
  intensity = 0.3,
  keyframes = { opacity: [0, 1, 1, 0], scale: [0.6, 1, 1, 0.85] },
  keyframesOptions = { duration: 0.9, times: [0, 0.15, 0.75, 1] },
  trailElementAnimationKeyframes = {
    x: { duration: 0.8, type: 'tween', ease: 'easeOut' },
    y: { duration: 0.8, type: 'tween', ease: 'easeOut' },
  },
  repeatChildren = 2,
  baseZIndex = 1,
  zIndexDirection = 'new-on-top',
  ...props
}) {
  const allImages = useRef(null);
  const currentId = useRef(0);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const cachedMousePos = useRef({ x: 0, y: 0 });
  const [containerRef, animate] = useAnimate();
  const zIndices = useRef([]);
  const prefersReducedMotion = useReducedMotion();

  const clampedIntensity = useMemo(
    () => Math.max(0.0001, Math.min(1, intensity)),
    [intensity]
  );

  useEffect(() => {
    if (!containerRef.current) return;
    allImages.current = containerRef.current.querySelectorAll('.fancy-image-trail-item');
    zIndices.current = Array.from({ length: allImages.current.length }, (_, i) => i);
  }, [containerRef, repeatChildren]);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || !containerRef.current || !allImages.current?.length) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mousePos = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    cachedMousePos.current.x = MathUtils.lerp(
      cachedMousePos.current.x || mousePos.x,
      mousePos.x,
      clampedIntensity
    );
    cachedMousePos.current.y = MathUtils.lerp(
      cachedMousePos.current.y || mousePos.y,
      mousePos.y,
      clampedIntensity
    );

    const dist = MathUtils.distance(
      mousePos.x,
      mousePos.y,
      lastMousePos.current.x,
      lastMousePos.current.y
    );

    if (dist > threshold) {
      const N = allImages.current.length;
      const current = currentId.current;

      if (zIndexDirection === 'new-on-top') {
        for (let i = 0; i < N; i += 1) {
          if (i !== current) zIndices.current[i] -= 1;
        }
        zIndices.current[current] = N - 1;
      } else {
        for (let i = 0; i < N; i += 1) {
          if (i !== current) zIndices.current[i] += 1;
        }
        zIndices.current[current] = 0;
      }

      const activeEl = allImages.current[current];
      activeEl.style.display = 'block';
      allImages.current.forEach((img, idx) => {
        img.style.zIndex = String(zIndices.current[idx] + baseZIndex);
      });

      animate(
        activeEl,
        {
          x: [
            cachedMousePos.current.x - activeEl.offsetWidth / 2,
            mousePos.x - activeEl.offsetWidth / 2,
          ],
          y: [
            cachedMousePos.current.y - activeEl.offsetHeight / 2,
            mousePos.y - activeEl.offsetHeight / 2,
          ],
          ...keyframes,
        },
        {
          ...trailElementAnimationKeyframes.x,
          ...trailElementAnimationKeyframes.y,
          ...keyframesOptions,
        }
      );

      currentId.current = (current + 1) % N;
      lastMousePos.current = { x: mousePos.x, y: mousePos.y };
    }
  };

  return (
    <Component
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden ${className}`}
      onMouseMove={handlePointerMove}
      {...props}
    >
      {Array.from({ length: repeatChildren }).map((_, i) => (
        <React.Fragment key={i}>{children}</React.Fragment>
      ))}
    </Component>
  );
}
