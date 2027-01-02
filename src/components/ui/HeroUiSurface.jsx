import React, { createContext, useContext, useMemo } from "react";

export const SurfaceContext = createContext({ variant: "default" });

const VARIANT_CLASSES = {
  default: "bg-[var(--surface)] border border-[var(--border)]",
  secondary: "bg-[var(--elevated)] border border-[var(--border)]",
  tertiary: "bg-[var(--sunken)] border border-[var(--border)]",
  transparent: "bg-transparent border border-transparent",
};

/**
 * HeroUI-inspired Surface container primitive.
 * Provides consistent background elevation and shares its variant via context.
 */
export function HeroUiSurface({
  children,
  variant = "default",
  as: Tag = "div",
  className = "",
  ...rest
}) {
  const ctx = useMemo(() => ({ variant }), [variant]);
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.default;

  return (
    <SurfaceContext.Provider value={ctx}>
      <Tag
        data-slot="surface"
        data-variant={variant}
        className={`rounded-2xl p-4 text-[var(--text-primary)] ${variantClass} ${className}`.trim()}
        {...rest}
      >
        {children}
      </Tag>
    </SurfaceContext.Provider>
  );
}

export function useSurfaceContext() {
  return useContext(SurfaceContext);
}

HeroUiSurface.displayName = "HeroUiSurface";

export default HeroUiSurface;
