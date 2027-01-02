import React, { createContext, useContext, useMemo, useRef } from 'react';

const InputGroupContext = createContext({
  variant: 'primary',
  fullWidth: false,
});

const VARIANT_CLASSES = {
  primary: 'bg-[var(--surface)] border-[var(--border-strong)]',
  secondary: 'bg-[var(--sunken)] border-[var(--border)]',
};

export function InputGroupRoot({
  variant = 'primary',
  fullWidth = false,
  className = '',
  onClick,
  children,
  ...props
}) {
  const groupRef = useRef(null);
  const contextValue = useMemo(() => ({ variant, fullWidth }), [variant, fullWidth]);

  const handleClick = (e) => {
    const target = e.target;
    const input = groupRef.current?.querySelector('input, textarea');
    if (input && target !== input && !input.contains(target)) {
      input.focus();
    }
    onClick?.(e);
  };

  return (
    <InputGroupContext.Provider value={contextValue}>
      <div
        ref={groupRef}
        role="group"
        data-slot="input-group"
        onClick={handleClick}
        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm text-[var(--text-primary)] ${
          VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
        } ${fullWidth ? 'w-full' : 'w-72'} focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--component-accent,#007AFF)] ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </InputGroupContext.Provider>
  );
}

InputGroupRoot.displayName = 'HeroUI.InputGroup';

export function InputGroupPrefix({ children, className = '', ...props }) {
  return (
    <div
      data-slot="input-group-prefix"
      className={`flex shrink-0 items-center text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

InputGroupPrefix.displayName = 'HeroUI.InputGroup.Prefix';

export function InputGroupInput({ className = '', ...props }) {
  return (
    <input
      data-slot="input-group-input"
      className={`min-w-0 flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none disabled:opacity-50 ${className}`.trim()}
      {...props}
    />
  );
}

InputGroupInput.displayName = 'HeroUI.InputGroup.Input';

export function InputGroupTextArea({ className = '', ...props }) {
  return (
    <textarea
      data-slot="input-group-textarea"
      className={`min-w-0 flex-1 resize-none bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none disabled:opacity-50 ${className}`.trim()}
      {...props}
    />
  );
}

InputGroupTextArea.displayName = 'HeroUI.InputGroup.TextArea';

export function InputGroupSuffix({ children, className = '', ...props }) {
  return (
    <div
      data-slot="input-group-suffix"
      className={`flex shrink-0 items-center text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

InputGroupSuffix.displayName = 'HeroUI.InputGroup.Suffix';

export function useInputGroupContext() {
  return useContext(InputGroupContext);
}

const HeroUiInputGroup = Object.assign(InputGroupRoot, {
  Input: InputGroupInput,
  TextArea: InputGroupTextArea,
  Prefix: InputGroupPrefix,
  Suffix: InputGroupSuffix,
});

export default HeroUiInputGroup;
