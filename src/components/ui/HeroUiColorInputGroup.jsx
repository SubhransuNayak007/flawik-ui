import React from "react";

function ColorInputGroupRoot({
  children,
  className = "",
  fullWidth = false,
  variant = "primary",
  ...props
}) {
  const surfaceClass =
    variant === "secondary"
      ? "bg-[var(--sunken)] border-[var(--border)]"
      : "bg-[var(--surface)] border-[var(--border)]";

  return (
    <div
      role="group"
      data-slot="color-input-group"
      data-variant={variant}
      className={`flex h-10 items-center gap-2 rounded-xl border px-3 shadow-[var(--shadow-sm)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--component-accent,#007AFF)] ${surfaceClass} ${fullWidth ? "w-full" : "w-56"} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ColorInputGroupPrefix({ children, className = "", ...props }) {
  return (
    <div
      data-slot="color-input-group-prefix"
      className={`flex shrink-0 items-center text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

function ColorInputGroupInput({ className = "", ...props }) {
  return (
    <input
      type="text"
      data-slot="color-input-group-input"
      className={`min-w-0 flex-1 bg-transparent font-mono text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] focus:outline-none ${className}`.trim()}
      {...props}
    />
  );
}

function ColorInputGroupSuffix({ children, className = "", ...props }) {
  return (
    <div
      data-slot="color-input-group-suffix"
      className={`flex shrink-0 items-center text-[var(--text-subtle)] ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export const HeroUiColorInputGroup = Object.assign(ColorInputGroupRoot, {
  Prefix: ColorInputGroupPrefix,
  Input: ColorInputGroupInput,
  Suffix: ColorInputGroupSuffix,
});

export default HeroUiColorInputGroup;
