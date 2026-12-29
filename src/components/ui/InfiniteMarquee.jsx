import React from 'react';

/**
 * Smooth CSS-driven infinite marquee that pauses on hover and respects reduced motion.
 */
export default function InfiniteMarquee({
  children,
  reverse = false,
  pauseOnHover = true,
  duration = 24,
  className = '',
}) {
  return (
    <div
      className={`fw-marquee group relative flex w-full overflow-hidden ${className}`}
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
      }}
    >
      <style>{css}</style>
      {[0, 1].map((dup) => (
        <div
          key={dup}
          aria-hidden={dup === 1}
          className={`fw-marquee-track flex shrink-0 items-center gap-3 pr-3 ${
            pauseOnHover ? 'group-hover:[animation-play-state:paused]' : ''
          }`}
          style={{
            animationDuration: `${duration}s`,
            animationDirection: reverse ? 'reverse' : 'normal',
          }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

const css = `
@keyframes fw-marquee-scroll {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-100%, 0, 0); }
}
.fw-marquee-track {
  animation-name: fw-marquee-scroll;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) {
  .fw-marquee-track { animation: none; }
}
`;
