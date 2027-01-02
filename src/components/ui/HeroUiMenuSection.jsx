import React, { useId } from "react";

export function HeroUiMenuSection({
  children,
  className = "",
  title,
  ...props
}) {
  const headingId = useId();

  return (
    <div
      role="group"
      aria-labelledby={title ? headingId : undefined}
      data-slot="menu-section"
      className={`flex flex-col gap-0.5 py-1 first:pt-0 last:pb-0 ${className}`.trim()}
      {...props}
    >
      {title ? (
        <div
          id={headingId}
          data-slot="menu-section-header"
          className="px-3 py-1.5 text-xs font-semibold text-[var(--text-subtle)]"
        >
          {title}
        </div>
      ) : null}
      {children}
    </div>
  );
}

export default HeroUiMenuSection;
