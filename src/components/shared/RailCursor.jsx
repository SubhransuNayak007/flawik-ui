import React, { useEffect, useRef } from 'react';
import { motion, useSpring, useTransform, useVelocity } from 'framer-motion';

/* Shared spring-physics active cursor matching SidebarNav.jsx and IconsSidebar.jsx
   so Elements, Icons, Styles, and Mobile all feel like four rooms of one foundry. */
const CURSOR_X = 5.5;
const EDGE = 12;
const LANE = 22;
const REST_TILT = -14;
const MAX_LEAN = 22;
const LEAN_PER_PX_S = 0.018;

export function ActiveCursor({ apex, height, visible }) {
  const y = useSpring(apex, { stiffness: 160, damping: 22, mass: 1 });
  const settled = useRef(false);

  useEffect(() => {
    if (settled.current) y.set(apex);
    else {
      y.jump(apex);
      settled.current = true;
    }
  }, [apex, y]);

  const cursorY = useTransform(y, (value) =>
    Math.min(Math.max(value, EDGE), Math.max(EDGE, height - EDGE))
  );
  const velocity = useVelocity(y);
  const lean = useSpring(
    useTransform(velocity, (v) => Math.max(-MAX_LEAN, Math.min(MAX_LEAN, v * LEAN_PER_PX_S))),
    { stiffness: 220, damping: 18 }
  );
  const rotate = useTransform(lean, (l) => REST_TILT + l);

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 overflow-visible"
      width={LANE}
      height={height}
    >
      {visible && (
        <motion.path
          d="M -4.2 -6.6 L 7.4 0 L -4.2 6.6 Q -1.8 0 -4.2 -6.6 Z"
          style={{ x: CURSOR_X, y: cursorY, rotate, originX: '35%', originY: '50%' }}
          fill="var(--component-accent)"
          stroke="var(--component-accent)"
          strokeWidth="2.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function RailItem({
  label,
  meta,
  icon: Icon,
  active,
  onClick,
  innerRef,
  compact = false,
}) {
  return (
    <button
      ref={innerRef}
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`group flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl pl-[26px] pr-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent)] ${
        compact ? 'py-[7.5px] text-[13px] md:py-[5.5px]' : 'py-[9px] text-[13.5px] md:py-[7px]'
      } ${
        active
          ? 'font-semibold text-[var(--text-primary)]'
          : 'font-normal text-[var(--text-secondary)] hover:bg-[var(--elevated)] hover:text-[var(--text-primary)]'
      }`}
    >
      <span className="flex min-w-0 items-center gap-2">
        {Icon && (
          <Icon
            className={`h-3.5 w-3.5 shrink-0 ${
              active
                ? 'text-[var(--component-accent)]'
                : 'text-[var(--text-subtle)] group-hover:text-[var(--text-primary)]'
            }`}
            aria-hidden="true"
          />
        )}
        <span className="truncate">{label}</span>
      </span>
      {meta !== undefined && (
        <span
          className={`shrink-0 font-mono text-[10.5px] tabular-nums ${
            active ? 'text-[var(--text-secondary)]' : 'text-[var(--text-subtle)]'
          }`}
        >
          {meta}
        </span>
      )}
    </button>
  );
}
