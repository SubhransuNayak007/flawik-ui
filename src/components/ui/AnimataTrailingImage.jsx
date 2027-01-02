import React, {
  createRef,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import { motion, useAnimation, useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

function lerp(a, b, n) {
  return (1 - n) * a + n * b;
}

function getDistance(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

const DEFAULT_IMAGES = [
  '/images/cats/moon-cat.jpg',
  '/images/arch/vase.jpg',
  '/images/cats/moon-cat.jpg',
  '/images/arch/vase.jpg',
];

const AnimatedImage = forwardRef(function AnimatedImage({ src, onActivityChange }, ref) {
  const controls = useAnimation();
  const isRunning = useRef(false);
  const onActivityChangeRef = useRef(onActivityChange);
  onActivityChangeRef.current = onActivityChange;

  useImperativeHandle(ref, () => ({
    isActive: () => isRunning.current,
    show: async ({ x, y, newX, newY, zIndex }) => {
      controls.stop();
      controls.set({
        opacity: isRunning.current ? 1 : 0.75,
        zIndex,
        x,
        y,
        scale: 1,
      });
      isRunning.current = true;
      onActivityChangeRef.current?.(1);

      try {
        await controls.start({
          opacity: 1,
          x: newX,
          y: newY,
          scale: 1,
          transition: { duration: 0.75, ease: 'circOut' },
        });
        await Promise.all([
          controls.start({
            x: newX,
            y: newY,
            scale: 0.15,
            transition: { duration: 0.85, ease: 'easeInOut' },
          }),
          controls.start({
            opacity: 0,
            transition: { duration: 0.9, ease: 'easeOut' },
          }),
        ]);
      } finally {
        isRunning.current = false;
        onActivityChangeRef.current?.(-1);
      }
    },
  }));

  return (
    <motion.img
      initial={{ opacity: 0, scale: 1 }}
      animate={controls}
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      className="pointer-events-none absolute h-36 w-28 -translate-x-1/2 -translate-y-1/2 select-none rounded-xl border border-[var(--border)] object-cover shadow-md"
    />
  );
});

/**
 * AnimataTrailingImage — spawns a smooth fading trail of images along the pointer path.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataTrailingImage({
  images = DEFAULT_IMAGES,
  className,
  children,
  threshold = 50,
}) {
  const resolvedImages = images.length > 0 ? images : DEFAULT_IMAGES;
  const containerRef = useRef(null);
  const trailCount = Math.max(12, resolvedImages.length);
  const trailsRef = useRef(null);
  if (!trailsRef.current || trailsRef.current.length !== trailCount) {
    trailsRef.current = Array.from({ length: trailCount }, () => createRef());
  }

  const prefersReduced = useReducedMotion();
  const lastPosition = useRef({ x: 0, y: 0 });
  const cachedPosition = useRef({ x: 0, y: 0 });
  const imageIndex = useRef(0);
  const zIndex = useRef(1);
  const activeTrailCountRef = useRef(0);

  const handleTrailActivity = useCallback((delta) => {
    activeTrailCountRef.current += delta;
  }, []);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const el = containerRef.current;
    if (!el) return undefined;

    const handleMouseMove = (event) => {
      const rect = el.getBoundingClientRect();
      const cursor = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
      if (activeTrailCountRef.current === 0) {
        zIndex.current = 1;
      }
      const distance = getDistance(
        cursor.x,
        cursor.y,
        lastPosition.current.x,
        lastPosition.current.y,
      );
      const newCache = {
        x: lerp(cachedPosition.current.x || cursor.x, cursor.x, 0.15),
        y: lerp(cachedPosition.current.y || cursor.y, cursor.y, 0.15),
      };
      cachedPosition.current = newCache;

      if (distance > threshold) {
        imageIndex.current = (imageIndex.current + 1) % trailsRef.current.length;
        zIndex.current += 1;
        lastPosition.current = cursor;
        trailsRef.current[imageIndex.current]?.current?.show?.({
          x: newCache.x,
          y: newCache.y,
          zIndex: zIndex.current,
          newX: cursor.x,
          newY: cursor.y,
        });
      }
    };

    el.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => el.removeEventListener('mousemove', handleMouseMove);
  }, [threshold, prefersReduced]);

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative h-72 w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {trailsRef.current.map((ref, index) => (
          <AnimatedImage
            key={index}
            ref={ref}
            src={resolvedImages[index % resolvedImages.length]}
            onActivityChange={handleTrailActivity}
          />
        ))}
      </div>
      <div className="relative z-10 flex h-full w-full items-center justify-center p-6">
        {children ?? (
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)]/85 px-4 py-2 text-center backdrop-blur-sm">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              Move pointer across the stage
            </p>
            <p className="text-xs text-[var(--text-secondary)]">Feline archive image trail</p>
          </div>
        )}
      </div>
    </div>
  );
}
