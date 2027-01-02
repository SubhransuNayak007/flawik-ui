import React, { createContext, useContext, useId, useMemo, useState } from "react";

const SwitchContext = createContext({
  isSelected: false,
  isDisabled: false,
  size: "md",
  inputId: undefined,
  toggle: () => {},
});

const TRACK_SIZES = {
  sm: "h-5 w-9",
  md: "h-6 w-11",
  lg: "h-7 w-13",
};

const THUMB_SIZES = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

const THUMB_TRANSLATE = {
  sm: "translate-x-4",
  md: "translate-x-5",
  lg: "translate-x-6",
};

function SwitchRoot({
  children,
  isSelected: controlledSelected,
  defaultSelected = false,
  onChange,
  isDisabled = false,
  size = "md",
  className = "",
  ...props
}) {
  const inputId = useId();
  const [internalSelected, setInternalSelected] = useState(defaultSelected);
  const isSelected = controlledSelected !== undefined ? controlledSelected : internalSelected;

  const toggle = () => {
    if (isDisabled) return;
    const next = !isSelected;
    if (controlledSelected === undefined) setInternalSelected(next);
    onChange?.(next);
  };

  const ctx = useMemo(
    () => ({ isSelected, isDisabled, size, inputId, toggle }),
    [isSelected, isDisabled, size, inputId],
  );

  return (
    <SwitchContext.Provider value={ctx}>
      <div
        data-slot="switch"
        data-selected={isSelected || undefined}
        data-disabled={isDisabled || undefined}
        className={`inline-flex flex-col gap-1 ${className}`.trim()}
        {...props}
      >
        {typeof children === "function" ? children({ isSelected, isDisabled }) : children}
      </div>
    </SwitchContext.Provider>
  );
}

function SwitchContent({ children, className = "", ...props }) {
  const { isSelected, isDisabled, inputId, toggle } = useContext(SwitchContext);

  return (
    <label
      htmlFor={inputId}
      data-slot="switch-content"
      className={`inline-flex items-center gap-2.5 select-none ${
        isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
      } ${className}`.trim()}
      {...props}
    >
      <input
        id={inputId}
        type="checkbox"
        role="switch"
        checked={isSelected}
        disabled={isDisabled}
        onChange={toggle}
        aria-checked={isSelected}
        className="peer sr-only"
      />
      {typeof children === "function" ? children({ isSelected, isDisabled }) : children}
    </label>
  );
}

function SwitchControl({ children, className = "", ...props }) {
  const { isSelected, size } = useContext(SwitchContext);
  const trackSize = TRACK_SIZES[size] ?? TRACK_SIZES.md;

  return (
    <span
      data-slot="switch-control"
      data-selected={isSelected || undefined}
      className={`relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--component-accent,#007AFF)] ${trackSize} ${
        isSelected
          ? "bg-[var(--component-accent-fill,#0071EB)]"
          : "bg-[var(--border-strong)]"
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

function SwitchThumb({ children, className = "", ...props }) {
  const { isSelected, size } = useContext(SwitchContext);
  const thumbSize = THUMB_SIZES[size] ?? THUMB_SIZES.md;
  const translate = isSelected ? (THUMB_TRANSLATE[size] ?? THUMB_TRANSLATE.md) : "translate-x-0";

  return (
    <span
      data-slot="switch-thumb"
      data-selected={isSelected || undefined}
      className={`inline-flex items-center justify-center rounded-full bg-[var(--bg)] shadow-sm transition-transform ${thumbSize} ${translate} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

function SwitchIcon({ children, className = "", ...props }) {
  return (
    <span
      data-slot="switch-icon"
      className={`inline-flex items-center justify-center text-[var(--text-primary)] ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

export const HeroUiSwitch = Object.assign(SwitchRoot, {
  Content: SwitchContent,
  Control: SwitchControl,
  Thumb: SwitchThumb,
  Icon: SwitchIcon,
});

export default HeroUiSwitch;
