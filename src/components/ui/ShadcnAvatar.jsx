import React, { createContext, useContext, useState } from "react";

const cx = (...classes) => classes.filter(Boolean).join(" ");

const AvatarContext = createContext(null);

export function Avatar({ size = "default", className, children, ...props }) {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <AvatarContext.Provider value={{ imageLoaded, setImageLoaded, size }}>
      <div
        data-slot="avatar"
        data-size={size}
        className={cx(
          "group/avatar relative flex shrink-0 overflow-hidden rounded-full select-none",
          size === "lg" ? "size-10" : size === "sm" ? "size-6" : "size-8",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </AvatarContext.Provider>
  );
}

export function AvatarImage({ src, alt = "", className, onLoad, onError, ...props }) {
  const ctx = useContext(AvatarContext);
  const [failed, setFailed] = useState(false);

  if (!src || failed) return null;

  return (
    <img
      src={src}
      alt={alt}
      data-slot="avatar-image"
      onLoad={(e) => {
        ctx?.setImageLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setFailed(true);
        ctx?.setImageLoaded(false);
        onError?.(e);
      }}
      className={cx("aspect-square size-full object-cover", className)}
      {...props}
    />
  );
}

export function AvatarFallback({ className, ...props }) {
  const ctx = useContext(AvatarContext);
  if (ctx?.imageLoaded) return null;

  return (
    <div
      data-slot="avatar-fallback"
      className={cx(
        "flex size-full items-center justify-center rounded-full bg-[var(--sunken,#F5F5F5)] font-semibold text-[var(--text-secondary,#525252)]",
        ctx?.size === "sm" ? "text-xs" : "text-sm",
        className
      )}
      {...props}
    />
  );
}

export function AvatarBadge({ className, ...props }) {
  return (
    <span
      data-slot="avatar-badge"
      className={cx(
        "absolute right-0 bottom-0 z-10 inline-flex items-center justify-center rounded-full bg-[var(--component-accent-fill,#0071EB)] text-white ring-2 ring-[var(--bg,#FFFFFF)] select-none",
        "group-data-[size=sm]/avatar:size-2 group-data-[size=default]/avatar:size-2.5 group-data-[size=lg]/avatar:size-3",
        className
      )}
      {...props}
    />
  );
}

export function AvatarGroup({ className, ...props }) {
  return (
    <div
      data-slot="avatar-group"
      className={cx(
        "group/avatar-group flex -space-x-2 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-[var(--bg,#FFFFFF)]",
        className
      )}
      {...props}
    />
  );
}

export function AvatarGroupCount({ className, ...props }) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cx(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--sunken,#F5F5F5)] text-xs font-semibold text-[var(--text-secondary,#525252)] ring-2 ring-[var(--bg,#FFFFFF)]",
        className
      )}
      {...props}
    />
  );
}

export default Avatar;
