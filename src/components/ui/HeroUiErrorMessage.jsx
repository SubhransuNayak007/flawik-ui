import React from 'react';

export function HeroUiErrorMessage({ children, className = '', ...props }) {
  if (!children) return null;

  return (
    <p
      role="alert"
      data-slot="error-message"
      slot="errorMessage"
      className={`text-xs font-semibold leading-snug text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </p>
  );
}

HeroUiErrorMessage.displayName = 'HeroUI.ErrorMessage';

export default HeroUiErrorMessage;
