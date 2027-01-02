import React, { createContext, useContext, useMemo, useState } from "react";

export const AvatarGroupContext = createContext({
  size: "md",
  color: "default",
  variant: "default",
});

const AvatarContext = createContext({
  size: "md",
  status: "idle",
  setStatus: () => {},
});

const SIZE_CLASSES = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
};

const COLOR_CLASSES = {
  default: "bg-[var(--sunken)] text-[var(--text-primary)] border-[var(--border)]",
  accent:
    "bg-[var(--component-accent,#007AFF)]/12 text-[var(--component-accent,#007AFF)] border-[var(--component-accent,#007AFF)]/25",
  success: "bg-[var(--elevated)] text-[var(--text-primary)] border-[var(--border-strong)]",
  warning: "bg-[var(--sunken)] text-[var(--text-secondary)] border-[var(--border-strong)]",
  danger: "bg-[var(--accent)] text-[var(--accent-contrast)] border-transparent",
};

function AvatarRoot({
  children,
  className = "",
  size,
  color,
  variant,
  ...props
}) {
  const group = useContext(AvatarGroupContext);
  const [status, setStatus] = useState("idle");

  const finalSize = size ?? group.size ?? "md";
  const finalColor = color ?? group.color ?? "default";
  const finalVariant = variant ?? group.variant ?? "default";

  const ctx = useMemo(
    () => ({ size: finalSize, status, setStatus }),
    [finalSize, status]
  );

  const shapeClass = finalVariant === "square" ? "rounded-xl" : "rounded-full";
  const sizeClass = SIZE_CLASSES[finalSize] ?? SIZE_CLASSES.md;
  const colorClass = COLOR_CLASSES[finalColor] ?? COLOR_CLASSES.default;

  return (
    <AvatarContext.Provider value={ctx}>
      <span
        data-slot="avatar"
        data-size={finalSize}
        data-variant={finalVariant}
        className={`relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden border font-semibold ${shapeClass} ${sizeClass} ${colorClass} ${className}`.trim()}
        {...props}
      >
        {children}
      </span>
    </AvatarContext.Provider>
  );
}

function AvatarImage({ src, alt = "", className = "", onLoadingStatusChange, ...props }) {
  const { setStatus } = useContext(AvatarContext);

  if (!src) return null;

  return (
    <img
      src={src}
      alt={alt}
      data-slot="avatar-image"
      onLoad={() => {
        setStatus("loaded");
        onLoadingStatusChange?.("loaded");
      }}
      onError={() => {
        setStatus("error");
        onLoadingStatusChange?.("error");
      }}
      className={`h-full w-full object-cover ${className}`.trim()}
      {...props}
    />
  );
}

function AvatarFallback({ children, className = "", ...props }) {
  const { status } = useContext(AvatarContext);
  if (status === "loaded") return null;

  return (
    <span
      data-slot="avatar-fallback"
      className={`flex h-full w-full items-center justify-center font-semibold uppercase tracking-normal ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}

export const HeroUiAvatar = Object.assign(AvatarRoot, {
  Image: AvatarImage,
  Fallback: AvatarFallback,
});

export default HeroUiAvatar;
