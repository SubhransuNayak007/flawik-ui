import React from 'react';
import AnimatedShinyText from './AnimatedShinyText';

export default function AnimatedShinyTextShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2 shadow-xs">
        <AnimatedShinyText className="text-[14px]">Introducing Flawik Styles</AnimatedShinyText>
      </div>
    </div>
  );
}
