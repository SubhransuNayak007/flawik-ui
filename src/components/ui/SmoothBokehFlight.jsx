import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';

const cx = (...args) => args.filter(Boolean).join(' ');

function run(el) {
  const frames = Array.from(el.querySelectorAll('[data-flight]'));
  let frame = 0;
  let last = 0;
  let time = 0;
  let stopped = true;
  let visible = false;
  let speed = 1;
  let interactive = true;
  let focus = 1;
  let x = 0;
  let y = 0;
  let px = 0;
  let py = 0;

  function draw() {
    const w = el.clientWidth;
    const h = el.clientHeight;
    const r = Math.min(w, h);
    for (const [i, image] of frames.entries()) {
      const z = (i * 0.618_034 + time * 0.056) % 1;
      const a = i * 1.793 + time * 0.047 + z * 0.44;
      const d = 0.29 + 0.41 * z * z;
      const dx = (Math.cos(a) * d + x * z * 0.27) * w;
      const dy = (Math.sin(a) * d + y * z * 0.27) * h;
      const size = ((0.055 + 0.235 * z * z) * r) / 100;
      const fade = Math.max(0, Math.min(1, z * 5, (1 - z) * 9));
      image.style.opacity = String(fade);
      image.style.filter = `blur(${Math.min(4, Math.abs(z - 0.63 * focus) ** 2 * 10)}px)`;
      image.style.transform = `translate3d(${dx}px,${dy}px,0) scale(${size})`;
    }
  }

  function tick(now) {
    time += Math.min(0.04, (now - last) / 1000) * speed;
    last = now;
    x += (px - x) * 0.065;
    y += (py - y) * 0.065;
    draw();
    frame = requestAnimationFrame(tick);
  }

  function resume() {
    cancelAnimationFrame(frame);
    last = performance.now();
    draw();
    if (visible && !stopped) {
      frame = requestAnimationFrame(tick);
    }
  }

  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    resume();
  });
  view.observe(el);

  const resize = new ResizeObserver(draw);
  resize.observe(el);

  function move(e) {
    if (
      !interactive ||
      stopped ||
      !window.matchMedia('(hover:hover) and (pointer:fine)').matches
    ) {
      return;
    }
    const b = el.getBoundingClientRect();
    px = (e.clientX - b.left) / b.width - 0.5;
    py = (e.clientY - b.top) / b.height - 0.5;
  }

  function leave() {
    px = 0;
    py = 0;
  }

  el.addEventListener('pointermove', move);
  el.addEventListener('pointerleave', leave);

  return {
    dispose() {
      cancelAnimationFrame(frame);
      view.disconnect();
      resize.disconnect();
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    },
    sync(pause, rate, enabled, plane) {
      stopped = pause;
      speed = Math.max(0, rate);
      interactive = enabled;
      focus = plane;
      if (!enabled) leave();
      resume();
    },
  };
}

/**
 * SmoothBokehFlight — depth-of-field image orbit reacting to pointer tilt.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothBokehFlight({
  images = [],
  paused = false,
  speed = 1,
  focus = 1,
  interactive = true,
  className,
  children,
  ...props
}) {
  const reduced = useReducedMotion();
  const root = useRef(null);
  const engine = useRef(undefined);

  useEffect(() => {
    if (!(root.current && images.length)) return;
    const instance = run(root.current);
    engine.current = instance;
    return () => {
      instance.dispose();
      engine.current = undefined;
    };
  }, [images.length]);

  useEffect(() => {
    engine.current?.sync(
      paused || Boolean(reduced),
      speed,
      interactive,
      focus,
    );
  }, [focus, interactive, paused, reduced, speed]);

  return (
    <div
      {...props}
      className={cx(
        'relative isolate overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--neutral-950)]',
        className,
      )}
      ref={root}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {images.map((src, index) => (
          <img
            alt=""
            className="absolute top-1/2 left-1/2 size-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-2xl object-cover will-change-transform"
            data-flight=""
            decoding="async"
            key={`${src}-${index}`}
            loading="lazy"
            src={src}
          />
        ))}
      </div>
      {children}
    </div>
  );
}
