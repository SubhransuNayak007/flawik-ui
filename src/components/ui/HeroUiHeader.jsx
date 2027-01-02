import React from 'react';

export function HeroUiHeader({ children, className = '', ...props }) {
  return (
    <header
      data-slot="header"
      className={`px-2 py-1 text-xs font-semibold text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    >
      {children}
    </header>
  );
}

HeroUiHeader.displayName = 'HeroUI.Header';

export default HeroUiHeader;
