import * as React from "react";
import { MinusIcon } from "lucide-react";

const cn = (...classes) => classes.filter(Boolean).join(" ");

const OTPContext = React.createContext({ value: "", activeIndex: -1, focused: false });

export function InputOTP({
  maxLength = 6,
  value: valueProp,
  defaultValue = "",
  onChange,
  disabled = false,
  className,
  containerClassName,
  children,
  ...props
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const [focused, setFocused] = React.useState(false);
  const inputRef = React.useRef(null);
  const isControlled = valueProp !== undefined;
  const value = isControlled ? valueProp : uncontrolled;

  const setValue = (raw) => {
    const next = raw.replace(/\s/g, "").slice(0, maxLength);
    if (!isControlled) setUncontrolled(next);
    onChange?.(next);
  };

  const activeIndex = focused ? Math.min(value.length, maxLength - 1) : -1;

  return (
    <OTPContext.Provider value={{ value, activeIndex, focused, maxLength }}>
      <div
        data-slot="input-otp"
        data-disabled={disabled || undefined}
        onClick={() => inputRef.current?.focus()}
        className={cn(
          "relative flex cursor-text items-center gap-2 select-none",
          disabled && "pointer-events-none opacity-50",
          containerClassName
        )}
      >
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          disabled={disabled}
          value={value}
          maxLength={maxLength}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-label="One-time code"
          className={cn("sr-only", className)}
          {...props}
        />
        {children}
      </div>
    </OTPContext.Provider>
  );
}

export function InputOTPGroup({ className, ...props }) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn("flex items-center", className)}
      {...props}
    />
  );
}

export function InputOTPSlot({ index, className, ...props }) {
  const { value, activeIndex, focused } = React.useContext(OTPContext);
  const char = value[index] ?? "";
  const isActive = focused && activeIndex === index;
  const hasFakeCaret = isActive && !char;

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive || undefined}
      className={cn(
        "relative flex size-9 items-center justify-center border-y border-r border-[var(--border-strong,#D4D4D4)] bg-[var(--bg,#FFFFFF)] text-sm font-semibold text-[var(--text-primary,#0A0A0A)] shadow-xs first:rounded-l-md first:border-l last:rounded-r-md",
        isActive &&
          "z-10 border-[var(--component-accent,#007AFF)] outline-2 outline-offset-0 outline-[var(--component-accent,#007AFF)]",
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <span
          aria-hidden="true"
          className="pointer-events-none h-4 w-px bg-[var(--text-primary,#0A0A0A)]"
        />
      )}
    </div>
  );
}

export function InputOTPSeparator({ className, ...props }) {
  return (
    <div
      data-slot="input-otp-separator"
      role="separator"
      className={cn("text-[var(--text-subtle,#737373)]", className)}
      {...props}
    >
      <MinusIcon className="size-4" />
    </div>
  );
}

export default InputOTP;
