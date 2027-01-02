import React, { createContext, useContext, useMemo, useRef, useState } from 'react';

const InputOTPContext = createContext({
  value: '',
  maxLength: 6,
  activeIndex: -1,
  isFocused: false,
  isDisabled: false,
  isInvalid: false,
  variant: 'primary',
});

export function InputOTPRoot({
  maxLength = 6,
  value: controlledValue,
  defaultValue = '',
  onChange,
  onComplete,
  isDisabled = false,
  isInvalid = false,
  variant = 'primary',
  className = '',
  children,
  'aria-label': ariaLabel = 'One-time passcode',
  ...props
}) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  const value = controlledValue !== undefined ? controlledValue : internalValue;
  const activeIndex = isFocused ? Math.min(value.length, maxLength - 1) : -1;

  const updateValue = (raw) => {
    if (isDisabled) return;
    const cleaned = raw.replace(/\D/g, '').slice(0, maxLength);
    if (controlledValue === undefined) setInternalValue(cleaned);
    onChange?.(cleaned);
    if (cleaned.length === maxLength) {
      onComplete?.(cleaned);
    }
  };

  const contextValue = useMemo(
    () => ({ value, maxLength, activeIndex, isFocused, isDisabled, isInvalid, variant }),
    [value, maxLength, activeIndex, isFocused, isDisabled, isInvalid, variant],
  );

  return (
    <InputOTPContext.Provider value={contextValue}>
      <div
        data-slot="input-otp"
        data-disabled={isDisabled ? 'true' : undefined}
        data-invalid={isInvalid ? 'true' : undefined}
        onClick={() => !isDisabled && inputRef.current?.focus()}
        className={`relative inline-flex cursor-text items-center gap-2 ${
          isDisabled ? 'cursor-not-allowed opacity-50' : ''
        } ${className}`.trim()}
        {...props}
      >
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label={ariaLabel}
          disabled={isDisabled}
          maxLength={maxLength}
          value={value}
          onChange={(e) => updateValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="absolute inset-0 h-full w-full cursor-text opacity-0"
        />
        {children}
      </div>
    </InputOTPContext.Provider>
  );
}

InputOTPRoot.displayName = 'HeroUI.InputOTP';

export function InputOTPGroup({ className = '', children, ...props }) {
  return (
    <div
      data-slot="input-otp-group"
      className={`inline-flex items-center gap-1.5 ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

InputOTPGroup.displayName = 'HeroUI.InputOTP.Group';

export function InputOTPSlot({ index, className = '', ...props }) {
  const ctx = useContext(InputOTPContext);
  const char = ctx.value[index] || '';
  const isActive = ctx.isFocused && ctx.activeIndex === index;
  const surfaceClass =
    ctx.variant === 'secondary'
      ? 'bg-[var(--sunken)]'
      : 'bg-[var(--surface)]';

  return (
    <div
      aria-hidden="true"
      data-slot="input-otp-slot"
      data-active={isActive ? 'true' : undefined}
      data-filled={char ? 'true' : undefined}
      data-invalid={ctx.isInvalid ? 'true' : undefined}
      data-disabled={ctx.isDisabled ? 'true' : undefined}
      className={`relative flex h-11 w-10 items-center justify-center rounded-xl border text-base font-semibold tabular-nums text-[var(--text-primary)] ${surfaceClass} ${
        ctx.isInvalid
          ? 'border-[var(--text-primary)]'
          : isActive
            ? 'border-[var(--component-accent,#007AFF)] outline-2 outline-offset-1 outline-[var(--component-accent,#007AFF)]'
            : 'border-[var(--border-strong)]'
      } ${className}`.trim()}
      {...props}
    >
      {char ? (
        <div data-slot="input-otp-slot-value">{char}</div>
      ) : isActive ? (
        <div
          data-slot="input-otp-caret"
          className="h-5 w-0.5 animate-pulse bg-[var(--component-accent,#007AFF)]"
        />
      ) : null}
    </div>
  );
}

InputOTPSlot.displayName = 'HeroUI.InputOTP.Slot';

export function InputOTPSeparator({ className = '', ...props }) {
  return (
    <div
      aria-hidden="true"
      data-slot="input-otp-separator"
      className={`h-0.5 w-2.5 rounded-full bg-[var(--border-strong)] ${className}`.trim()}
      {...props}
    />
  );
}

InputOTPSeparator.displayName = 'HeroUI.InputOTP.Separator';

const HeroUiInputOtp = Object.assign(InputOTPRoot, {
  Group: InputOTPGroup,
  Slot: InputOTPSlot,
  Separator: InputOTPSeparator,
});

export default HeroUiInputOtp;
