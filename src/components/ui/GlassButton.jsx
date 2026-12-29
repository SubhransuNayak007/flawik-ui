import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * GlassButton — tactile liquid glass button with specular top rim, subtle
 * backdrop blur, and elastic spring press response.
 * Adapted from bilalgursen/liquid-glass & liquefy-ui (MIT).
 */
export default function GlassButton({
  children,
  variant = 'glass',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const sizes = {
    sm: 'h-9 px-3.5 text-[12.5px]',
    md: 'h-11 px-5 text-[13.5px]',
    lg: 'h-12 px-6 text-[14.5px]',
    icon: 'h-11 w-11 p-0',
  };
  const variants = {
    glass:
      'border border-[var(--border-strong)] text-[var(--text-primary)] bg-[var(--surface)]/55 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_28px_-14px_rgba(0,0,0,0.45)] hover:bg-[var(--elevated)]/80',
    accent:
      'border border-[var(--component-accent,#007aff)] text-white bg-[var(--component-accent-fill,#0071eb)] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_12px_28px_-12px_rgba(0,0,0,0.45)] hover:brightness-105',
    subtle:
      'border border-[var(--border)] text-[var(--text-secondary)] bg-transparent hover:bg-[var(--elevated)]/60 hover:text-[var(--text-primary)]',
  };

  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={onClick}
      whileHover={reduceMotion || disabled ? undefined : { scale: 1.03 }}
      whileTap={reduceMotion || disabled ? undefined : { scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 460, damping: 26 }}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-semibold select-none transition-colors disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${sizes[size] || sizes.md} ${variants[variant] || variants.glass} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
