import React, { useEffect, useState } from 'react';
import { BookOpen, Bookmark, Cat, Compass, Feather, Moon } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_ICONS = [
  <BookOpen key="book" className="h-6 w-6 text-[var(--text-primary)]" aria-hidden="true" />,
  <Cat key="cat" className="h-6 w-6 text-[var(--component-accent)]" aria-hidden="true" />,
  <Bookmark key="bookmark" className="h-6 w-6 text-[var(--text-primary)]" aria-hidden="true" />,
  <Compass key="compass" className="h-6 w-6 text-[var(--text-primary)]" aria-hidden="true" />,
  <Feather key="feather" className="h-6 w-6 text-[var(--text-primary)]" aria-hidden="true" />,
  <Moon key="moon" className="h-6 w-6 text-[var(--component-accent)]" aria-hidden="true" />,
];

function OrbitingItem({
  index,
  radiusX,
  radiusY,
  totalItems,
  tiltAngle,
  duration,
  prefersReduced,
  children,
}) {
  const angleStep = 360 / totalItems;
  const [angle, setAngle] = useState(index * angleStep);

  useEffect(() => {
    if (prefersReduced) return undefined;
    const animation = setInterval(() => {
      setAngle((prev) => (prev + 1) % 360);
    }, duration);
    return () => clearInterval(animation);
  }, [duration, prefersReduced]);

  const radians = (angle * Math.PI) / 180;
  const x = radiusX * Math.cos(radians);
  const y = radiusY * Math.sin(radians);
  const tiltRadians = (tiltAngle * Math.PI) / 180;
  const xTilted = x * Math.cos(tiltRadians) - y * Math.sin(tiltRadians);
  const yTilted = x * Math.sin(tiltRadians) + y * Math.cos(tiltRadians);
  const zIndex = angle > 180 ? 0 : 10;
  const scale = angle < 180 ? 1.15 : 0.85;

  return (
    <div
      className="absolute left-1/2 top-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 shadow-sm backdrop-blur-md"
      style={{
        transform: `translate(calc(-50% + ${xTilted}px), calc(-50% + ${yTilted}px)) scale(${scale})`,
        zIndex,
      }}
    >
      {children}
    </div>
  );
}

/**
 * AnimataOrbitingItems3D — tilted 3D elliptical orbit of icons around a central badge.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataOrbitingItems3D({
  radiusX = 120,
  radiusY = 36,
  tiltAngle = 330,
  duration = 25,
  items = DEFAULT_ICONS,
  backgroundClassName,
  containerClassName,
  className,
}) {
  const prefersReduced = useReducedMotion();

  return (
    <div
      className={cn(
        'relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-[var(--border)] py-24',
        containerClassName,
      )}
    >
      <div
        className={cn(
          'absolute inset-0 -z-10 h-full w-full bg-[var(--sunken)]',
          backgroundClassName,
        )}
      />
      <div className={cn('relative flex h-56 w-56 items-center justify-center', className)}>
        <div className="z-10 flex h-24 w-24 items-center justify-center rounded-full bg-[var(--component-accent-fill)] text-[var(--text-inverse)] shadow-lg">
          <Cat className="h-10 w-10" aria-hidden="true" />
        </div>
        {items.map((item, index) => (
          <OrbitingItem
            key={index}
            index={index}
            radiusX={radiusX}
            radiusY={radiusY}
            totalItems={items.length}
            tiltAngle={tiltAngle}
            duration={duration}
            prefersReduced={prefersReduced}
          >
            {item}
          </OrbitingItem>
        ))}
      </div>
    </div>
  );
}
