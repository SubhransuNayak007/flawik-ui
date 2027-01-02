import React, { Children, isValidElement, useContext, useMemo } from "react";
import HeroUiAvatar, { AvatarGroupContext } from "./HeroUiAvatar";

function AvatarGroupCount({ children, className = "", color, size, variant, ...props }) {
  const group = useContext(AvatarGroupContext);

  return (
    <HeroUiAvatar
      size={size ?? group.size}
      color={color ?? group.color}
      variant={variant ?? group.variant}
      data-slot="avatar-group-count"
      className={`ring-2 ring-[var(--surface)] ${className}`.trim()}
      {...props}
    >
      <HeroUiAvatar.Fallback>{children}</HeroUiAvatar.Fallback>
    </HeroUiAvatar>
  );
}

function AvatarGroupRoot({
  children,
  className = "",
  size = "md",
  color = "default",
  variant = "default",
  max,
  isGrid = false,
  overlap = "ring",
  ...props
}) {
  const ctx = useMemo(() => ({ size, color, variant }), [size, color, variant]);

  const avatarChildren = [];
  const countChildren = [];

  for (const child of Children.toArray(children)) {
    if (!isValidElement(child)) continue;
    if (child.type === AvatarGroupCount) {
      countChildren.push(child);
    } else {
      avatarChildren.push(child);
    }
  }

  const visible = max == null ? avatarChildren : avatarChildren.slice(0, Math.max(0, max));
  const extra = max == null ? 0 : Math.max(0, avatarChildren.length - visible.length);

  return (
    <AvatarGroupContext.Provider value={ctx}>
      <div
        role="group"
        aria-label="Avatar group"
        data-slot="avatar-group"
        data-overlap={overlap}
        className={`inline-flex items-center ${isGrid ? "flex-wrap gap-2" : "-space-x-2.5"} ${className}`.trim()}
        {...props}
      >
        {visible.map((child, idx) =>
          React.cloneElement(child, {
            key: child.key ?? idx,
            className: `${isGrid ? "" : "ring-2 ring-[var(--surface)]"} ${child.props.className ?? ""}`.trim(),
          })
        )}
        {countChildren.length > 0
          ? countChildren
          : extra > 0 && <AvatarGroupCount>+{extra}</AvatarGroupCount>}
      </div>
    </AvatarGroupContext.Provider>
  );
}

export const HeroUiAvatarGroup = Object.assign(AvatarGroupRoot, {
  Count: AvatarGroupCount,
});

export default HeroUiAvatarGroup;
