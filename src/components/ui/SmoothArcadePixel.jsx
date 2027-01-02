import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useMemo, useRef } from 'react';

const FONT_GLYPH_ROWS = {
  ' ': ['.....', '.....', '.....', '.....', '.....', '.....', '.....'],
  '-': ['.....', '.....', '.....', '#####', '.....', '.....', '.....'],
  ',': ['.....', '.....', '.....', '.....', '..#..', '..#..', '.#...'],
  ':': ['.....', '..#..', '..#..', '.....', '..#..', '..#..', '.....'],
  '!': ['..#..', '..#..', '..#..', '..#..', '..#..', '.....', '..#..'],
  '?': ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'],
  '.': ['.....', '.....', '.....', '.....', '.....', '..#..', '..#..'],
  '*': ['.....', '#.#.#', '.###.', '#####', '.###.', '#.#.#', '.....'],
  0: ['.###.', '#...#', '#..##', '#.#.#', '##..#', '#...#', '.###.'],
  1: ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '.###.'],
  2: ['.###.', '#...#', '....#', '...#.', '..#..', '.#...', '#####'],
  3: ['.###.', '#...#', '....#', '..##.', '....#', '#...#', '.###.'],
  4: ['#...#', '#...#', '#...#', '#####', '....#', '....#', '....#'],
  5: ['#####', '#....', '#....', '####.', '....#', '....#', '####.'],
  6: ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'],
  7: ['#####', '....#', '...#.', '..#..', '..#..', '..#..', '..#..'],
  8: ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'],
  9: ['.###.', '#...#', '#...#', '.####', '....#', '#...#', '.###.'],
  A: ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  B: ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  C: ['.####', '#....', '#....', '#....', '#....', '#....', '.####'],
  D: ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
  F: ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  G: ['.####', '#....', '#....', '#..##', '#...#', '#...#', '.####'],
  H: ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  I: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '#####'],
  J: ['..###', '...#.', '...#.', '...#.', '...#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#.#.#', '#..##', '#...#', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  Q: ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  S: ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '#.#.#', '.#.#.'],
  X: ['#...#', '#...#', '.#.#.', '..#..', '.#.#.', '#...#', '#...#'],
  Y: ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'],
  Z: ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
};

const FONT_COLUMNS = 5;
const FONT_ROWS = 7;
const CHARACTER_SPACING_COLUMNS = 1;
const CHARACTER_UNIT_WIDTH = FONT_COLUMNS + CHARACTER_SPACING_COLUMNS;
const BLANK_CELL_CHARACTERS = new Set(['.', ' ']);

const characterToCellValue = (character) => {
  if (BLANK_CELL_CHARACTERS.has(character)) return 0;
  const parsed = Number.parseInt(character, 10);
  return Number.isNaN(parsed) ? 1 : parsed;
};

const rowsToGrid = (rows) =>
  rows.map((row) => Array.from(row, characterToCellValue));

export const PIXEL_FONT_5X7 = Object.fromEntries(
  Object.entries(FONT_GLYPH_ROWS).map(([character, rows]) => [
    character,
    rowsToGrid(rows),
  ]),
);

export const ARCADE_SPRITES = {
  alien: rowsToGrid([
    '..#.....#..',
    '...#...#...',
    '..#######..',
    '.##.###.##.',
    '###########',
    '#.#######.#',
    '#.#.....#.#',
    '...##.##...',
  ]),
  alienAlt: rowsToGrid([
    '..#.....#..',
    '#..#...#..#',
    '#.#######.#',
    '###.###.###',
    '###########',
    '.#########.',
    '..#.....#..',
    '.##.....##.',
  ]),
  arrow: rowsToGrid([
    '....#....',
    '....##...',
    '....###..',
    '########.',
    '#########',
    '########.',
    '....###..',
    '....##...',
    '....#....',
  ]),
  heart: rowsToGrid([
    '.###.###.',
    '#22######',
    '#2#######',
    '#########',
    '.#######.',
    '..#####..',
    '...###...',
    '....#....',
  ]),
};

const BLANK_GLYPH_GRID = rowsToGrid(
  Array.from({ length: FONT_ROWS }, () => '.'.repeat(FONT_COLUMNS)),
);

const getGlyphGrid = (character) =>
  PIXEL_FONT_5X7[character.toUpperCase()] ?? BLANK_GLYPH_GRID;

const buildTextGrid = (text) => {
  const characters = text.length > 0 ? Array.from(text) : [' '];
  const rows = Array.from({ length: FONT_ROWS }, () => []);

  for (const [index, character] of characters.entries()) {
    const glyph = getGlyphGrid(character);
    for (let rowIndex = 0; rowIndex < FONT_ROWS; rowIndex++) {
      rows[rowIndex].push(...glyph[rowIndex]);
      if (index < characters.length - 1) {
        rows[rowIndex].push(0);
      }
    }
  }
  return rows;
};

const resolveGrid = (sprite, text) => {
  if (sprite && sprite.length > 0) return sprite;
  if (typeof text === 'string') return buildTextGrid(text);
  return BLANK_GLYPH_GRID;
};

const CSS_CUSTOM_PROPERTY_NAME = /^--[\w-]+$/;
const CSS_VAR_PREFIX = 'var(';
const FALLBACK_COLOR = '#ffffff';

const parseCssVariable = (color) => {
  const trimmed = color.trim();
  if (!(trimmed.startsWith(CSS_VAR_PREFIX) && trimmed.endsWith(')'))) {
    return null;
  }
  const inner = trimmed.slice(CSS_VAR_PREFIX.length, -1).trim();
  const commaIndex = inner.indexOf(',');
  const name = (commaIndex === -1 ? inner : inner.slice(0, commaIndex)).trim();
  if (!CSS_CUSTOM_PROPERTY_NAME.test(name)) return null;
  if (commaIndex === -1) return { name };
  const fallback = inner.slice(commaIndex + 1).trim();
  return fallback.length > 0 ? { fallback, name } : { name };
};

const resolveColor = (element, color) => {
  const parsed = parseCssVariable(color);
  if (!parsed) return color;
  const computed = getComputedStyle(element)
    .getPropertyValue(parsed.name)
    .trim();
  if (computed) return computed;
  return parsed.fallback
    ? resolveColor(element, parsed.fallback)
    : FALLBACK_COLOR;
};

const PALETTE_SEPARATOR = '\u001f';
const FLASH_COLOR = '#ffffff';
const BLOOM_BLUR_PX = 5;
const MATRIX_ALPHA = 0.07;

const isSameFrame = (a, b) =>
  a.visible === b.visible &&
  a.revealedColumns === b.revealedColumns &&
  a.offsetColumns === b.offsetColumns &&
  a.flashStart === b.flashStart &&
  a.flashEnd === b.flashEnd;

const paintLitPixels = (ctx, options) => {
  const { frame, period, pixelSize, stride, width } = options;
  const repeats = period > 0 ? [0, period] : [0];

  for (const [rowIndex, row] of options.grid.entries()) {
    const y = rowIndex * stride;
    for (const [columnIndex, value] of row.entries()) {
      if (!value || columnIndex >= frame.revealedColumns) continue;
      const isFlashing =
        columnIndex >= frame.flashStart && columnIndex < frame.flashEnd;
      const color = isFlashing
        ? FLASH_COLOR
        : (options.palette[value] ?? options.palette.at(-1));
      if (!color || color === 'transparent') continue;
      ctx.fillStyle = color;
      for (const repeat of repeats) {
        const x = (columnIndex + repeat - frame.offsetColumns) * stride;
        if (x + pixelSize < 0 || x > width) continue;
        ctx.fillRect(x, y, pixelSize, pixelSize);
      }
    }
  }
};

const paintBloom = (ctx, canvas, options) => {
  if (options.bloomAlpha <= 0) return;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = options.bloomAlpha;
  ctx.filter = `blur(${BLOOM_BLUR_PX}px)`;
  ctx.drawImage(canvas, 0, 0, options.width, options.height);
  ctx.restore();
};

const paintDotMatrix = (ctx, options) => {
  const { columnsInView, frame, pixelSize, stride } = options;
  const phase = frame.offsetColumns - Math.floor(frame.offsetColumns);
  ctx.save();
  ctx.globalCompositeOperation = 'destination-over';
  ctx.globalAlpha = MATRIX_ALPHA;
  ctx.fillStyle = options.matrixColor;
  for (let rowIndex = 0; rowIndex < options.grid.length; rowIndex++) {
    const y = rowIndex * stride;
    for (let column = 0; column <= columnsInView; column++) {
      ctx.fillRect((column - phase) * stride, y, pixelSize, pixelSize);
    }
  }
  ctx.restore();
};

const paintFrame = (ctx, canvas, options) => {
  ctx.clearRect(0, 0, options.width, options.height);
  if (options.frame.visible) {
    paintLitPixels(ctx, options);
    paintBloom(ctx, canvas, options);
  }
  paintDotMatrix(ctx, options);
};

const DEFAULT_PIXEL_SIZE = 8;
const DEFAULT_GAP = 1;
const DEFAULT_PALETTE = ['transparent', 'var(--component-accent)'];
const DEFAULT_SPEED = 1;
const MAX_DEVICE_PIXEL_RATIO = 2;
const TYPE_DURATION_MS = 1400;
const WIPE_DURATION_MS = 900;
const BLINK_INTERVAL_MS = 450;
const BLINK_SETTLE_CYCLES = 3;
const TYPE_FLASH_MS = 110;
const MARQUEE_COLUMNS_PER_SECOND = 16;
const MARQUEE_TAIL_COLUMNS = 8;
const DEFAULT_GLOW_INTENSITY = 0.65;
const MS_PER_SECOND = 1000;
const LINEAR_EASE = [0, 0, 1, 1];
const SCANLINE_PERIOD_PX = 3;
const SCANLINE_DRIFT_PX = SCANLINE_PERIOD_PX * 2;
const SCANLINE_DRIFT_SECONDS = 5;
const ROLL_BAND_SECONDS = 9;
const FLICKER_SECONDS = 2.4;

const SCANLINE_BACKGROUND = `repeating-linear-gradient(to bottom, rgba(0,0,0,0.44) 0px, rgba(0,0,0,0.44) 1px, rgba(0,0,0,0) 1px, rgba(0,0,0,0) ${SCANLINE_PERIOD_PX}px)`;
const ROLL_BAND_BACKGROUND =
  'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.05) 50%, rgba(255,255,255,0) 100%)';
const ABERRATION_BACKGROUND =
  'linear-gradient(90deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 13%, rgba(0,122,255,0) 87%, rgba(0,122,255,0.14) 100%)';
const VIGNETTE_BACKGROUND =
  'radial-gradient(125% 125% at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.32) 74%, rgba(0,0,0,0.82) 100%)';

const cx = (...args) => args.filter(Boolean).join(' ');

const ArcadeCrtOverlay = ({ crt, scanlines, shouldReduceMotion }) => (
  <>
    {scanlines ? (
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { transform: ['translateY(0px)', `translateY(-${SCANLINE_DRIFT_PX}px)`] }
        }
        className="absolute inset-x-0 top-0 h-[200%]"
        style={{ backgroundImage: SCANLINE_BACKGROUND }}
        transition={{
          duration: SCANLINE_DRIFT_SECONDS,
          ease: LINEAR_EASE,
          repeat: Number.POSITIVE_INFINITY,
        }}
      />
    ) : null}
    {crt ? (
      <>
        {shouldReduceMotion ? null : (
          <motion.div
            animate={{ transform: ['translateY(-140%)', 'translateY(240%)'] }}
            className="absolute inset-x-0 top-0 h-1/3"
            style={{ backgroundImage: ROLL_BAND_BACKGROUND }}
            transition={{
              duration: ROLL_BAND_SECONDS,
              ease: LINEAR_EASE,
              repeat: Number.POSITIVE_INFINITY,
            }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: ABERRATION_BACKGROUND,
            mixBlendMode: 'screen',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: VIGNETTE_BACKGROUND,
            boxShadow: 'inset 0 0 24px rgba(0,0,0,0.65)',
          }}
        />
        {shouldReduceMotion ? null : (
          <motion.div
            animate={{ opacity: [0.055, 0.015, 0.045, 0.01, 0.06] }}
            className="absolute inset-0 bg-white"
            transition={{
              duration: FLICKER_SECONDS,
              ease: LINEAR_EASE,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: 'mirror',
            }}
          />
        )}
      </>
    ) : null}
  </>
);

/**
 * SmoothArcadePixel — 5x7 dot-matrix pixel display with marquee, type, wipe, and CRT modes.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothArcadePixel({
  sprite,
  text = 'MOON CAT',
  palette = DEFAULT_PALETTE,
  columns,
  pixelSize = DEFAULT_PIXEL_SIZE,
  gap = DEFAULT_GAP,
  scanlines = false,
  crt = false,
  glow = false,
  animate = 'none',
  speed = DEFAULT_SPEED,
  loop = false,
  className,
}) {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const grid = useMemo(() => resolveGrid(sprite, text), [sprite, text]);
  const paletteKey = palette.join(PALETTE_SEPARATOR);
  const stablePalette = useMemo(
    () => paletteKey.split(PALETTE_SEPARATOR),
    [paletteKey],
  );

  const totalRows = grid.length;
  const totalColumns = grid[0]?.length ?? 0;
  const columnsInView = Math.max(1, columns ?? totalColumns);
  const stride = pixelSize + gap;
  const cssWidth = columnsInView * stride - gap;
  const cssHeight = totalRows * stride - gap;

  const { numUnits, unitWidth } = useMemo(() => {
    if (!sprite && typeof text === 'string') {
      return {
        numUnits: Math.max(1, Array.from(text).length),
        unitWidth: CHARACTER_UNIT_WIDTH,
      };
    }
    return { numUnits: Math.max(1, totalColumns), unitWidth: 1 };
  }, [sprite, text, totalColumns]);

  const accessibleLabel =
    typeof text === 'string' && text.trim().length > 0 ? text : 'pixel art';

  const glowIntensity =
    typeof glow === 'number' ? glow : (glow && DEFAULT_GLOW_INTENSITY) || 0;

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!(container && canvas && ctx)) return;

    const safeSpeed = speed > 0 ? speed : DEFAULT_SPEED;
    const isStatic = shouldReduceMotion || animate === 'none';
    const resolvedPalette = stablePalette.map((color) =>
      color === 'transparent' ? color : resolveColor(container, color),
    );
    const matrixColor =
      resolvedPalette.find((color) => color !== 'transparent') ?? FALLBACK_COLOR;
    const period =
      animate === 'marquee' ? totalColumns + MARQUEE_TAIL_COLUMNS : 0;

    const staticFrame = {
      done: true,
      flashEnd: -1,
      flashStart: -1,
      offsetColumns: 0,
      revealedColumns: totalColumns,
      visible: true,
    };

    let rafId = null;
    let isFinished = isStatic;
    let isOffscreen = false;
    let isHidden = document.hidden;
    let isPaused = false;
    let elapsedMs = 0;
    let lastTimestamp = null;
    let lastFrame = staticFrame;
    let currentCssWidth = cssWidth;
    let currentCssHeight = cssHeight;
    let landedUnits = 0;
    let flashStartedAtMs = Number.NEGATIVE_INFINITY;

    const setBackingStoreSize = () => {
      const rect = container.getBoundingClientRect();
      currentCssWidth = rect.width;
      currentCssHeight = rect.height;
      const devicePixelRatio = Math.min(
        window.devicePixelRatio || 1,
        MAX_DEVICE_PIXEL_RATIO,
      );
      const width = Math.max(1, Math.round(rect.width * devicePixelRatio));
      const height = Math.max(1, Math.round(rect.height * devicePixelRatio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    };

    const render = (frame) => {
      lastFrame = frame;
      paintFrame(ctx, canvas, {
        bloomAlpha: glowIntensity,
        columnsInView,
        frame,
        grid,
        height: currentCssHeight,
        matrixColor,
        palette: resolvedPalette,
        period,
        pixelSize,
        stride,
        width: currentCssWidth,
      });
    };

    const computeTypeFrame = () => {
      const progress = Math.min(elapsedMs / (TYPE_DURATION_MS / safeSpeed), 1);
      const units = Math.floor(progress * numUnits);
      if (units !== landedUnits) {
        landedUnits = units;
        flashStartedAtMs = elapsedMs;
      }
      const isFlashing = elapsedMs - flashStartedAtMs < TYPE_FLASH_MS;
      return {
        done: progress >= 1,
        flashEnd: isFlashing ? units * unitWidth : -1,
        flashStart: isFlashing ? (units - 1) * unitWidth : -1,
        offsetColumns: 0,
        revealedColumns: Math.min(totalColumns, units * unitWidth),
        visible: true,
      };
    };

    const computeWipeFrame = () => {
      const progress = Math.min(elapsedMs / (WIPE_DURATION_MS / safeSpeed), 1);
      return {
        ...staticFrame,
        done: progress >= 1,
        revealedColumns: Math.floor(progress * totalColumns),
      };
    };

    const computeBlinkFrame = () => {
      const phase = Math.floor(elapsedMs / (BLINK_INTERVAL_MS / safeSpeed));
      const settled = !loop && phase >= BLINK_SETTLE_CYCLES * 2;
      return {
        ...staticFrame,
        done: settled,
        visible: settled || phase % 2 === 0,
      };
    };

    const computeMarqueeFrame = () => {
      const columnsPerMs =
        (MARQUEE_COLUMNS_PER_SECOND * safeSpeed) / MS_PER_SECOND;
      return {
        ...staticFrame,
        done: false,
        offsetColumns: (elapsedMs * columnsPerMs) % Math.max(1, period),
      };
    };

    const computeFrame = () => {
      if (animate === 'type') return computeTypeFrame();
      if (animate === 'wipe') return computeWipeFrame();
      if (animate === 'blink') return computeBlinkFrame();
      if (animate === 'marquee') return computeMarqueeFrame();
      return staticFrame;
    };

    const step = (timestamp) => {
      rafId = null;
      if (isPaused || isFinished) return;
      if (lastTimestamp !== null) {
        elapsedMs += timestamp - lastTimestamp;
      }
      lastTimestamp = timestamp;
      const frame = computeFrame();
      if (!isSameFrame(frame, lastFrame)) {
        render(frame);
      }
      if (frame.done) {
        if (loop) {
          elapsedMs = 0;
          landedUnits = 0;
          flashStartedAtMs = Number.NEGATIVE_INFINITY;
        } else {
          render(staticFrame);
          isFinished = true;
          return;
        }
      }
      rafId = requestAnimationFrame(step);
    };

    const schedule = () => {
      if (isPaused || isFinished || rafId !== null) return;
      rafId = requestAnimationFrame(step);
    };

    const updatePauseState = () => {
      const shouldPause = isOffscreen || isHidden;
      if (shouldPause === isPaused) return;
      isPaused = shouldPause;
      if (isPaused) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        lastTimestamp = null;
      } else {
        schedule();
      }
    };

    setBackingStoreSize();
    if (isFinished) {
      render(staticFrame);
    } else {
      render({ ...staticFrame, revealedColumns: 0 });
      schedule();
    }

    const resizeObserver = new ResizeObserver(() => {
      setBackingStoreSize();
      render(lastFrame);
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (!entry) return;
      isOffscreen = !entry.isIntersecting;
      updatePauseState();
    });
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isHidden = document.hidden;
      updatePauseState();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [
    grid,
    stablePalette,
    pixelSize,
    stride,
    columnsInView,
    glowIntensity,
    animate,
    speed,
    loop,
    shouldReduceMotion,
    totalColumns,
    numUnits,
    unitWidth,
    cssWidth,
    cssHeight,
  ]);

  return (
    <div
      className={cx('relative inline-block overflow-hidden', className)}
      ref={containerRef}
      style={{ height: cssHeight, width: cssWidth }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <canvas className="block h-full w-full" ref={canvasRef} />
        <ArcadeCrtOverlay
          crt={crt}
          scanlines={scanlines}
          shouldReduceMotion={shouldReduceMotion}
        />
      </div>
      <span className="sr-only">{accessibleLabel}</span>
    </div>
  );
}
