import React from "react";

const ANIMATION_CLASSES = {
  shimmer: "animate-pulse",
  pulse: "animate-pulse",
  none: "",
};

/**
 * HeroUI-inspired Skeleton loading placeholder.
 */
export function HeroUiSkeleton({
  animationType = "pulse",
  className = "",
  as: Tag = "div",
  ...props
}) {
  const animClass = ANIMATION_CLASSES[animationType] ?? ANIMATION_CLASSES.pulse;

  return (
    <Tag
      aria-hidden="true"
      data-slot="skeleton"
      data-animation-type={animationType}
      className={`rounded-lg bg-[var(--sunken)] ${animClass} ${className}`.trim()}
      {...props}
    />
  );
}

HeroUiSkeleton.displayName = "HeroUiSkeleton";

export default HeroUiSkeleton;
