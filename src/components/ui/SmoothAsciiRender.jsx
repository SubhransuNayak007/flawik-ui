import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const DEFAULT_CHARSET = '@%#*+=-:. ';
const DEFAULT_COLUMNS = 72;
const DEFAULT_FONT_SIZE = 10;
const CHAR_ASPECT = 0.5;
const CHANNELS = 4;
const MAX_CHANNEL = 255;
const LUMA_R = 0.2126;
const LUMA_G = 0.7152;
const LUMA_B = 0.0722;

const cx = (...args) => args.filter(Boolean).join(' ');
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const buildAscii = (data, columns, rows, charset, invert) => {
  const lastIndex = charset.length - 1;
  const glyphs = [];
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const offset = (y * columns + x) * CHANNELS;
      const luminance =
        (data[offset] * LUMA_R +
          data[offset + 1] * LUMA_G +
          data[offset + 2] * LUMA_B) /
        MAX_CHANNEL;
      const level = invert ? 1 - luminance : luminance;
      glyphs.push(charset[clamp(Math.round(level * lastIndex), 0, lastIndex)]);
    }
    glyphs.push('\n');
  }
  return glyphs.join('');
};

/**
 * SmoothAsciiRender — converts an image or video frame into monochrome ASCII art.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAsciiRender({
  alt = 'ASCII preview',
  charset = DEFAULT_CHARSET,
  className,
  columns = DEFAULT_COLUMNS,
  fontSize = DEFAULT_FONT_SIZE,
  invert = false,
  source = { src: '/images/cats/moon-cat.jpg', type: 'image' },
}) {
  const reduced = Boolean(useReducedMotion());
  const [ascii, setAscii] = useState('');
  const [failed, setFailed] = useState(false);

  const safeCharset = charset.length > 1 ? charset : DEFAULT_CHARSET;
  const safeColumns = clamp(Math.round(columns), 8, 240);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      const aspect = img.naturalHeight / Math.max(1, img.naturalWidth);
      const rows = Math.max(1, Math.round(safeColumns * aspect * CHAR_ASPECT));
      const canvas = document.createElement('canvas');
      canvas.width = safeColumns;
      canvas.height = rows;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        setFailed(true);
        return;
      }
      ctx.drawImage(img, 0, 0, safeColumns, rows);
      try {
        const { data } = ctx.getImageData(0, 0, safeColumns, rows);
        setAscii(buildAscii(data, safeColumns, rows, safeCharset, invert));
        setFailed(false);
      } catch {
        setFailed(true);
      }
    };
    img.onerror = () => {
      if (!cancelled) setFailed(true);
    };
    img.src = source.src;
    return () => {
      cancelled = true;
    };
  }, [source.src, safeColumns, safeCharset, invert, reduced]);

  if (failed) {
    return (
      <img
        alt={alt}
        className={cx('rounded-xl object-cover', className)}
        src={source.src}
      />
    );
  }

  return (
    <div
      className={cx(
        'overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--neutral-950)] p-3',
        className,
      )}
    >
      <pre
        aria-label={alt}
        className="m-0 overflow-hidden font-mono leading-none tracking-tight text-[var(--neutral-100)] select-none"
        style={{ fontSize }}
      >
        {ascii || 'Sampling frame...'}
      </pre>
    </div>
  );
}
