import React, { createContext, useContext, useId, useMemo, useState } from "react";

export const TextFieldContext = createContext({
  variant: "primary",
  fullWidth: false,
  isDisabled: false,
  isInvalid: false,
  isRequired: false,
  inputId: undefined,
  descriptionId: undefined,
  errorId: undefined,
});

const INPUT_VARIANTS = {
  primary:
    "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] hover:border-[var(--border-strong)]",
  secondary:
    "border border-transparent bg-[var(--sunken)] text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] hover:border-[var(--border)]",
};

function TextFieldRoot({
  children,
  variant = "primary",
  fullWidth = false,
  isDisabled = false,
  isInvalid = false,
  isRequired = false,
  className = "",
  ...props
}) {
  const inputId = useId();
  const descriptionId = useId();
  const errorId = useId();

  const ctx = useMemo(
    () => ({ variant, fullWidth, isDisabled, isInvalid, isRequired, inputId, descriptionId, errorId }),
    [variant, fullWidth, isDisabled, isInvalid, isRequired, inputId, descriptionId, errorId],
  );

  return (
    <TextFieldContext.Provider value={ctx}>
      <div
        data-slot="textfield"
        data-variant={variant}
        data-invalid={isInvalid || undefined}
        data-disabled={isDisabled || undefined}
        className={`flex flex-col gap-1.5 ${fullWidth ? "w-full" : "w-auto"} ${className}`.trim()}
        {...props}
      >
        {children}
      </div>
    </TextFieldContext.Provider>
  );
}

function TextFieldLabel({ children, className = "", ...props }) {
  const { inputId, isRequired } = useContext(TextFieldContext);
  return (
    <label
      htmlFor={inputId}
      data-slot="label"
      className={`text-xs font-semibold text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
      {isRequired && <span className="ml-0.5 text-[var(--component-accent,#007AFF)]">*</span>}
    </label>
  );
}

function TextFieldInput({
  value,
  defaultValue,
  onChange,
  placeholder = "",
  type = "text",
  className = "",
  ...props
}) {
  const { variant, fullWidth, isDisabled, isInvalid, isRequired, inputId, descriptionId, errorId } =
    useContext(TextFieldContext);
  const [inner, setInner] = useState(defaultValue ?? "");
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : inner;
  const variantClass = INPUT_VARIANTS[variant] ?? INPUT_VARIANTS.primary;

  return (
    <input
      id={inputId}
      type={type}
      value={currentValue}
      onChange={(e) => {
        if (!isControlled) setInner(e.target.value);
        onChange?.(e.target.value, e);
      }}
      placeholder={placeholder}
      disabled={isDisabled}
      required={isRequired}
      aria-invalid={isInvalid || undefined}
      aria-describedby={isInvalid ? errorId : descriptionId}
      data-slot="input"
      className={`h-9 rounded-xl px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] disabled:cursor-not-allowed disabled:opacity-50 ${
        fullWidth ? "w-full" : "w-64"
      } ${isInvalid ? "border-[var(--text-primary)]" : ""} ${variantClass} ${className}`.trim()}
      {...props}
    />
  );
}

function TextFieldDescription({ children, className = "", ...props }) {
  const { descriptionId } = useContext(TextFieldContext);
  return (
    <p
      id={descriptionId}
      data-slot="description"
      className={`text-xs text-[var(--text-secondary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </p>
  );
}

function TextFieldError({ children, className = "", ...props }) {
  const { isInvalid, errorId } = useContext(TextFieldContext);
  if (!isInvalid) return null;
  return (
    <p
      id={errorId}
      role="alert"
      data-slot="field-error"
      className={`text-xs font-semibold text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </p>
  );
}

export const HeroUiTextField = Object.assign(TextFieldRoot, {
  Label: TextFieldLabel,
  Input: TextFieldInput,
  Description: TextFieldDescription,
  Error: TextFieldError,
});

export default HeroUiTextField;
