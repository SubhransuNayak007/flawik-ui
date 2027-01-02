import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

const METIS_CSS = `
.metis-text::after {
  content: "";
  position: absolute;
  left: 0;
  top: 100%;
  width: 100%;
  height: 1.5px;
  background: var(--component-accent);
  pointer-events: none;
  transform-origin: 100% 50%;
  transform: scale3d(0, 1, 1);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.metis-text:hover::after,
.metis-text:focus-visible::after,
.group:hover .metis-text--group::after,
.group:focus-visible .metis-text--group::after {
  transform-origin: 0% 50%;
  transform: scale3d(1, 1, 1);
}
@media (prefers-reduced-motion: reduce) {
  .metis-text::after { transition: none; }
}
`;

/**
 * AnimataMetisText — directional scaleX underline reveal with flipped transform-origin on enter and exit.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataMetisText({
  children = 'Read archive notes',
  as: Tag = 'span',
  groupHover = false,
  className = '',
  labelClassName = '',
  ...props
}) {
  return (
    <>
      <style>{METIS_CSS}</style>
      <Tag
        className={cn(
          'metis-text relative inline-block max-w-full cursor-pointer text-lg font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]',
          groupHover && 'metis-text--group',
          className,
        )}
        {...props}
      >
        <span className={cn('block', labelClassName)}>{children}</span>
      </Tag>
    </>
  );
}
