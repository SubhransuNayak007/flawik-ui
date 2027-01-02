import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';

/**
 * CossPagination — accessible page navigation with previous, numbered pages, ellipsis, and next controls.
 * Adapted from cosscom/ui (MIT).
 */
export function Pagination({ className = '', children, ...props }) {
  return (
    <nav
      aria-label="pagination"
      data-slot="pagination"
      className={`mx-auto flex w-full justify-center ${className}`}
      {...props}
    >
      {children}
    </nav>
  );
}

export function PaginationContent({ className = '', children, ...props }) {
  return (
    <ul
      data-slot="pagination-content"
      className={`flex flex-row items-center gap-1 ${className}`}
      {...props}
    >
      {children}
    </ul>
  );
}

export function PaginationItem({ children, ...props }) {
  return (
    <li data-slot="pagination-item" {...props}>
      {children}
    </li>
  );
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]';

export function PaginationLink({
  className = '',
  isActive = false,
  disabled = false,
  onClick,
  children,
  ...props
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-current={isActive ? 'page' : undefined}
      data-active={isActive || undefined}
      data-slot="pagination-link"
      onClick={onClick}
      className={`inline-flex h-8 min-w-8 cursor-pointer select-none items-center justify-center rounded-lg border px-2 text-[13px] font-semibold transition-[background-color,border-color,color] duration-150 disabled:pointer-events-none disabled:opacity-45 ${focusRing} ${
        isActive
          ? 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-xs'
          : 'border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function PaginationPrevious({ className = '', ...props }) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      className={`gap-1 px-2.5 ${className}`}
      {...props}
    >
      <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="max-sm:hidden">Previous</span>
    </PaginationLink>
  );
}

export function PaginationNext({ className = '', ...props }) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      className={`gap-1 px-2.5 ${className}`}
      {...props}
    >
      <span className="max-sm:hidden">Next</span>
      <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </PaginationLink>
  );
}

export function PaginationEllipsis({ className = '', ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="pagination-ellipsis"
      className={`flex h-8 min-w-7 items-center justify-center text-[var(--text-subtle)] ${className}`}
      {...props}
    >
      <MoreHorizontal className="h-4 w-4" />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export default function CossPagination({
  totalPages = 8,
  defaultPage = 2,
  page: controlledPage,
  onPageChange,
}) {
  const [internalPage, setInternalPage] = useState(defaultPage);
  const current = controlledPage ?? internalPage;

  const goTo = (next) => {
    const clamped = Math.max(1, Math.min(totalPages, next));
    if (controlledPage === undefined) setInternalPage(clamped);
    onPageChange?.(clamped);
  };

  const buildPages = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const items = [1];
    if (current > 3) items.push('ellipsis-start');
    const start = Math.max(2, current - 1);
    const end = Math.min(totalPages - 1, current + 1);
    for (let i = start; i <= end; i += 1) items.push(i);
    if (current < totalPages - 2) items.push('ellipsis-end');
    items.push(totalPages);
    return items;
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              disabled={current <= 1}
              onClick={() => goTo(current - 1)}
            />
          </PaginationItem>
          {buildPages().map((entry) =>
            typeof entry === 'string' ? (
              <PaginationItem key={entry}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={entry}>
                <PaginationLink
                  isActive={entry === current}
                  onClick={() => goTo(entry)}
                >
                  {entry}
                </PaginationLink>
              </PaginationItem>
            )
          )}
          <PaginationItem>
            <PaginationNext
              disabled={current >= totalPages}
              onClick={() => goTo(current + 1)}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <p className="text-[12px] text-[var(--text-secondary)]">
        Shelf {current} of {totalPages} in the cat library catalog
      </p>
    </div>
  );
}
