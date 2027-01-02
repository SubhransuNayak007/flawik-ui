import React from 'react';

export function HeroUiFieldError({ children, className = '', isVisible = true, ...props }) {
  if (!isVisible || !children) return null;

  return (
    <div
      role="alert"
      data-visible="true"
      data-slot="field-error"
      className={`text-xs font-semibold leading-snug text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

HeroUiFieldError.displayName = 'HeroUI.FieldError';

export default HeroUiFieldError;
