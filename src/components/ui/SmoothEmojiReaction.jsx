import React, { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { SmilePlus } from 'lucide-react';
import { AnimatePresence, motion, useAnimate, useReducedMotion } from 'framer-motion';

const DEFAULT_PICKER_EMOJIS = ['🎉', '🔥', '😍', '👀', '🚀', '💯'];
const DEFAULT_BURST_COUNT = 10;
const BURST_ANGLE_JITTER_DEG = 22;
const BURST_DISTANCE_MIN_PX = 22;
const BURST_DISTANCE_RANGE_PX = 18;
const BURST_DURATION_S = 0.55;
const BURST_DOT_MIN_PX = 3;
const BURST_DOT_RANGE_PX = 3;
const BURST_OPACITY_MIN = 0.45;
const BURST_OPACITY_RANGE = 0.55;
const ODOMETER_OFFSET_PX = 12;
const CLOSE_DELAY_MS = 140;
const STAGGER_S = 0.03;
const PRESS_SCALE = 0.97;
const POP_SCALE = 0.7;
const POP_OFFSET_PX = 2;
const EASE_OUT = [0.23, 1, 0.32, 1];
const LCG_MULTIPLIER = 1664525;
const LCG_INCREMENT = 1013904223;
const UINT32_MAX = 0xffffffff;

const SPRING = { bounce: 0.1, duration: 0.25, type: 'spring' };
const POP_SPRING = { bounce: 0.3, duration: 0.4, type: 'spring' };
const INSTANT = { duration: 0 };

const SIZE_CLASSES = {
  lg: 'h-10 gap-2 px-4 text-base',
  md: 'h-9 gap-1.5 px-3 text-sm',
  sm: 'h-8 gap-1 px-2 text-xs',
};

const EMOJI_CLASSES = {
  lg: 'text-xl',
  md: 'text-base',
  sm: 'text-sm',
};

const TRIGGER_CLASSES = {
  lg: 'size-10',
  md: 'size-9',
  sm: 'size-8',
};

const MENU_VARIANTS = {
  closed: { opacity: 0, scale: 0.94, transition: { duration: 0.15, ease: EASE_OUT }, y: 6 },
  open: { opacity: 1, scale: 1, transition: { ...SPRING, staggerChildren: STAGGER_S }, y: 0 },
};

const MENU_VARIANTS_REDUCED = {
  closed: { opacity: 0, transition: INSTANT },
  open: { opacity: 1, transition: INSTANT },
};

const MENU_ITEM_VARIANTS = {
  closed: { opacity: 0, scale: 0.9 },
  open: { opacity: 1, scale: 1 },
};

const MENU_ITEM_VARIANTS_REDUCED = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
};

const DIGIT_VARIANTS = {
  center: { opacity: 1, y: 0 },
  enter: (direction) => ({ opacity: 0, y: direction * ODOMETER_OFFSET_PX }),
  exit: (direction) => ({ opacity: 0, y: -direction * ODOMETER_OFFSET_PX }),
};

const DIGIT_VARIANTS_REDUCED = {
  center: { opacity: 1 },
  enter: { opacity: 0 },
  exit: { opacity: 0 },
};

const cn = (...args) => args.filter(Boolean).join(' ');

function useHoverCapable(enabled = true) {
  const [isHoverCapable, setIsHoverCapable] = useState(false);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || !window.matchMedia) {
      setIsHoverCapable(false);
      return;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setIsHoverCapable(mq.matches);
    const onChange = (e) => setIsHoverCapable(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [enabled]);

  return isHoverCapable;
}

function createBurstParticles(count, seed) {
  let state = seed;
  const next = () => {
    state = (state * LCG_MULTIPLIER + LCG_INCREMENT) >>> 0;
    return state / UINT32_MAX;
  };
  return Array.from({ length: count }, (_, index) => {
    const baseAngle = (360 / count) * index;
    const jitter = (next() - 0.5) * BURST_ANGLE_JITTER_DEG;
    const angle = ((baseAngle + jitter) * Math.PI) / 180;
    const distance = BURST_DISTANCE_MIN_PX + next() * BURST_DISTANCE_RANGE_PX;
    return {
      id: `${seed}-${index}`,
      opacity: BURST_OPACITY_MIN + next() * BURST_OPACITY_RANGE,
      size: BURST_DOT_MIN_PX + Math.round(next() * BURST_DOT_RANGE_PX),
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
    };
  });
}

function BurstLayer({ count, onComplete, seed }) {
  const particles = useMemo(() => createBurstParticles(count, seed), [count, seed]);

  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <motion.span
        animate={{ opacity: 0, scale: 1.9 }}
        className="absolute size-6 rounded-full border border-[var(--component-accent,#007aff)]/50"
        initial={{ opacity: 0.7, scale: 0.4 }}
        onAnimationComplete={onComplete}
        transition={{ duration: BURST_DURATION_S, ease: EASE_OUT }}
      />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          animate={{ opacity: 0, scale: 0.4, x: particle.x, y: particle.y }}
          className="absolute rounded-full bg-[var(--component-accent,#007aff)]"
          initial={{ opacity: particle.opacity, scale: 1, x: 0, y: 0 }}
          style={{ height: particle.size, width: particle.size }}
          transition={{ duration: BURST_DURATION_S, ease: EASE_OUT }}
        />
      ))}
    </span>
  );
}

function OdometerCount({ count, shouldReduceMotion }) {
  const previousRef = useRef(count);
  const direction = count < previousRef.current ? -1 : 1;

  useEffect(() => {
    previousRef.current = count;
  }, [count]);

  return (
    <span
      aria-hidden="true"
      className="relative inline-flex h-[1.15em] items-center overflow-hidden text-center leading-none tabular-nums"
    >
      <AnimatePresence custom={direction} initial={false} mode="popLayout">
        <motion.span
          key={count}
          animate="center"
          className="block leading-none"
          custom={direction}
          exit="exit"
          initial="enter"
          transition={shouldReduceMotion ? INSTANT : SPRING}
          variants={shouldReduceMotion ? DIGIT_VARIANTS_REDUCED : DIGIT_VARIANTS}
        >
          {count}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function ReactionButton({ burst, burstCount, onSelect, reaction, shouldReduceMotion, size }) {
  const [burstId, setBurstId] = useState(null);
  const [emojiScope, animateEmoji] = useAnimate();
  const seedRef = useRef(0);
  const count = reaction.count ?? 0;
  const reacted = Boolean(reaction.reacted);

  const handleClick = () => {
    const nextReacted = !reacted;
    onSelect(reaction.id);
    if (!nextReacted) return;
    if (!shouldReduceMotion && emojiScope.current) {
      animateEmoji(emojiScope.current, { scale: [POP_SCALE, 1], y: [POP_OFFSET_PX, 0] }, POP_SPRING);
    }
    if (burst && !shouldReduceMotion) {
      seedRef.current += 1;
      setBurstId(seedRef.current);
    }
  };

  const handleBurstComplete = useCallback(() => {
    setBurstId(null);
  }, []);

  return (
    <motion.button
      aria-label={`${reaction.label}, ${count} ${count === 1 ? 'reaction' : 'reactions'}`}
      aria-pressed={reacted}
      className={cn(
        'relative inline-flex cursor-pointer select-none items-center rounded-full border font-semibold',
        'transition-[background-color,border-color,box-shadow,color] duration-150 ease-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]',
        SIZE_CLASSES[size],
        reacted
          ? 'border-[var(--border-strong)] bg-[var(--sunken)] text-[var(--text-primary)]'
          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]',
      )}
      onClick={handleClick}
      type="button"
      whileTap={shouldReduceMotion ? undefined : { scale: PRESS_SCALE }}
    >
      <span className="relative inline-flex items-center justify-center">
        <span aria-hidden="true" className={cn('block leading-none', EMOJI_CLASSES[size])} ref={emojiScope}>
          {reaction.emoji}
        </span>
        {burstId === null ? null : (
          <BurstLayer count={burstCount} key={`burst-${burstId}`} onComplete={handleBurstComplete} seed={burstId} />
        )}
      </span>
      <OdometerCount count={count} shouldReduceMotion={shouldReduceMotion} />
    </motion.button>
  );
}

function EmojiPicker({ defaultOpen, emojis, onSelect, shouldReduceMotion, size }) {
  const isHoverCapable = useHoverCapable();
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);
  const closeTimerRef = useRef(null);
  const shouldFocusRef = useRef(false);
  const menuId = useId();
  const pickerRef = useRef(null);

  useLayoutEffect(() => {
    const anchor = containerRef.current;
    const picker = pickerRef.current;
    if (!(isOpen && anchor && picker)) return;
    const place = () => {
      const { left, width } = anchor.getBoundingClientRect();
      const center = left + width / 2;
      const margin = picker.offsetWidth / 2 + 8;
      const clamped = Math.max(margin, Math.min(center, document.documentElement.clientWidth - margin));
      picker.style.marginLeft = `${clamped - center}px`;
    };
    place();
    const resize = new ResizeObserver(place);
    resize.observe(picker);
    window.addEventListener('resize', place);
    return () => {
      resize.disconnect();
      window.removeEventListener('resize', place);
    };
  }, [isOpen]);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const open = useCallback(
    (withFocus) => {
      clearCloseTimer();
      shouldFocusRef.current = withFocus;
      setIsOpen(true);
    },
    [clearCloseTimer],
  );

  const close = useCallback(
    (returnFocus) => {
      clearCloseTimer();
      setIsOpen(false);
      if (returnFocus) triggerRef.current?.focus();
    },
    [clearCloseTimer],
  );

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => setIsOpen(false), CLOSE_DELAY_MS);
  }, [clearCloseTimer]);

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) close(false);
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') close(true);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [close, isOpen]);

  useEffect(() => {
    if (isOpen && shouldFocusRef.current) {
      shouldFocusRef.current = false;
      setActiveIndex(0);
      itemRefs.current[0]?.focus();
    }
  }, [isOpen]);

  const focusItem = (index) => {
    setActiveIndex(index);
    itemRefs.current[index]?.focus();
  };

  const handleItemKeyDown = (event, index) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      focusItem((index + 1) % emojis.length);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      focusItem((index - 1 + emojis.length) % emojis.length);
    } else if (event.key === 'Escape') {
      close(true);
    } else if (event.key === 'Tab') {
      close(false);
    }
  };

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => {
        if (isHoverCapable) open(false);
      }}
      onMouseLeave={() => {
        if (isHoverCapable) scheduleClose();
      }}
      ref={containerRef}
    >
      <motion.button
        aria-controls={menuId}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="More reactions"
        className={cn(
          'inline-flex cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]',
          'transition-[background-color,border-color,color] duration-150 ease-out hover:border-[var(--border-strong)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]',
          TRIGGER_CLASSES[size],
        )}
        onClick={() => (isOpen ? close(false) : open(true))}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            open(true);
          }
        }}
        ref={triggerRef}
        type="button"
        whileTap={shouldReduceMotion ? undefined : { scale: PRESS_SCALE }}
      >
        <SmilePlus aria-hidden="true" className="size-4" />
      </motion.button>

      <AnimatePresence>
        {isOpen ? (
          <span
            className="absolute bottom-full left-1/2 z-20 block w-max max-w-[calc(100vw-1rem)] -translate-x-1/2 pb-2"
            key="picker"
            ref={pickerRef}
          >
            <motion.div
              animate="open"
              className="flex flex-wrap gap-1 rounded-xl border border-[var(--border)] bg-[var(--elevated)] p-1 shadow-md"
              exit="closed"
              id={menuId}
              initial="closed"
              role="menu"
              style={{ transformOrigin: 'bottom center' }}
              variants={shouldReduceMotion ? MENU_VARIANTS_REDUCED : MENU_VARIANTS}
            >
              {emojis.map((emoji, index) => (
                <motion.button
                  aria-label={`React with ${emoji}`}
                  className="flex size-9 cursor-pointer items-center justify-center rounded-md text-lg transition-colors duration-150 ease-out hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
                  key={emoji}
                  onClick={() => {
                    onSelect(emoji);
                    close(true);
                  }}
                  onKeyDown={(event) => handleItemKeyDown(event, index)}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  role="menuitem"
                  tabIndex={activeIndex === index ? 0 : -1}
                  type="button"
                  variants={shouldReduceMotion ? MENU_ITEM_VARIANTS_REDUCED : MENU_ITEM_VARIANTS}
                >
                  {emoji}
                </motion.button>
              ))}
            </motion.div>
          </span>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/**
 * SmoothEmojiReaction — tactile emoji reaction pills with odometer count,
 * deterministic particle burst, and optional hover/keyboard picker popover.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothEmojiReaction({
  allowMultiple = false,
  burst = true,
  burstCount = DEFAULT_BURST_COUNT,
  className = '',
  defaultPickerOpen = false,
  onReact,
  pickerEmojis = DEFAULT_PICKER_EMOJIS,
  reactions = [],
  showPicker = false,
  size = 'md',
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const handleReact = useCallback(
    (id) => {
      const target = reactions.find((r) => r.id === id);
      if (!target) return;
      const nextReacted = !target.reacted;
      if (!allowMultiple && nextReacted) {
        for (const other of reactions) {
          if (other.id !== id && other.reacted) {
            onReact?.(other.id, false);
          }
        }
      }
      onReact?.(id, nextReacted);
    },
    [allowMultiple, onReact, reactions],
  );

  const handlePickerSelect = useCallback(
    (emoji) => {
      const existing = reactions.find((r) => r.id === emoji || r.emoji === emoji);
      if (existing) {
        if (!existing.reacted) handleReact(existing.id);
        return;
      }
      onReact?.(emoji, true);
    },
    [handleReact, onReact, reactions],
  );

  return (
    <div aria-label="Reactions" className={cn('flex flex-wrap items-center gap-2', className)} role="group">
      {reactions.map((reaction) => (
        <ReactionButton
          burst={burst}
          burstCount={burstCount}
          key={reaction.id}
          onSelect={handleReact}
          reaction={reaction}
          shouldReduceMotion={shouldReduceMotion}
          size={size}
        />
      ))}
      {showPicker ? (
        <EmojiPicker
          defaultOpen={defaultPickerOpen}
          emojis={pickerEmojis}
          onSelect={handlePickerSelect}
          shouldReduceMotion={shouldReduceMotion}
          size={size}
        />
      ) : null}
    </div>
  );
}
