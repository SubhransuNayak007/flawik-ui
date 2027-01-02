import React from 'react';
import { Link } from 'react-router-dom';
import { Droplet, LayoutGrid, Palette, Shapes, Smartphone } from 'lucide-react';
import { prefetchComponentsWorkspace, prefetchIconsWorkspace } from './icons/iconCache';
import { prefetchStylesWorkspace } from './styles/stylesCache';
import { prefetchMobileWorkspace } from './mobile/mobileCache';
import { prefetchBloodWorkspace } from './blood/bloodCache';

/**
 * Shared top-level workspace switch separating Flawik's five spaces:
 *   - Elements (/components)
 *   - Icons    (/icons)
 *   - Styles   (/styles)
 *   - Mobile   (/mobile)
 *   - Blood    (/blood)
 *
 * Uses a single CSS-transformed sliding pill (never cross-route layoutId) so
 * route switches feel instantaneous with zero flicker or layout shift.
 */
const WORKSPACES = [
  { id: 'components', label: 'Elements', to: '/components', Icon: LayoutGrid, prefetch: prefetchComponentsWorkspace },
  { id: 'icons', label: 'Icons', to: '/icons', Icon: Shapes, prefetch: prefetchIconsWorkspace },
  { id: 'styles', label: 'Styles', to: '/styles', Icon: Palette, prefetch: prefetchStylesWorkspace },
  { id: 'mobile', label: 'Mobile', to: '/mobile', Icon: Smartphone, prefetch: prefetchMobileWorkspace },
  { id: 'blood', label: 'Blood', to: '/blood', Icon: Droplet, prefetch: prefetchBloodWorkspace },
];

export default function WorkspaceSwitch({ active = 'components', onNavigate, className = '' }) {
  const activeIndex = Math.max(0, WORKSPACES.findIndex((w) => w.id === active));

  return (
    <nav
      aria-label="Workspace"
      className={`relative grid grid-cols-5 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-8px)/5)] rounded-lg border border-[var(--border)] bg-[var(--surface)] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: `translate3d(${activeIndex * 100}%, 0, 0)` }}
      />
      {WORKSPACES.map(({ id, label, to, Icon, prefetch }) => {
        const isActive = active === id;
        return (
          <Link
            key={id}
            to={to}
            onPointerEnter={prefetch}
            onFocus={prefetch}
            onClick={() => onNavigate?.(id)}
            aria-current={isActive ? 'page' : undefined}
            className={`relative z-10 flex min-h-[40px] flex-col items-center justify-center gap-0.5 rounded-lg px-1 py-1.5 text-[10.5px] leading-none transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)] ${
              isActive
                ? 'font-semibold text-[var(--text-primary)]'
                : 'font-normal text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={isActive ? 2.1 : 1.8} aria-hidden="true" />
            <span className="whitespace-nowrap">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
