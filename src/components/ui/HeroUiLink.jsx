import React from "react";
import { ExternalLink } from "lucide-react";

function LinkRoot({
  children,
  className = "",
  isDisabled = false,
  href = "#",
  onClick,
  ...props
}) {
  const handleClick = (e) => {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    onClick?.(e);
  };

  return (
    <a
      href={isDisabled ? undefined : href}
      aria-disabled={isDisabled ? "true" : undefined}
      data-slot="link"
      data-disabled={isDisabled ? "true" : undefined}
      onClick={handleClick}
      className={`inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--component-accent,#007AFF)] hover:decoration-[var(--component-accent,#007AFF)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
        isDisabled ? "pointer-events-none opacity-45" : "cursor-pointer"
      } ${className}`.trim()}
      {...props}
    >
      {children}
    </a>
  );
}

function LinkIcon({ children, className = "", ...props }) {
  return (
    <span
      data-slot="link-icon"
      data-default-icon={!children ? "true" : undefined}
      className={`inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center ${className}`.trim()}
      {...props}
    >
      {children ?? (
        <ExternalLink
          aria-hidden="true"
          data-slot="link-default-icon"
          className="h-3.5 w-3.5"
        />
      )}
    </span>
  );
}

export const HeroUiLink = Object.assign(LinkRoot, {
  Icon: LinkIcon,
});

export default HeroUiLink;
