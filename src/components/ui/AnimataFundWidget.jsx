import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_FUNDS = [
  { value: '1,280', change: 12, label: 'Specimens' },
  { value: '420', change: -4, label: 'Folios' },
  { value: '86', change: 9, label: 'Field Notes' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]';

/**
 * AnimataFundWidget — vertically swipeable metric card with animated slide transitions and dot pager.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFundWidget({
  funds = DEFAULT_FUNDS,
  backgroundClassName = '',
  containerClassName = '',
}) {
  const reduceMotion = useReducedMotion();
  const len = funds.length;
  const [[activeDiv, direction], setDirection] = useState([0, 0]);

  const sliderVariants = {
    incoming: (dir) => (reduceMotion ? { opacity: 0 } : { y: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    active: { y: 0, opacity: 1 },
    exit: (dir) => (reduceMotion ? { opacity: 0 } : { y: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  const swipeToAction = (dir) => {
    const newDiv = activeDiv + dir;
    if (newDiv < 0 || newDiv >= len) return;
    setDirection([newDiv, dir]);
  };

  const dragHandler = (dragInfo) => {
    if (dragInfo.offset.y > 20) swipeToAction(-1);
    else if (dragInfo.offset.y < -20) swipeToAction(1);
  };

  const skipToDiv = (divId) => {
    setDirection([divId, divId >= activeDiv ? 1 : -1]);
  };

  const fund = funds[activeDiv] ?? funds[0];

  return (
    <div
      className={cn(
        'relative flex size-52 overflow-clip rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text-primary)] shadow-md',
        backgroundClassName,
        containerClassName,
      )}
    >
      <div className="relative min-w-0 flex-1">
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={activeDiv}
            custom={direction}
            className="absolute inset-0 flex cursor-grab flex-col active:cursor-grabbing"
            variants={sliderVariants}
            initial="incoming"
            animate="active"
            exit="exit"
            transition={{ duration: reduceMotion ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            drag={reduceMotion ? false : 'y'}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.8}
            onDragEnd={(_, dragInfo) => dragHandler(dragInfo)}
          >
            <p className="text-[15px] font-semibold leading-none text-[var(--text-primary)]">{fund.label}</p>
            <div className="mt-auto">
              <p className="text-[32px] font-semibold leading-none tabular-nums tracking-tight text-[var(--text-primary)]">
                {fund.value}
              </p>
              <p
                className={cn(
                  'mt-2 text-[18px] font-semibold leading-none tabular-nums tracking-tight',
                  fund.change < 0 ? 'text-[var(--text-secondary)]' : 'text-[var(--component-accent)]',
                )}
              >
                {fund.change}% {fund.change < 0 ? '↓' : '↑'}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex w-4 shrink-0 flex-col items-center justify-center gap-1.5">
        {funds.map((f, index) => (
          <button
            key={f.label}
            type="button"
            aria-label={`Show ${f.label}`}
            aria-pressed={index === activeDiv}
            onClick={() => skipToDiv(index)}
            className={cn(
              'w-2 cursor-pointer rounded-full transition-transform duration-200',
              index === activeDiv
                ? 'h-5 bg-[var(--component-accent-fill)]'
                : 'h-2 bg-[var(--border-strong)] hover:bg-[var(--text-secondary)]',
              FOCUS,
            )}
          />
        ))}
      </div>
    </div>
  );
}
