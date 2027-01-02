import React from 'react';
import AnimataFibonacciLines from './AnimataFibonacciLines';

export default function AnimataFibonacciLinesShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <p className="mb-3 text-xs font-semibold text-[var(--text-secondary)]">
          Fibonacci Rhythm
        </p>
        <AnimataFibonacciLines />
      </div>
    </div>
  );
}
