import React, { createContext, useContext, useMemo } from "react";
import { ChevronRight } from "lucide-react";

const BreadcrumbsContext = createContext({ separator: null });

function BreadcrumbsRoot({ children, className = "", separator = null, ...props }) {
  const ctx = useMemo(() => ({ separator }), [separator]);

  return (
    <BreadcrumbsContext.Provider value={ctx}>
      <nav aria-label="Breadcrumb" data-slot="breadcrumbs" className={className} {...props}>
        <ol className="flex flex-wrap items-center gap-1.5 text-sm">{children}</ol>
      </nav>
    </BreadcrumbsContext.Provider>
  );
}

function BreadcrumbsItem({
  children,
  className = "",
  href,
  isCurrent = false,
  onClick,
  ...props
}) {
  const { separator } = useContext(BreadcrumbsContext);

  const renderSeparator = () => {
    if (separator) {
      return (
        <span
          aria-hidden="true"
          data-slot="breadcrumbs-separator"
          className="text-[var(--text-subtle)]"
        >
          {separator}
        </span>
      );
    }
    return (
      <ChevronRight
        aria-hidden="true"
        data-slot="breadcrumbs-separator"
        className="h-3.5 w-3.5 shrink-0 text-[var(--text-subtle)]"
      />
    );
  };

  return (
    <li
      data-slot="breadcrumbs-item"
      className={`inline-flex items-center gap-1.5 ${className}`.trim()}
    >
      {isCurrent ? (
        <span
          aria-current="page"
          data-slot="breadcrumbs-link"
          className="font-semibold text-[var(--text-primary)]"
          {...props}
        >
          {children}
        </span>
      ) : (
        <a
          href={href ?? "#"}
          onClick={onClick}
          data-slot="breadcrumbs-link"
          className="rounded text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          {...props}
        >
          {children}
        </a>
      )}
      {!isCurrent && renderSeparator()}
    </li>
  );
}

export const HeroUiBreadcrumbs = Object.assign(BreadcrumbsRoot, {
  Item: BreadcrumbsItem,
});

export default HeroUiBreadcrumbs;
