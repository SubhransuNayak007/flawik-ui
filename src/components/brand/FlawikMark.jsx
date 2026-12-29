import React from 'react';

const MARK_PATH =
  'M98.00 50.00 C78.76 49.62 59.47 38.51 52.28 20.36 C53.41 18.69 55.00 17.43 56.61 16.33 C57.99 15.25 59.64 14.59 61.24 13.91 C74.03 9.68 86.09 19.36 93.13 28.94 A48 48 0 0 0 2.00 50.00 C21.24 50.38 40.53 61.49 47.72 79.64 C46.59 81.31 45.00 82.57 43.39 83.67 C42.01 84.75 40.36 85.41 38.76 86.09 C25.97 90.32 13.91 80.64 6.87 71.06 A48 48 0 0 0 98.00 50.00 Z M50.00 23.23 C54.08 35.11 62.92 46.71 75.94 50.00 C62.92 53.29 54.08 64.89 50.00 76.77 C45.92 64.89 37.08 53.29 24.06 50.00 C37.08 46.71 45.92 35.11 50.00 23.23 Z';

/**
 * Official Flawik brand mark.
 * Uses `currentColor` so it adapts seamlessly between light and dark surfaces.
 */
export function FlawikMark({ size = 20, className = '', ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path fill="currentColor" fillRule="evenodd" d={MARK_PATH} />
    </svg>
  );
}

export default FlawikMark;
