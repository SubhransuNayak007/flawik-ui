import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { BookOpen, Bookmark, Cat, Compass, Sparkles } from 'lucide-react';

const cn = (...c) => c.filter(Boolean).join(' ');

const DEFAULT_MENU_ITEMS = [
  { icon: Cat, href: '#specimens', label: 'Cat Specimens' },
  { icon: BookOpen, href: '#library', label: 'Reading Room' },
  { icon: Compass, href: '#index', label: 'Catalog Index' },
  { icon: Bookmark, href: '#saved', label: 'Saved Notes' },
  { icon: Sparkles, href: '#featured', label: 'Featured' },
];

const FLOWER_CSS = `
.flower-petal {
  transition-property: transform, opacity;
  transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
}
@media (prefers-reduced-motion: reduce) {
  .flower-petal {
    transition: none !important;
  }
}
`;

function MenuToggler({
  isOpen,
  onToggle,
  backgroundColor,
  iconColor,
  animationDuration,
  togglerSize,
  iconSize,
  controlsId,
  triggerLabel,
  buttonRef,
}) {
  const lineHeight = Math.max(2, iconSize * 0.1);
  const lineWidth = iconSize * 0.8;
  const lineSpacing = iconSize * 0.25;

  return (
    <button
      ref={buttonRef}
      type="button"
      className="absolute inset-0 z-20 m-auto flex touch-manipulation cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]"
      style={{
        backgroundColor,
        color: iconColor,
        width: togglerSize,
        height: togglerSize,
      }}
      aria-expanded={isOpen}
      aria-haspopup="menu"
      aria-controls={controlsId}
      aria-label={isOpen ? 'Close menu' : triggerLabel}
      onClick={onToggle}
    >
      <span
        aria-hidden="true"
        className="relative flex flex-col items-center justify-center"
        style={{ width: iconSize, height: iconSize }}
      >
        {[0, 1, 2].map((i) => {
          const offset = (i - 1) * lineSpacing;
          let transform = `translateY(${offset}px)`;
          if (isOpen && i === 1) transform = 'translateY(0) rotate(45deg)';
          if (isOpen && i === 2) transform = 'translateY(0) rotate(-45deg)';
          if (isOpen && i === 0) transform = 'translateY(0)';

          return (
            <span
              key={i}
              className={cn(
                'absolute bg-current transition-[transform,opacity] ease-out motion-reduce:transition-none',
                isOpen && i === 0 && 'opacity-0',
              )}
              style={{
                transitionDuration: `${Math.min(animationDuration, 180)}ms`,
                width: lineWidth,
                height: lineHeight,
                transform,
              }}
            />
          );
        })}
      </span>
    </button>
  );
}

/**
 * AnimataFlowerMenu — radial petal menu with full arrow-key navigation and reduced-motion support.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFlowerMenu({
  menuItems = DEFAULT_MENU_ITEMS,
  iconColor = 'var(--accent-contrast)',
  backgroundColor = 'var(--accent)',
  animationDuration = 220,
  togglerSize = 48,
  petalGap = 28,
  triggerLabel = 'Open links menu',
  menuLabel = 'Menu',
  className = '',
  ...props
}) {
  const menuId = useId();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const itemRefs = useRef([]);
  const [isOpen, setIsOpen] = useState(false);

  const itemCount = menuItems.length;
  const safeTogglerSize = Math.max(44, togglerSize);
  const itemSize = 40;
  const iconSize = 20;
  const petalIconSize = 16;
  const orbitRadius = safeTogglerSize / 2 + itemSize / 2 + petalGap;
  const containerSize = (orbitRadius + itemSize / 2) * 2 + 8;

  const close = useCallback(() => {
    setIsOpen(false);
    triggerRef.current?.focus();
  }, []);

  const toggle = useCallback(() => {
    setIsOpen((value) => !value);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event) => {
      if (rootRef.current?.contains(event.target)) return;
      setIsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    itemRefs.current[0]?.focus();
  }, [isOpen]);

  const focusItem = (index) => {
    if (itemCount === 0) return;
    const next = (index + itemCount) % itemCount;
    itemRefs.current[next]?.focus();
  };

  const onMenuKeyDown = (event) => {
    const activeIndex = itemRefs.current.findIndex((node) => node === document.activeElement);
    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        close();
        break;
      case 'Tab':
        setIsOpen(false);
        break;
      case 'Home':
        event.preventDefault();
        itemRefs.current[0]?.focus();
        break;
      case 'End':
        event.preventDefault();
        itemRefs.current[itemCount - 1]?.focus();
        break;
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        focusItem(activeIndex < 0 ? 0 : activeIndex + 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        focusItem(activeIndex <= 0 ? itemCount - 1 : activeIndex - 1);
        break;
      default:
        break;
    }
  };

  return (
    <>
      <style>{FLOWER_CSS}</style>
      <nav
        ref={rootRef}
        aria-label={menuLabel}
        className={cn('relative mx-auto', className)}
        style={{ width: containerSize, height: containerSize, minHeight: containerSize }}
        {...props}
      >
        <MenuToggler
          isOpen={isOpen}
          onToggle={toggle}
          backgroundColor={backgroundColor}
          iconColor={iconColor}
          animationDuration={animationDuration}
          togglerSize={safeTogglerSize}
          iconSize={iconSize}
          controlsId={menuId}
          triggerLabel={triggerLabel}
          buttonRef={triggerRef}
        />

        <ul
          id={menuId}
          role="menu"
          aria-orientation="vertical"
          inert={!isOpen ? true : undefined}
          onKeyDown={onMenuKeyDown}
          className="absolute inset-0 m-0 list-none p-0"
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const angle = (360 / itemCount) * index;
            const openDelay = 10 + index * 20;
            const closeDelay = (itemCount - 1 - index) * 14;

            return (
              <li
                key={item.key ?? item.href}
                role="none"
                className={cn(
                  'flower-petal pointer-events-none absolute inset-0 m-auto opacity-0',
                  isOpen && 'pointer-events-auto opacity-100',
                )}
                style={{
                  width: itemSize,
                  height: itemSize,
                  transitionDuration: `${animationDuration}ms`,
                  transitionDelay: isOpen ? `${openDelay}ms` : `${closeDelay}ms`,
                  transform: isOpen
                    ? `rotate(${angle}deg) translateX(-${orbitRadius}px) scale(1)`
                    : 'rotate(0deg) translateX(0) scale(0.72)',
                }}
              >
                <a
                  ref={(node) => {
                    itemRefs.current[index] = node;
                  }}
                  href={item.href}
                  role="menuitem"
                  aria-label={item.label}
                  tabIndex={isOpen ? 0 : -1}
                  className={cn(
                    'flex size-full touch-manipulation items-center justify-center rounded-full transition-[transform,opacity] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)] active:scale-95',
                    isOpen ? 'opacity-100' : 'opacity-0',
                    'hover:scale-110 focus-visible:scale-110',
                  )}
                  style={{
                    backgroundColor,
                    color: iconColor,
                    transform: `rotate(-${angle}deg)`,
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                  }}
                >
                  <span className="sr-only">{item.label}</span>
                  <Icon aria-hidden="true" style={{ width: petalIconSize, height: petalIconSize }} />
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
