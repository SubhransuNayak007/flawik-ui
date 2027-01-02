import React from 'react';

const cn = (...c) => c.filter(Boolean).join(' ');

function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

/**
 * AnimataFibonacciLines — progressive hairline dividers spaced by the Fibonacci sequence.
 * Adapted from codse/animata (MIT).
 */
export default function AnimataFibonacciLines({
  reverse = false,
  className = '',
  children,
  ...props
}) {
  return (
    <div
      className={cn(
        'flex w-full',
        reverse ? 'flex-col-reverse' : 'flex-col',
        className,
      )}
      {...props}
    >
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          style={{
            opacity: (i + 1) * 0.1,
            marginTop: fibonacci(i) + 2,
          }}
          className="w-full"
        >
          <div className="h-px w-full bg-[var(--text-primary)]/20" />
        </div>
      ))}
      {children}
    </div>
  );
}
