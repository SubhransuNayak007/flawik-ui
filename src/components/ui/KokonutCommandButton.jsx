import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const APPLE_PLATFORM = /mac|iphone|ipad|ipod/i;
const MODIFIERS = new Set(['mod', 'ctrl', 'alt', 'shift']);
const MAC_LABELS = { mod: '⌘', ctrl: '⌃', alt: '⌥', shift: '⇧' };
const PC_LABELS = { mod: 'Ctrl', ctrl: 'Ctrl', alt: 'Alt', shift: 'Shift' };

function parseShortcut(shortcut) {
  const parts = String(shortcut || 'mod+k')
    .toLowerCase()
    .split('+')
    .map((p) => p.trim())
    .filter(Boolean);
  const modifiers = parts.filter((p) => MODIFIERS.has(p));
  const key = parts.find((p) => !MODIFIERS.has(p)) || 'k';
  return { modifiers, key };
}

function keyLabel(key) {
  if (key === 'enter') return '↵';
  if (key === 'space') return 'Space';
  return key.length === 1 ? key.toUpperCase() : key;
}

function isModifierDown(mod, e, isMac) {
  if (mod === 'mod') return isMac ? e.metaKey : e.ctrlKey;
  if (mod === 'ctrl') return e.ctrlKey;
  if (mod === 'alt') return e.altKey;
  if (mod === 'shift') return e.shiftKey;
  return false;
}

function matchesShortcut(e, parsed, isMac) {
  const pressed = e.key.toLowerCase();
  const keyMatch =
    parsed.key === 'space'
      ? e.code === 'Space'
      : pressed === parsed.key ||
        e.code === `Key${parsed.key.toUpperCase()}` ||
        e.code === `Digit${parsed.key}`;
  if (!keyMatch) return false;
  return parsed.modifiers.every((m) => isModifierDown(m, e, isMac));
}

/**
 * KokonutCommandButton — button with physical keycaps that sink on press or matching keyboard shortcut.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutCommandButton({
  children = 'Search catalog',
  shortcut = 'mod+k',
  global = true,
  onClick,
  className = '',
  ...props
}) {
  const [isMac] = useState(() =>
    typeof navigator !== 'undefined'
      ? APPLE_PLATFORM.test(navigator.platform || navigator.userAgent)
      : true
  );
  const [pressed, setPressed] = useState(false);
  const [triggeredCount, setTriggeredCount] = useState(0);
  const btnRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const parsed = useMemo(() => parseShortcut(shortcut), [shortcut]);

  useEffect(() => {
    if (!global) return undefined;
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const isField = tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable;
      if (isField && !parsed.modifiers.some((m) => m !== 'shift')) return;
      if (matchesShortcut(e, parsed, isMac)) {
        e.preventDefault();
        setPressed(true);
        btnRef.current?.click();
      }
    };
    const onKeyUp = () => setPressed(false);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [global, isMac, parsed]);

  const labels = [
    ...parsed.modifiers.map((m) => (isMac ? MAC_LABELS[m] : PC_LABELS[m])),
    keyLabel(parsed.key),
  ];

  const handleClick = (e) => {
    setTriggeredCount((n) => n + 1);
    onClick?.(e);
  };

  return (
    <div className="inline-flex flex-col items-center gap-2">
      <button
        ref={btnRef}
        type="button"
        onClick={handleClick}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        className={`inline-flex h-10 cursor-pointer items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 text-[13px] font-semibold text-[var(--text-primary)] shadow-[0_2px_0_var(--border)] transition-[transform,background-color,border-color] duration-150 hover:bg-[var(--elevated)] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
          pressed && !reduceMotion ? 'translate-y-[1px] bg-[var(--sunken)]' : ''
        } ${className}`}
        {...props}
      >
        <span>{children}</span>
        <span className="inline-flex items-center gap-1" aria-hidden="true">
          {labels.map((cap, idx) => (
            <kbd
              key={`${cap}-${idx}`}
              className={`inline-flex h-5 min-w-5 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--sunken)] px-1.5 text-[11px] font-semibold text-[var(--text-secondary)] transition-transform duration-100 ${
                pressed && !reduceMotion
                  ? 'translate-y-[1px] shadow-none'
                  : 'shadow-[0_1.5px_0_var(--border-strong)]'
              }`}
            >
              {cap}
            </kbd>
          ))}
        </span>
      </button>
      {triggeredCount > 0 && (
        <span className="text-[11px] text-[var(--text-subtle)] tabular-nums">
          Triggered {triggeredCount}×
        </span>
      )}
    </div>
  );
}
