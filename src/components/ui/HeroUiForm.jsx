import React from 'react';

export function HeroUiForm({
  validationBehavior = 'native',
  className = '',
  children,
  ...props
}) {
  return (
    <form
      noValidate={validationBehavior === 'aria'}
      data-slot="form"
      className={`flex w-full flex-col gap-4 ${className}`.trim()}
      {...props}
    >
      {children}
    </form>
  );
}

HeroUiForm.displayName = 'HeroUI.Form';

export default HeroUiForm;
