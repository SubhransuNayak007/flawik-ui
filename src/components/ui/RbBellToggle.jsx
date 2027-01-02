'use client';

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Bell } from 'lucide-react';

const SPRING_UI = { type: 'spring', duration: 0.3, bounce: 0 };
const SEG_EASE = 'cubic-bezier(0.77, 0, 0.175, 1)';
const WARP = 0.6;
const SIZES = {
  sm: [36, 13, 16, 16, 9],
  md: [44, 14, 18, 19, 10],
  lg: [52, 15, 20, 23, 11]
};
const WOBBLE = { amplitude: 0.4, passes: 3, duration: 420 };
const BELL_BODY = 'M6 16.5V10a6 6 0 0 1 12 0v6.5l1.6 2.3H4.4L6 16.5z';

const passOffset = (k, passes) => 1 - Math.pow(1 - (k + 2 / 3) / (passes + 1), WARP);
const ringKeyframes = (from, amplitude, passes, decay) => {
  const frames = [{ transform: `rotate(${from}deg)`, offset: 0, easing: SEG_EASE }];
  for (let k = 0; k < passes; k++) {
    const angle = amplitude * Math.pow(1 - k / passes, decay) * (k % 2 ? 1 : -1);
    frames.push({ transform: `rotate(${angle.toFixed(2)}deg)`, offset: passOffset(k, passes), easing: SEG_EASE });
  }
  frames.push({ transform: 'rotate(0deg)', offset: 1 });
  return frames;
};
const liveAngle = (el) => {
  const tf = getComputedStyle(el).transform;
  if (!tf || tf === 'none') return 0;
  const m = new DOMMatrix(tf);
  return (Math.atan2(m.b, m.a) * 180) / Math.PI;
};

export default function RbBellToggle({
  offLabel = 'Notify me',
  onLabel = "You'll be notified",
  icon,
  label,
  size = 'md',
  radius = 22,
  ringAmplitude = 17,
  ringPasses = 5,
  ringDecay = 1,
  ringDuration = 820,
  ringPivot = 16,
  crossfadeMs = 200,
  revealBounce = 0,
  count = 0,
  badge = true,
  waves = true,
  clapper = false,
  pressed,
  defaultPressed = false,
  onChange,
  disabled = false,
  className = ''
}) {
  const [inner, setInner] = useState(defaultPressed);
  const on = pressed ?? inner;
  const reduce = useReducedMotion();
  const rootRef = useRef(null);
  const glyphRef = useRef(null);
  const clapperRef = useRef(null);
  const waveLeft = useRef(null);
  const waveRight = useRef(null);
  const offRef = useRef(null);
  const onRef = useRef(null);
  const lastInput = useRef('pointer');
  const pending = useRef(null);
  const spring = useRef(null);
  const prevCount = useRef(count);
  const [h, fs, iconSize, px, gap] = SIZES[size] ?? SIZES.md;

  const t = useMotionValue(on ? 1 : 0);
  const wOff = useMotionValue(0);
  const wOn = useMotionValue(0);
  const clip = useTransform([t, wOff, wOn], ([v, a, b]) => `${Math.max(a, b) - (a + (b - a) * v)}px`);

  useLayoutEffect(() => {
    const measure = () => {
      if (offRef.current) wOff.set(offRef.current.offsetWidth);
      if (onRef.current) wOn.set(onRef.current.offsetWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (offRef.current) observer.observe(offRef.current);
    if (onRef.current) observer.observe(onRef.current);
    document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [offLabel, onLabel, size, wOff, wOn]);

  const swing = (amplitude, passes, duration) => {
    const el = glyphRef.current;
    if (!el) return;
    const start = liveAngle(el);
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(ringKeyframes(start, amplitude, passes, ringDecay), { duration, easing: 'linear' });
    const c = clapperRef.current;
    if (c) {
      const clapperStart = liveAngle(c);
      c.getAnimations().forEach((a) => a.cancel());
      c.animate(ringKeyframes(clapperStart, amplitude * 1.6, passes, ringDecay), {
        duration,
        delay: 55,
        fill: 'backwards',
        easing: 'linear'
      });
    }
    if (!waves) return;
    waveLeft.current?.getAnimations().forEach((a) => a.cancel());
    waveRight.current?.getAnimations().forEach((a) => a.cancel());
    for (let k = 0; k < passes; k++) {
      const side = k % 2 ? waveRight.current : waveLeft.current;
      if (!side) continue;
      const strength = Math.pow(1 - k / passes, ringDecay);
      side.animate(
        [
          { opacity: 0, transform: 'scale(0.55)' },
          { opacity: 0.9 * strength, offset: 0.3 },
          { opacity: 0, transform: 'scale(1.25)' }
        ],
        { duration: 380, delay: passOffset(k, passes) * duration, easing: 'ease-out' }
      );
    }
  };

  useLayoutEffect(() => {
    const pointer = pending.current === 'pointer' && !reduce;
    pending.current = null;
    spring.current?.stop();
    if (pointer) spring.current = animate(t, on ? 1 : 0, { ...SPRING_UI, bounce: revealBounce });
    else t.jump(on ? 1 : 0);
    if (on && pointer) swing(ringAmplitude, ringPasses, ringDuration);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);

  useLayoutEffect(() => () => spring.current?.stop(), []);

  useEffect(() => {
    const was = prevCount.current;
    prevCount.current = count;
    if (count > was && on && !reduce) swing(ringAmplitude * WOBBLE.amplitude, WOBBLE.passes, WOBBLE.duration);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count]);

  const toggle = () => {
    pending.current = lastInput.current;
    if (pressed === undefined) setInner(!on);
    onChange?.(!on);
  };
  const press = (e) => {
    lastInput.current = 'pointer';
    if (e.button === 0 && !disabled && rootRef.current) rootRef.current.dataset.pressed = '';
  };
  const release = () => {
    if (rootRef.current) delete rootRef.current.dataset.pressed;
  };
  const key = (e) => {
    if (e.key === 'Enter' || e.key === ' ') lastInput.current = 'keyboard';
  };

  const showBadge = badge && on && count > 0;

  return (
    <motion.span
      ref={rootRef}
      className={`group relative inline-grid grid-cols-[max-content] select-none [-webkit-touch-callout:none] motion-safe:transition-transform motion-safe:duration-150 motion-safe:data-[pressed]:scale-[0.97] data-[disabled]:opacity-55 ${className}`}
      data-on={on ? 'true' : 'false'}
      data-disabled={disabled ? '' : undefined}
      style={{
        '--bt-clip': clip,
        '--bt-radius': `${radius}px`,
        '--bt-fade': `${crossfadeMs}ms`,
        '--bt-pivot': `${ringPivot}%`,
        '--bt-h': `${h}px`,
        '--bt-fs': `${fs}px`,
        '--bt-icon': `${iconSize}px`,
        '--bt-px': `${px}px`,
        '--bt-gap': `${gap}px`
      }}
    >
      <button
        type="button"
        className="m-[0_calc(var(--bt-clip)/2)] inline-flex h-[var(--bt-h)] cursor-pointer touch-manipulation items-center gap-[var(--bt-gap)] overflow-hidden whitespace-nowrap rounded-[var(--bt-radius)] border border-[var(--border)] bg-[var(--surface)] px-[var(--bt-px)] text-[length:var(--bt-fs)] font-semibold leading-none tracking-[-0.015em] text-[var(--text-primary)] shadow-[0_2px_4px_rgba(0,0,0,0.06)] [-webkit-tap-highlight-color:transparent] [grid-area:1/1] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-default group-data-[on=true]:border-transparent group-data-[on=true]:bg-[var(--text-primary)] group-data-[on=true]:text-[var(--bg)] motion-safe:transition-[background-color,color,border-color] motion-safe:duration-[var(--bt-fade)]"
        aria-pressed={on}
        aria-label={label ?? offLabel}
        disabled={disabled}
        onPointerDown={press}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
        onKeyDown={key}
        onClick={toggle}
      >
        <span className="relative inline-grid size-[var(--bt-icon)] flex-none" aria-hidden="true">
          <span
            ref={glyphRef}
            className="inline-grid size-[var(--bt-icon)] place-items-center [grid-area:1/1] [transform-origin:50%_var(--bt-pivot)] [&_svg]:h-full [&_svg]:w-full"
          >
            {clapper ? (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={BELL_BODY} />
                <path d="M12 2.5V4" />
              </svg>
            ) : (
              (icon ?? <Bell size={iconSize} strokeWidth={2} />)
            )}
          </span>
          {clapper ? (
            <span
              ref={clapperRef}
              className="pointer-events-none absolute inset-0 [transform-origin:50%_var(--bt-pivot)] [&_svg]:block [&_svg]:h-full [&_svg]:w-full"
            >
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="20.4" r="1.7" fill="currentColor" />
              </svg>
            </span>
          ) : null}
          {waves ? (
            <>
              <svg
                ref={waveLeft}
                className="pointer-events-none absolute -top-[3px] right-[calc(100%-2px)] h-3.5 w-3.5 origin-bottom-right fill-none stroke-current opacity-0 [stroke-linecap:round] [stroke-width:1.6]"
                viewBox="0 0 14 14"
              >
                <path d="M14 8a6 6 0 0 0-6 6" />
                <path d="M14 4A10 10 0 0 0 4 14" />
              </svg>
              <svg
                ref={waveRight}
                className="pointer-events-none absolute -top-[3px] left-[calc(100%-2px)] h-3.5 w-3.5 origin-bottom-left fill-none stroke-current opacity-0 [stroke-linecap:round] [stroke-width:1.6]"
                viewBox="0 0 14 14"
              >
                <path d="M0 8a6 6 0 0 1 6 6" />
                <path d="M0 4a10 10 0 0 1 10 10" />
              </svg>
            </>
          ) : null}
          {badge ? (
            <span
              className="pointer-events-none absolute -right-[7px] -top-1.5 box-border grid h-3.5 min-w-3.5 place-items-center rounded-[7px] bg-[var(--component-accent,#007AFF)] px-[3px] text-[9.5px] font-semibold leading-none text-white opacity-0 [transform:translateY(5px)_scale(0.6)] motion-safe:transition-[transform,opacity] motion-safe:duration-200 data-[show]:opacity-100 data-[show]:[transform:translateY(0)_scale(1)]"
              data-show={showBadge ? '' : undefined}
            >
              <span key={count} className="block">
                {count > 9 ? '9+' : count}
              </span>
            </span>
          ) : null}
        </span>
        <span
          className="inline-grid h-[18px] grid-cols-[max-content] leading-[18px] [margin-inline-end:calc(-1*var(--bt-clip))]"
          aria-hidden="true"
        >
          <span
            ref={offRef}
            className="-translate-y-[3px] justify-self-start opacity-0 blur-[2px] [grid-area:1/1] motion-safe:transition-[opacity,filter,translate] motion-safe:duration-[var(--bt-fade)] group-data-[on=false]:translate-y-0 group-data-[on=false]:opacity-100 group-data-[on=false]:blur-0 motion-reduce:translate-y-0 motion-reduce:blur-none"
          >
            {offLabel}
          </span>
          <span
            ref={onRef}
            className="translate-y-[3px] justify-self-start opacity-0 blur-[2px] [grid-area:1/1] motion-safe:transition-[opacity,filter,translate] motion-safe:duration-[var(--bt-fade)] group-data-[on=true]:translate-y-0 group-data-[on=true]:opacity-100 group-data-[on=true]:blur-0 motion-reduce:translate-y-0 motion-reduce:blur-none"
          >
            {onLabel}
          </span>
        </span>
      </button>
    </motion.span>
  );
}
