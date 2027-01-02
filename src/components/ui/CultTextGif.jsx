import React, { useState } from 'react';

/**
 * CultTextGif — display text filled with a clipped media texture or fallback ink.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultTextGif({
  src = '/images/cats/moon-cat.jpg',
  text = 'MOON CAT',
  size = 'lg',
  className = '',
}) {
  const [failed, setFailed] = useState(false);

  const sizeClass =
    size === 'xl'
      ? 'text-5xl sm:text-6xl'
      : size === 'sm'
        ? 'text-2xl sm:text-3xl'
        : 'text-4xl sm:text-5xl';

  return (
    <div className={`relative inline-block ${className}`}>
      {src && !failed && (
        <img
          src={src}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute h-0 w-0 opacity-0"
          onError={() => setFailed(true)}
        />
      )}
      <span
        className={`inline-block font-semibold tracking-tight leading-none ${sizeClass} ${
          !failed && src ? 'bg-clip-text text-transparent' : 'text-[var(--text-primary)]'
        }`}
        style={
          !failed && src
            ? {
                backgroundImage: `url(${src})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }
            : undefined
        }
      >
        {text}
      </span>
    </div>
  );
}
