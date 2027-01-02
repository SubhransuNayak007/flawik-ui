import React from 'react';

export function HeroUiDescription({ children, className = '', ...props }) {
  if (!children) return null;

  return (
    <p
      data-slot="description"
      slot="description"
      className={`text-xs leading-relaxed text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </p>
  );
}

HeroUiDescription.displayName = 'HeroUI.Description';

export default HeroUiDescription;
