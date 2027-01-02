import React, { useId } from "react";

const SIZE_CLASSES = {
  sm: "h-4 w-4",
  md: "h-6 w-6",
  lg: "h-8 w-8",
};

const COLOR_CLASSES = {
  current: "text-current",
  accent: "text-[var(--component-accent,#007AFF)]",
  primary: "text-[var(--text-primary)]",
  secondary: "text-[var(--text-secondary)]",
};

/**
 * HeroUI-inspired Spinner component.
 */
export function HeroUiSpinner({
  size = "md",
  color = "accent",
  label = "Loading",
  className = "",
  ...props
}) {
  const id = useId();
  const sizeClass = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;
  const colorClass = COLOR_CLASSES[color] ?? COLOR_CLASSES.accent;

  return (
    <span
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-size={size}
      className={`inline-flex shrink-0 items-center justify-center ${sizeClass} ${colorClass} ${className}`.trim()}
      {...props}
    >
      <svg
        data-slot="spinner-icon"
        viewBox="0 0 24 24"
        className="h-full w-full animate-spin"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`sp-a-${id}`} x1="50%" x2="50%" y1="5.271%" y2="91.793%">
            <stop offset="0%" stopColor="currentColor" />
            <stop offset="100%" stopColor="currentColor" stopOpacity={0.55} />
          </linearGradient>
          <linearGradient id={`sp-b-${id}`} x1="50%" x2="50%" y1="15.24%" y2="87.15%">
            <stop offset="0%" stopColor="currentColor" stopOpacity={0} />
            <stop offset="100%" stopColor="currentColor" stopOpacity={0.55} />
          </linearGradient>
        </defs>
        <g fill="none">
          <path
            d="M8.749.021a1.5 1.5 0 0 1 .497 2.958A7.5 7.5 0 0 0 3 10.375a7.5 7.5 0 0 0 7.5 7.5v3c-5.799 0-10.5-4.7-10.5-10.5C0 5.23 3.726.865 8.749.021"
            fill={`url(#sp-a-${id})`}
            transform="translate(1.5 1.625)"
          />
          <path
            d="M15.392 2.673a1.5 1.5 0 0 1 2.119-.115A10.48 10.48 0 0 1 21 10.375c0 5.8-4.701 10.5-10.5 10.5v-3a7.5 7.5 0 0 0 5.007-13.084a1.5 1.5 0 0 1-.115-2.118"
            fill={`url(#sp-b-${id})`}
            transform="translate(1.5 1.625)"
          />
        </g>
      </svg>
    </span>
  );
}

HeroUiSpinner.displayName = "HeroUiSpinner";

export default HeroUiSpinner;
