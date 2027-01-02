import React, { useId } from 'react';

/**
 * CultHaloField — labeled form field wrapper with helper copy and validation state.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloField({
  label = 'Specimen Name',
  helper = 'Displayed in the public library index.',
  error = '',
  children,
  className = '',
}) {
  const id = useId();

  return (
    <div className={`flex w-full max-w-[320px] flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-[12.5px] font-semibold text-[var(--text-primary)]">
        {label}
      </label>
      {React.isValidElement(children) ? React.cloneElement(children, { id }) : children}
      {error ? (
        <p className="text-[11.5px] font-semibold text-[var(--text-primary)]" role="alert">
          {error}
        </p>
      ) : (
        helper && <p className="text-[11.5px] text-[var(--text-secondary)]">{helper}</p>
      )}
    </div>
  );
}
