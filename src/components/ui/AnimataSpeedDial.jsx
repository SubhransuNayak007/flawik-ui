import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { BookOpen, Cat, Plus, Sparkles } from 'lucide-react';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_ACTIONS = [
  { icon: <Cat className="h-4 w-4" />, label: 'Log Cat', key: 'cat', action: () => {} },
  { icon: <BookOpen className="h-4 w-4" />, label: 'Open Folio', key: 'folio', action: () => {} },
  { icon: <Sparkles className="h-4 w-4" />, label: 'New Note', key: 'note', action: () => {} },
];

const SPEED_DIAL_CSS = `
@keyframes animata-sd-up { from { opacity: 0; transform: translateY(10px) scale(0.82); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes animata-sd-down { from { opacity: 0; transform: translateY(-10px) scale(0.82); } to { opacity: 1; transform: translateY(0) scale(1); } }
@keyframes animata-sd-left { from { opacity: 0; transform: translateX(10px) scale(0.82); } to { opacity: 1; transform: translateX(0) scale(1); } }
@keyframes animata-sd-right { from { opacity: 0; transform: translateX(-10px) scale(0.82); } to { opacity: 1; transform: translateX(0) scale(1); } }
[data-direction="up"] .speed-dial-item { animation-name: animata-sd-up; }
[data-direction="down"] .speed-dial-item { animation-name: animata-sd-down; }
[data-direction="left"] .speed-dial-item { animation-name: animata-sd-left; }
[data-direction="right"] .speed-dial-item { animation-name: animata-sd-right; }
.speed-dial-item {
  animation-duration: 120ms;
  animation-timing-function: cubic-bezier(0.2, 0, 0, 1);
  animation-fill-mode: both;
  animation-delay: calc(12ms + var(--i) * 22ms);
}
@media (prefers-reduced-motion: reduce) {
  .speed-dial-item { animation: none; opacity: 1; transform: none; }
  .speed-dial-trigger-icon { transition: none; }
}
`;

const shellClass =
  'flex shrink-0 touch-manipulation items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 text-[var(--text-primary)] shadow-md backdrop-blur-xl transition-colors hover:border-[var(--component-accent)] hover:text-[var(--component-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)] active:scale-[0.97]';

const menuAnchorClass = {
  up: 'bottom-full left-1/2 mb-2 -translate-x-1/2 origin-bottom',
  down: 'top-full left-1/2 mt-2 -translate-x-1/2 origin-top',
  left: 'right-full top-1/2 mr-2 -translate-y-1/2 origin-right',
  right: 'left-full top-1/2 ml-2 -translate-y-1/2 origin-left',
};

const menuLayoutClass = {
  up: 'flex flex-col-reverse items-center gap-2.5',
  down: 'flex flex-col items-center gap-2.5',
  left: 'flex flex-row-reverse items-center gap-2.5',
  right: 'flex flex-row items-center gap-2.5',
};

function arrowKeysForDirection(direction) {
  if (direction === 'up') return { prev: 'ArrowDown', next: 'ArrowUp' };
  if (direction === 'down') return { prev: 'ArrowUp', next: 'ArrowDown' };
  if (direction === 'left') return { prev: 'ArrowRight', next: 'ArrowLeft' };
  return { prev: 'ArrowLeft', next: 'ArrowRight' };
}

/**
 * AnimataSpeedDial — directional floating action menu with staggered item entrance and keyboard navigation.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataSpeedDial({
  direction = 'right',
  actionButtons = DEFAULT_ACTIONS,
  triggerLabel = 'Open actions menu',
  className = '',
  ...props
}) {
  const menuId = useId();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  const toggle = useCallback(() => {
    setOpen((value) => !value);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (rootRef.current?.contains(event.target)) return;
      setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    itemRefs.current[0]?.focus();
  }, [open]);

  const focusItem = (index) => {
    const count = actionButtons.length;
    if (count === 0) return;
    const next = (index + count) % count;
    itemRefs.current[next]?.focus();
  };

  const onMenuKeyDown = (event) => {
    const { prev, next } = arrowKeysForDirection(direction);
    const activeIndex = itemRefs.current.findIndex((node) => node === document.activeElement);

    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        setOpen(false);
        break;
      case 'Home':
        event.preventDefault();
        itemRefs.current[0]?.focus();
        break;
      case 'End':
        event.preventDefault();
        itemRefs.current[actionButtons.length - 1]?.focus();
        break;
      default:
        if (event.key === prev) {
          event.preventDefault();
          focusItem(activeIndex <= 0 ? actionButtons.length - 1 : activeIndex - 1);
        } else if (event.key === next) {
          event.preventDefault();
          focusItem(activeIndex < 0 ? 0 : activeIndex + 1);
        }
    }
  };

  return (
    <>
      <style>{SPEED_DIAL_CSS}</style>
      <div
        ref={rootRef}
        className={cn('relative inline-flex', className)}
        data-direction={direction}
        {...props}
      >
        <button
          ref={triggerRef}
          type="button"
          className={cn(shellClass, 'relative z-20 size-12')}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-controls={menuId}
          aria-label={open ? 'Close actions menu' : triggerLabel}
          onClick={toggle}
        >
          <span
            aria-hidden="true"
            className={cn(
              'speed-dial-trigger-icon flex items-center justify-center transition-transform duration-150 ease-out',
              open && 'rotate-45',
            )}
          >
            <Plus className="size-5" strokeWidth={2.25} />
          </span>
        </button>

        {open ? (
          <ul
            id={menuId}
            role="menu"
            aria-orientation={direction === 'up' || direction === 'down' ? 'vertical' : 'horizontal'}
            onKeyDown={onMenuKeyDown}
            className={cn(
              'absolute z-10 m-0 list-none p-0',
              menuAnchorClass[direction],
              menuLayoutClass[direction],
            )}
          >
            {actionButtons.map((action, index) => (
              <li
                key={action.key}
                role="none"
                className="speed-dial-item list-none"
                style={{ '--i': index }}
              >
                <button
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  type="button"
                  role="menuitem"
                  className={cn(shellClass, 'size-10')}
                  aria-label={action.label}
                  onClick={() => {
                    action.action?.();
                    close();
                  }}
                >
                  <span className="sr-only">{action.label}</span>
                  <span
                    aria-hidden="true"
                    className="flex size-4 items-center justify-center [&>svg]:size-4"
                  >
                    {action.icon}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );
}
