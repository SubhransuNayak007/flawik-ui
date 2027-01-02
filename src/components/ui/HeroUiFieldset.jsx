import React, { createContext, useContext, useMemo } from 'react';

const FieldsetContext = createContext({ disabled: false });

export function FieldsetRoot({ disabled = false, className = '', children, ...props }) {
  const contextValue = useMemo(() => ({ disabled }), [disabled]);

  return (
    <FieldsetContext.Provider value={contextValue}>
      <fieldset
        disabled={disabled}
        data-disabled={disabled ? 'true' : undefined}
        data-slot="fieldset"
        className={`flex w-full flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${
          disabled ? 'opacity-60' : ''
        } ${className}`.trim()}
        {...props}
      >
        {children}
      </fieldset>
    </FieldsetContext.Provider>
  );
}

FieldsetRoot.displayName = 'HeroUI.Fieldset';

export function FieldsetLegend({ className = '', children, ...props }) {
  return (
    <legend
      data-slot="fieldset-legend"
      className={`px-1 text-sm font-semibold text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </legend>
  );
}

FieldsetLegend.displayName = 'HeroUI.Fieldset.Legend';

export function FieldGroup({ className = '', children, ...props }) {
  return (
    <div
      data-slot="fieldset-field-group"
      className={`flex flex-col gap-3 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

FieldGroup.displayName = 'HeroUI.Fieldset.Group';

export function FieldsetActions({ className = '', children, ...props }) {
  return (
    <div
      data-slot="fieldset-actions"
      className={`flex items-center justify-end gap-2 pt-1 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

FieldsetActions.displayName = 'HeroUI.Fieldset.Actions';

export function useFieldsetContext() {
  return useContext(FieldsetContext);
}

const HeroUiFieldset = Object.assign(FieldsetRoot, {
  Legend: FieldsetLegend,
  Group: FieldGroup,
  Actions: FieldsetActions,
});

export default HeroUiFieldset;
