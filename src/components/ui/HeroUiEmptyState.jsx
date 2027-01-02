import React from 'react';

export function HeroUiEmptyState({ children, className = '', ...props }) {
  return (
    <div
      data-slot="empty-state"
      className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--sunken)] px-6 py-10 text-center text-sm text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children || 'No results found'}
    </div>
  );
}

HeroUiEmptyState.displayName = 'HeroUI.EmptyState';

export default HeroUiEmptyState;
