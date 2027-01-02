import React, { useId, useRef, useState } from 'react';

const OUTER_BLADE_PATH =
  'M98.00 50.00 C78.76 49.62 59.47 38.51 52.28 20.36 C53.41 18.69 55.00 17.43 56.61 16.33 C57.99 15.25 59.64 14.59 61.24 13.91 C74.03 9.68 86.09 19.36 93.13 28.94 A48 48 0 0 0 2.00 50.00 C21.24 50.38 40.53 61.49 47.72 79.64 C46.59 81.31 45.00 82.57 43.39 83.67 C42.01 84.75 40.36 85.41 38.76 86.09 C25.97 90.32 13.91 80.64 6.87 71.06 A48 48 0 0 0 98.00 50.00 Z';

const INNER_STAR_PATH =
  'M50.00 23.23 C54.08 35.11 62.92 46.71 75.94 50.00 C62.92 53.29 54.08 64.89 50.00 76.77 C45.92 64.89 37.08 53.29 24.06 50.00 C37.08 46.71 45.92 35.11 50.00 23.23 Z';

const COMBINED_PATH = `${OUTER_BLADE_PATH} ${INNER_STAR_PATH}`;

/**
 * Interactive metallic Flawik brand logo.
 * Upgrades the Lightswind sheen-sweep pattern with:
 *  - Pointer-tracking 3D magnetic tilt on the layered metallic mark.
 *  - Cursor-coupled specular spotlight masked precisely to the Flawik silhouette.
 *  - Hover-triggered diagonal gloss sweep across BOTH mark and wordmark.
 *  - Split-layer SVG choreography: outer vortex sweeps gently while inner star catches light.
 *  - Tactile spring press + ripple ring on click.
 * Fully adapts between dark and light themes via CSS custom properties,
 * with monochrome + single blue accent (#007AFF / #4DA3FF) compliance.
 */
export function InteractiveFlawikLogo({
  size = 28,
  showWordmark = true,
  isLight = false,
  className = '',
  wordmark = 'Flawik',
}) {
  const rawId = useId().replace(/:/g, '');
  const rootRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handlePointerMove = (e) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - ny) * 18,
      ry: (nx - 0.5) * 22,
      gx: Math.max(0, Math.min(100, nx * 100)),
      gy: Math.max(0, Math.min(100, ny * 100)),
    });
  };

  const handlePointerEnter = (e) => {
    setHovered(true);
    handlePointerMove(e);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const handlePointerDown = () => {
    setPulseKey((k) => k + 1);
  };

  const bodyStart = isLight ? '#4A5568' : '#FFFFFF';
  const bodyMid = isLight ? '#171717' : '#E5E7EB';
  const bodyEnd = isLight ? '#0A0A0A' : '#9CA3AF';
  const rimStart = isLight ? '#FFFFFF' : '#FFFFFF';
  const rimEnd = isLight ? '#007AFF' : '#4DA3FF';
  const spotColor = isLight ? '#4DA3FF' : '#FFFFFF';

  const markStyle = {
    width: `${size}px`,
    height: `${size}px`,
    '--fw-rx': `${tilt.rx.toFixed(2)}deg`,
    '--fw-ry': `${tilt.ry.toFixed(2)}deg`,
    '--fw-gx': `${tilt.gx.toFixed(1)}%`,
    '--fw-gy': `${tilt.gy.toFixed(1)}%`,
  };

  return (
    <span
      ref={rootRef}
      className={`flw-ilogo ${hovered ? 'is-hovered' : ''} ${className}`}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
    >
      <span className="flw-ilogo-mark" style={markStyle}>
        {pulseKey > 0 && (
          <span key={pulseKey} className="flw-ilogo-ripple" aria-hidden="true" />
        )}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          width={size}
          height={size}
          fill="none"
          aria-hidden="true"
          className="flw-ilogo-svg"
        >
          <defs>
            <linearGradient id={`fw-g-${rawId}`} x1="10" y1="8" x2="90" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={bodyStart} />
              <stop offset="46%" stopColor={bodyMid} />
              <stop offset="100%" stopColor={bodyEnd} />
            </linearGradient>
            <linearGradient id={`fw-rim-${rawId}`} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={rimStart} stopOpacity={isLight ? '0.6' : '0.92'} />
              <stop offset="55%" stopColor="#4DA3FF" stopOpacity="0.45" />
              <stop offset="100%" stopColor={rimEnd} stopOpacity="0.92" />
            </linearGradient>
            <radialGradient
              id={`fw-spot-${rawId}`}
              cx={`${tilt.gx}%`}
              cy={`${tilt.gy}%`}
              r="58%"
            >
              <stop offset="0%" stopColor={spotColor} stopOpacity={hovered ? '0.78' : '0'} />
              <stop offset="55%" stopColor="#4DA3FF" stopOpacity={hovered ? '0.32' : '0'} />
              <stop offset="100%" stopColor="#007AFF" stopOpacity="0" />
            </radialGradient>
            <clipPath id={`fw-clip-${rawId}`}>
              <path fillRule="evenodd" d={COMBINED_PATH} />
            </clipPath>
          </defs>

          <g className="flw-ilogo-outer">
            <path
              fill={`url(#fw-g-${rawId})`}
              fillRule="evenodd"
              d={COMBINED_PATH}
            />
            <path
              fill={`url(#fw-spot-${rawId})`}
              fillRule="evenodd"
              d={COMBINED_PATH}
            />
            <path
              fill="none"
              stroke={`url(#fw-rim-${rawId})`}
              strokeWidth="1.5"
              d={OUTER_BLADE_PATH}
            />
          </g>

          <g className="flw-ilogo-star">
            <path
              fill="none"
              stroke={`url(#fw-rim-${rawId})`}
              strokeWidth="1.6"
              strokeOpacity={hovered ? '0.95' : '0.52'}
              d={INNER_STAR_PATH}
            />
          </g>

          {hovered && (
            <g clipPath={`url(#fw-clip-${rawId})`} className="flw-ilogo-sweep-group">
              <rect
                x="-60"
                y="-20"
                width="36"
                height="140"
                fill="#FFFFFF"
                fillOpacity={isLight ? '0.55' : '0.72'}
                transform="skewX(-22)"
                className="flw-ilogo-sweep-bar"
              />
            </g>
          )}
        </svg>
      </span>

      {showWordmark && (
        <span className="flw-ilogo-word" data-text={wordmark}>
          {wordmark}
        </span>
      )}
    </span>
  );
}

export default InteractiveFlawikLogo;
