'use client';
import { useState, useRef, useId, useLayoutEffect } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Undo2, Check, X, Clock, MessageSquare } from 'lucide-react';

const scopes = ['once', 'session'];
const labels = { once: 'Just once', session: 'This session' };

export default function RbAgentGate({
  title = 'Read cat notes?',
  description = 'Miso wants to browse your library notes.',
  icon,
  decision: controlled,
  defaultScope = 'once',
  showScope = true,
  reversible = true,
  onDecision,
  onScopeChange,
  width = 348,
  radius = 22,
  duration = 320,
  className = '',
  style
} = {}) {
  const [local, setLocal] = useState(null);
  const [selected, setSelected] = useState(defaultScope);
  const decision = controlled === undefined ? local : controlled;
  const scope = showScope ? selected : 'once';
  const settled = decision !== null;
  const allowed = decision === 'allow';
  const group = useRef(null);
  const titleId = useId();
  const reduce = useReducedMotion();
  const time = reduce ? 0 : Math.max(duration, 0) / 1000;
  const spring = time ? { type: 'spring', duration: time, bounce: 0.12 } : { duration: 0 };
  const fade = { duration: time * 0.55 };

  const choose = (next) => {
    if (next === scope) return;
    setSelected(next);
    onScopeChange?.(next);
  };

  const shouldFocus = useRef(false);
  useLayoutEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    (
      group.current?.querySelector(
        settled ? '[aria-label="Undo decision"]' : '[aria-checked="true"],button[data-deny]'
      ) ?? group.current
    )?.focus({ preventScroll: true });
  }, [settled]);

  const respond = (next) => {
    shouldFocus.current = true;
    if (controlled === undefined) setLocal(next);
    onDecision?.(next, scope);
  };

  return (
    <div
      ref={group}
      className={`[--ag-inner:max(4px,calc(var(--ag-radius)_-_6px))] box-border max-w-full rounded-[var(--ag-radius)] border border-[var(--border)] bg-[var(--sunken)] p-[6px] leading-[1.4] tracking-[-0.015em] text-[var(--text-primary)] shadow-[0_2px_3px_rgba(0,0,0,0.04),0_10px_24px_-10px_rgba(0,0,0,0.16)] ${className}`}
      role="group"
      tabIndex={-1}
      aria-labelledby={titleId}
      style={{
        '--ag-radius': `${radius}px`,
        width,
        ...style
      }}
    >
      <div className="flex items-center gap-[12px] py-[12px] pl-[9px] pr-[12px]">
        <div
          className="relative grid h-[50px] w-[50px] shrink-0 place-items-center text-[var(--text-primary)]"
          aria-hidden="true"
        >
          {icon ?? (
            <motion.svg
              width="50"
              height="50"
              viewBox="0 0 52 52"
              initial={false}
              animate={{ rotate: settled ? 0 : -5 }}
              transition={spring}
            >
              <path
                fill="currentColor"
                opacity="0.2"
                d="M4 13a5 5 0 015-5h10c4 0 4 5 8 5h16a5 5 0 015 5v21a5 5 0 01-5 5H9a5 5 0 01-5-5Z"
              />
              <motion.g
                initial={false}
                animate={{
                  y: settled ? 2 : scope === 'session' ? -5 : 0,
                  rotate: settled ? 0 : scope === 'session' ? 7 : -3
                }}
                transition={spring}
              >
                <rect
                  x="8"
                  y="16"
                  width="36"
                  height="24"
                  rx="3"
                  fill="var(--surface)"
                  stroke="var(--border-strong)"
                  strokeWidth="1"
                  transform="rotate(-4 26 28)"
                />
                <rect
                  x="10"
                  y="15"
                  width="33"
                  height="23"
                  rx="3"
                  fill="var(--bg)"
                  stroke="var(--border)"
                  strokeWidth="1"
                  transform="rotate(5 26 27)"
                />
                <path d="M15 19h12m-12 3h19" stroke="var(--text-secondary)" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
              </motion.g>
              <motion.path
                initial={false}
                animate={{ scaleY: settled ? 1.26 : scope === 'session' ? 0.91 : 1 }}
                transition={spring}
                style={{ originY: 1 }}
                fill="var(--text-primary)"
                d="M3 25a4 4 0 014-4h13c4 0 4-3 8-3h17a4 4 0 014 4l-1.6 17a6 6 0 01-6 5H10.6a6 6 0 01-6-5Z"
              />
            </motion.svg>
          )}
          <AnimatePresence initial={false}>
            {settled && (
              <motion.span
                className={`absolute bottom-[1px] right-[-2px] grid h-[22px] w-[22px] place-items-center rounded-full shadow-[0_0_0_3px_var(--sunken)] ${
                  allowed
                    ? 'bg-[var(--component-accent,#007AFF)] text-white'
                    : 'bg-[var(--surface)] text-[var(--text-primary)] border border-[var(--border-strong)]'
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={spring}
              >
                {allowed ? <Check size={13} strokeWidth={2.8} /> : <X size={13} strokeWidth={2.8} />}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className="min-w-0 flex-1 [overflow-wrap:anywhere]" role="status" aria-atomic="true">
          <motion.div
            key={decision ?? 'ask'}
            initial={reduce || !shouldFocus.current ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={fade}
          >
            <div className="text-[15px] font-semibold leading-[21px] tracking-[-0.025em]" id={titleId}>
              {settled ? (allowed ? 'Access allowed' : 'Access denied') : title}
            </div>
            <div className="mt-[3px] text-[13px] leading-[18px] text-[var(--text-secondary)]">
              {settled
                ? allowed
                  ? scope === 'once'
                    ? 'For this request only'
                    : 'Until this session ends'
                  : 'No access granted'
                : description}
            </div>
          </motion.div>
        </div>
        {settled && reversible && (
          <motion.button
            type="button"
            className="m-0 box-border flex h-[36px] w-[36px] shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-[11px] border border-[var(--border)] bg-[var(--surface)] p-0 text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.06)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[.965]"
            aria-label="Undo decision"
            onClick={() => respond(null)}
            initial={{ opacity: 0, rotate: reduce ? 0 : 40 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={spring}
          >
            <Undo2 size={17} strokeWidth={1.9} aria-hidden="true" />
          </motion.button>
        )}
      </div>
      <motion.div
        initial={false}
        animate={{ height: settled ? 0 : 'auto', opacity: settled ? 0 : 1 }}
        transition={{ ...spring, opacity: fade }}
        className="overflow-hidden"
        inert={settled}
      >
        {showScope && (
          <div
            role="radiogroup"
            aria-label="Access duration"
            className="relative grid grid-cols-2 rounded-[var(--ag-inner)] border border-[var(--border)] bg-[var(--bg)] p-[4px]"
          >
            <motion.div
              className="absolute bottom-[4px] left-[4px] top-[4px] w-[calc(50%_-_4px)] rounded-[max(3px,calc(var(--ag-inner)_-_4px))] border border-[var(--border)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
              aria-hidden="true"
              initial={false}
              animate={{ x: scope === 'once' ? '0%' : '100%' }}
              transition={spring}
            />
            {scopes.map((option) => (
              <button
                type="button"
                key={option}
                role="radio"
                className="relative m-0 box-border flex h-[36px] min-w-0 cursor-pointer touch-manipulation items-center justify-center gap-[6px] rounded-[max(3px,calc(var(--ag-inner)_-_4px))] border-0 bg-transparent p-0 text-[13px] font-semibold tracking-[-0.015em] text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007AFF)] aria-checked:text-[var(--text-primary)] motion-safe:transition-colors motion-safe:duration-150 motion-safe:active:scale-[.965]"
                data-scope={option}
                aria-checked={scope === option}
                tabIndex={scope === option ? 0 : -1}
                onClick={() => choose(option)}
                onKeyDown={(e) => {
                  if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
                  e.preventDefault();
                  const next =
                    e.key === 'Home' ? 'once' : e.key === 'End' ? 'session' : scope === 'once' ? 'session' : 'once';
                  choose(next);
                  group.current?.querySelector(`[data-scope="${next}"]`)?.focus();
                }}
              >
                {option === 'once' ? (
                  <Clock size={15} strokeWidth={1.8} aria-hidden="true" />
                ) : (
                  <MessageSquare size={15} strokeWidth={1.8} aria-hidden="true" />
                )}
                {labels[option]}
              </button>
            ))}
          </div>
        )}
        <div className="grid grid-cols-2 gap-[6px] pt-[6px]">
          <button
            type="button"
            data-deny=""
            className="m-0 box-border flex h-[42px] min-w-0 cursor-pointer touch-manipulation items-center justify-center gap-[6px] rounded-[var(--ag-inner)] border border-[var(--border)] bg-[var(--surface)] p-0 text-[14px] font-semibold tracking-[-0.015em] text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--component-accent,#007AFF)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[.965]"
            onClick={() => respond('deny')}
          >
            Deny
          </button>
          <button
            type="button"
            className="m-0 box-border flex h-[42px] min-w-0 cursor-pointer touch-manipulation items-center justify-center gap-[6px] rounded-[var(--ag-inner)] border-0 bg-[var(--text-primary)] p-0 text-[14px] font-semibold tracking-[-0.015em] text-[var(--bg)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--component-accent,#007AFF)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:active:scale-[.965]"
            onClick={() => respond('allow')}
          >
            Allow
          </button>
        </div>
      </motion.div>
    </div>
  );
}
