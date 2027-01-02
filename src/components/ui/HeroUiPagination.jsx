import React, { createContext, useContext, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PaginationContext = createContext({ size: "md" });

function PaginationRoot({ children, className = "", size = "md", ...props }) {
  const contextValue = useMemo(() => ({ size }), [size]);

  return (
    <PaginationContext.Provider value={contextValue}>
      <nav
        aria-label="pagination"
        role="navigation"
        data-slot="pagination"
        data-size={size}
        className={`flex flex-wrap items-center justify-between gap-3 ${className}`.trim()}
        {...props}
      >
        {children}
      </nav>
    </PaginationContext.Provider>
  );
}

function PaginationSummary({ children, className = "", ...props }) {
  return (
    <div
      data-slot="pagination-summary"
      dir="auto"
      className={`text-xs text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function PaginationContent({ children, className = "", ...props }) {
  return (
    <ul
      data-slot="pagination-content"
      className={`m-0 flex list-none items-center gap-1 p-0 ${className}`.trim()}
      {...props}
    >
      {children}
    </ul>
  );
}

function PaginationItem({ children, className = "", ...props }) {
  return (
    <li data-slot="pagination-item" className={className} {...props}>
      {children}
    </li>
  );
}

function getButtonSizeClass(size) {
  if (size === "sm") return "h-7 min-w-7 px-2 text-xs";
  if (size === "lg") return "h-10 min-w-10 px-3.5 text-sm";
  return "h-8 min-w-8 px-2.5 text-sm";
}

function PaginationLink({ children, className = "", isActive = false, ...props }) {
  const { size } = useContext(PaginationContext);

  return (
    <button
      type="button"
      aria-current={isActive ? "page" : undefined}
      data-active={isActive ? "true" : undefined}
      data-slot="pagination-link"
      className={`inline-flex items-center justify-center rounded-lg font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-40 ${getButtonSizeClass(size)} ${
        isActive
          ? "bg-[var(--component-accent-fill,#0071EB)] text-white"
          : "text-[var(--text-primary)] hover:bg-[var(--sunken)]"
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

function PaginationPrevious({ children, className = "", ...props }) {
  const { size } = useContext(PaginationContext);

  return (
    <button
      type="button"
      data-slot="pagination-previous"
      className={`inline-flex items-center gap-1 rounded-lg font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-40 ${getButtonSizeClass(size)} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

function PaginationPreviousIcon({ children, className = "", ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="pagination-previous-icon"
      className={`inline-flex items-center justify-center ${className}`.trim()}
      {...props}
    >
      {children ?? <ChevronLeft className="h-4 w-4" />}
    </span>
  );
}

function PaginationNext({ children, className = "", ...props }) {
  const { size } = useContext(PaginationContext);

  return (
    <button
      type="button"
      data-slot="pagination-next"
      className={`inline-flex items-center gap-1 rounded-lg font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-40 ${getButtonSizeClass(size)} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

function PaginationNextIcon({ children, className = "", ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="pagination-next-icon"
      className={`inline-flex items-center justify-center ${className}`.trim()}
      {...props}
    >
      {children ?? <ChevronRight className="h-4 w-4" />}
    </span>
  );
}

function PaginationEllipsis({ className = "", ...props }) {
  return (
    <span
      aria-hidden="true"
      data-slot="pagination-ellipsis"
      className={`inline-flex h-8 min-w-8 items-center justify-center text-sm text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    >
      &hellip;
    </span>
  );
}

export const HeroUiPagination = Object.assign(PaginationRoot, {
  Summary: PaginationSummary,
  Content: PaginationContent,
  Item: PaginationItem,
  Link: PaginationLink,
  Previous: PaginationPrevious,
  PreviousIcon: PaginationPreviousIcon,
  Next: PaginationNext,
  NextIcon: PaginationNextIcon,
  Ellipsis: PaginationEllipsis,
});

export default HeroUiPagination;
