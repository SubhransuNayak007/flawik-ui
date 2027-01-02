import React, { useEffect, useState } from 'react';
import { ArrowUp, CornerUpLeft, CornerUpRight } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_DIRECTIONS = [
  { distance: 350, direction: 'right', to: 'East Wing', iconType: CornerUpRight },
  { distance: 700, direction: 'left', to: 'Reading Hall', iconType: CornerUpLeft },
  { distance: 100, direction: 'left', to: 'Folio Alcove', iconType: CornerUpLeft },
  { distance: 1000, direction: 'straight', to: 'Main Atrium', iconType: ArrowUp },
];

/**
 * AnimataDirectionCard — turn-by-turn navigation widget with upcoming-maneuver queue and progress gauge.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataDirectionCard({
  directionValues = DEFAULT_DIRECTIONS,
  duration = 5000,
  className = '',
}) {
  const reduceMotion = useReducedMotion();
  const [directionState, setDirectionState] = useState({ currentIndex: 0, progress: 0 });
  const { currentIndex, progress } = directionState;
  const directionCount = directionValues.length;

  const prevIconType = directionValues[(currentIndex - 1 + directionCount) % directionCount].iconType;
  const currentIconType = directionValues[currentIndex].iconType;
  const nextIconType = directionValues[(currentIndex + 1) % directionCount].iconType;

  useEffect(() => {
    if (reduceMotion) return undefined;
    const changeDirectionInterval = setInterval(() => {
      setDirectionState((state) => ({
        currentIndex: (state.currentIndex + 1) % directionCount,
        progress: 0,
      }));
    }, duration ?? 5000);

    const progressIncrement = 100 / ((duration ?? 5000) / 100);
    const progressInterval = setInterval(() => {
      setDirectionState((state) => ({
        ...state,
        progress: state.progress >= 100 ? 100 : state.progress + progressIncrement,
      }));
    }, 100);

    return () => {
      clearInterval(changeDirectionInterval);
      clearInterval(progressInterval);
    };
  }, [duration, directionCount, reduceMotion]);

  const currentDirection = directionValues[currentIndex];
  const renderIcon = (IconComponent, size = 44, color = 'text-[var(--text-primary)]') => (
    <IconComponent size={size} className={color} aria-hidden="true" />
  );

  return (
    <div
      className={cn(
        'flex size-52 items-stretch justify-between gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-2.5">
        <p className="text-[28px] font-semibold leading-none tabular-nums tracking-tight text-[var(--text-primary)]">
          {currentDirection.distance}
          <span className="text-[14px] font-medium text-[var(--text-secondary)]">m</span>
        </p>
        <div>{renderIcon(currentIconType, 44, 'text-[var(--text-primary)]')}</div>
        <p className="line-clamp-2 w-full text-center text-[12px] leading-snug text-[var(--text-secondary)]">
          {currentDirection.to}
        </p>
      </div>

      <div className="flex h-full shrink-0 flex-row-reverse justify-between gap-2">
        <div className="flex flex-col justify-evenly">
          {renderIcon(prevIconType, 24, 'text-[var(--text-subtle)]')}
          {renderIcon(currentIconType, 24, 'text-[var(--component-accent)]')}
          {renderIcon(nextIconType, 24, 'text-[var(--text-subtle)]')}
        </div>
        <div className="flex h-full w-1.5 items-end overflow-hidden rounded-full bg-[var(--sunken)]">
          <div
            style={{ transform: `scaleY(${(reduceMotion ? 50 : progress) / 100})` }}
            className="h-full w-full origin-bottom rounded-full bg-[var(--component-accent)]"
          />
        </div>
      </div>
    </div>
  );
}
