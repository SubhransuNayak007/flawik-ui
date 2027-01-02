import { useEffect, useRef } from 'react';

const GRID_SIZE = 6;
const PULSE_SPEED = 0.002;
const PULSE_AMPLITUDE = 22;
const BREATHE_SPEED = 0.001;
const BREATHE_AMPLITUDE = 10;
const WAVE_SPEED = 0.0015;
const WAVE_AMPLITUDE = 15;
const WAVE_LENGTH = 3;
const SPARKLE_SPEED = 0.004;
const SPARKLE_THRESHOLD = 0.92;
const SPARKLE_BOOST = 25;
const SCALE_PULSE_SPEED = 0.0008;
const SCALE_PULSE_AMOUNT = 0.03;

const hashSeed = (str) => {
  let hash = 0;
  for (const char of str) {
    hash = ((hash << 5) - hash + char.charCodeAt(0)) | 0;
  }
  return Math.abs(hash);
};

const createRng = (seed) => {
  let state = seed;
  return () => {
    state = (state + 0x6d_2b_79_f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };
};

const generateGrid = (hash) => {
  const rng = createRng(hash + 1);
  const grid = [];

  for (let y = 0; y < GRID_SIZE; y++) {
    grid[y] = [];
    for (let x = 0; x < GRID_SIZE; x++) {
      grid[y][x] = {
        brightness: 0.3 + rng() * 0.7,
        isAccent: rng() > 0.78,
        baseLight: 28 + rng() * 52,
        phase: rng() * Math.PI * 2,
        sparklePhase: rng() * Math.PI * 2,
      };
    }
  }

  return grid;
};

/**
 * SmoothAgentAvatar — deterministic 6x6 animated pixel avatar on canvas.
 * Uses monochrome greyscale steps + single blue accent (#007AFF / #4DA3FF).
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAgentAvatar({
  seed = 'moon-cat',
  size = 64,
  animated = true,
  className = '',
  ...props
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const hash = hashSeed(seed);
    const grid = generateGrid(hash);
    const cellSize = size / GRID_SIZE;
    const half = size / 2;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let shouldAnimate = animated && !motionQuery.matches;

    const draw = (time) => {
      ctx.clearRect(0, 0, size, size);

      const scale = shouldAnimate
        ? 1 + Math.sin(time * SCALE_PULSE_SPEED) * SCALE_PULSE_AMOUNT
        : 1;

      ctx.save();
      ctx.translate(half, half);
      ctx.scale(scale, scale);
      ctx.translate(-half, -half);

      ctx.beginPath();
      ctx.arc(half, half, half, 0, Math.PI * 2);
      ctx.clip();

      // Neutral-950 background from grey ramp
      ctx.fillStyle = '#0A0A0A';
      ctx.fillRect(0, 0, size, size);

      const breatheOffset = shouldAnimate
        ? Math.sin(time * BREATHE_SPEED) * BREATHE_AMPLITUDE
        : 0;

      for (let y = 0; y < GRID_SIZE; y++) {
        for (let x = 0; x < GRID_SIZE; x++) {
          const cell = grid[y][x];
          const pulse = shouldAnimate
            ? Math.sin(time * PULSE_SPEED + cell.phase) * PULSE_AMPLITUDE
            : 0;
          const waveDist = (x + y) / WAVE_LENGTH;
          const wave = shouldAnimate
            ? Math.sin(time * WAVE_SPEED + waveDist) * WAVE_AMPLITUDE
            : 0;
          const sparkleVal = shouldAnimate
            ? Math.sin(time * SPARKLE_SPEED + cell.sparklePhase)
            : 0;
          const sparkle =
            sparkleVal > SPARKLE_THRESHOLD
              ? ((sparkleVal - SPARKLE_THRESHOLD) / (1 - SPARKLE_THRESHOLD)) *
                SPARKLE_BOOST
              : 0;

          const lum = Math.min(
            92,
            Math.max(
              18,
              (cell.baseLight + pulse + breatheOffset + wave + sparkle) *
                cell.brightness,
            ),
          );

          if (cell.isAccent) {
            // Single blue accent (#007AFF / #4DA3FF ramp, R=0..77, G=122..163, B=255)
            const t = Math.min(1, Math.max(0, (lum - 46) / 26));
            const r = Math.round(t * 77);
            const g = Math.round(122 + t * 41);
            ctx.fillStyle = `rgb(${r}, ${g}, 255)`;
          } else {
            const v = Math.round((lum / 100) * 255);
            ctx.fillStyle = `rgb(${v}, ${v}, ${v})`;
          }

          ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
        }
      }

      ctx.restore();

      // Subtle monochrome outer ring
      ctx.save();
      ctx.beginPath();
      ctx.arc(half, half, half - 1, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();

      if (shouldAnimate) {
        rafRef.current = requestAnimationFrame(draw);
      }
    };

    const handleMotionChange = () => {
      cancelAnimationFrame(rafRef.current);
      shouldAnimate = animated && !motionQuery.matches;
      if (shouldAnimate) {
        rafRef.current = requestAnimationFrame(draw);
      } else {
        draw(0);
      }
    };

    motionQuery.addEventListener('change', handleMotionChange);

    if (shouldAnimate) {
      rafRef.current = requestAnimationFrame(draw);
    } else {
      draw(0);
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [seed, size, animated]);

  return (
    <canvas
      aria-label={`Avatar for ${seed}`}
      className={`inline-block rounded-full ${className}`}
      height={size}
      ref={canvasRef}
      role="img"
      style={{ width: size, height: size }}
      width={size}
      {...props}
    />
  );
}
