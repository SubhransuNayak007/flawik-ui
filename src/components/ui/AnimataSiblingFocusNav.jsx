import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

export const siblingFocusNavOpacityGroupClassName = cn(
  '[&:has(>a:hover)>a:not(:hover)]:opacity-30',
  '[&:has(>a:focus-visible)>a:not(:focus-visible)]:opacity-30',
);

const siblingFocusNavBlurGroupClassName = cn(
  '[&:has(>a:hover)>a:not(:hover)]:blur-sm',
  '[&:has(>a:focus-visible)>a:not(:focus-visible)]:blur-sm',
  'motion-reduce:[&:has(>a:hover)>a:not(:hover)]:blur-none',
  'motion-reduce:[&:has(>a:focus-visible)>a:not(:focus-visible)]:blur-none',
);

const siblingFocusNavLinkBaseClassName =
  'inline-flex min-h-11 touch-manipulation items-center text-sm font-semibold text-[var(--text-primary)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:rounded-md';

export function siblingFocusNavLinkClassName(mode = 'opacity') {
  return cn(
    siblingFocusNavLinkBaseClassName,
    mode === 'opacity'
      ? 'transition-opacity duration-200 ease-out motion-reduce:transition-none'
      : 'blur-0 transition-[filter] duration-200 ease-out motion-reduce:transition-none',
  );
}

export function siblingFocusNavGroupClassName(mode = 'opacity') {
  return mode === 'blur' ? siblingFocusNavBlurGroupClassName : siblingFocusNavOpacityGroupClassName;
}

export const siblingFocusNavSpacingXClassName = '[&>a:not(:last-child)]:pe-6';
export const siblingFocusNavSpacingYClassName = '[&>a:not(:last-child)]:pb-2.5';

function siblingFocusNavSpacingClassName(axis) {
  if (axis === 'y') return siblingFocusNavSpacingYClassName;
  if (axis === 'none') return undefined;
  return siblingFocusNavSpacingXClassName;
}

function SiblingFocusNavRoot({ mode = 'opacity', spacingAxis = 'x', className = '', ...props }) {
  return (
    <nav
      className={cn(
        'flex flex-wrap items-center',
        siblingFocusNavSpacingClassName(spacingAxis),
        siblingFocusNavGroupClassName(mode),
        className,
      )}
      {...props}
    />
  );
}

const siblingFocusNavLinkAnyModeClassName = cn(
  siblingFocusNavLinkBaseClassName,
  'transition-[opacity,filter] duration-200 ease-out motion-reduce:transition-none',
);

function SiblingFocusNavLink({ mode, className = '', ...props }) {
  const linkClassName = mode
    ? siblingFocusNavLinkClassName(mode)
    : siblingFocusNavLinkAnyModeClassName;

  return <a className={cn(linkClassName, className)} {...props} />;
}

/**
 * AnimataSiblingFocusNav — pure-CSS `:has()` navigation bar that dims or blurs sibling links on hover/focus.
 * Adapted from codse/animata (MIT).
 */
const AnimataSiblingFocusNav = Object.assign(SiblingFocusNavRoot, {
  Link: SiblingFocusNavLink,
});

export default AnimataSiblingFocusNav;
export { SiblingFocusNavLink };
