import React from 'react';
import { ArrowRight } from 'lucide-react';

const cn = (...classes) => classes.filter(Boolean).join(' ');

const DEFAULT_MENU_ITEMS = ['Feline Lore', 'Reading Room', 'Quiet Hours', 'Archive'];

/**
 * AnimataMenuAnimation — vertical navigation list that slides an arrow into view on hover.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataMenuAnimation({
  menuItems = DEFAULT_MENU_ITEMS,
  className,
}) {
  return (
    <div className={cn('flex min-w-fit flex-col gap-2 overflow-hidden px-6', className)}>
      {menuItems.map((item) => (
        <div
          key={item}
          className="group/menu flex cursor-pointer items-center gap-3 *:pointer-events-none"
        >
          <ArrowRight
            className="h-7 w-7 shrink-0 -translate-x-full text-[var(--text-primary)] opacity-0 transition-[transform,opacity,color] duration-300 ease-out group-hover/menu:translate-x-0 group-hover/menu:text-[var(--component-accent)] group-hover/menu:opacity-100"
            aria-hidden="true"
          />
          <span className="z-10 -translate-x-10 whitespace-nowrap text-3xl font-semibold tracking-tight text-[var(--text-primary)] transition-[transform,color] duration-300 ease-out group-hover/menu:translate-x-0 group-hover/menu:text-[var(--component-accent)]">
            {item}
          </span>
        </div>
      ))}
    </div>
  );
}
