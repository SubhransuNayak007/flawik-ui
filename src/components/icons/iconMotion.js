/**
 * Micro-animations for Solar Linear icons in Flawik.
 * Driven by the Web Animations API on the icon's own SVG shapes (zero redrawing).
 * Honors `prefers-reduced-motion: reduce` with a subtle opacity dip (or instant toggle).
 * Also includes `bakeMotion()` to export standalone CSS-keyframe SVGs with no JS required.
 */

import { sanitizeSvg } from './sanitizeSvg';

export const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';
const CHECK_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const CHECK_BOB = 'cubic-bezier(0.34, 1.35, 0.64, 1)';

const FRAME_MS = 1000 / 60;
const REST_MS = 1000;
const TOLERANCE = 0.002;
const NUMBER_RE = /-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;
const KEYFRAME_META = new Set(['offset', 'computedOffset', 'easing', 'composite']);

export const partsOf = (svg) =>
  Array.from(svg.querySelectorAll('path, circle, rect, line, ellipse'));

const rootOf = (svg) => svg.querySelector(':scope > g') ?? svg;

function move(el, keyframes, options, origin = '12px 12px') {
  if (!el) return null;
  el.style.transformBox = 'view-box';
  el.style.transformOrigin = origin;
  if (keyframes.length <= 2) return el.animate(keyframes, options);
  const { easing = 'linear', ...rest } = options;
  return el.animate(
    keyframes.map((k) => ({ easing, ...k })),
    rest
  );
}

const blink = (svg) =>
  [rootOf(svg).animate([{ opacity: 1 }, { opacity: 0.45 }, { opacity: 1 }], { duration: 220, easing: 'ease' })].filter(Boolean);

function drawOn(el, options) {
  if (!el) return null;
  el.setAttribute('pathLength', '1');
  return el.animate(
    [
      { strokeDasharray: '1 1', strokeDashoffset: 1 },
      { strokeDasharray: '1 1', strokeDashoffset: 0 },
    ],
    options
  );
}

export const MOTIONS = [
  {
    name: 'bell-linear',
    label: 'Ring',
    trigger: 'hover',
    play(svg, { reduced }) {
      if (reduced) return blink(svg);
      const [body, clapper] = partsOf(svg);
      return [
        move(body, [0, 14, -11, 7, -4, 2, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 620, easing: EASE_IN_OUT }, '12px 2px'),
        move(clapper, [0, -2.2, 2, -1.2, 0.6, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 620, delay: 50, easing: EASE_IN_OUT }),
      ].filter(Boolean);
    },
  },
  {
    name: 'heart-linear',
    label: 'Beat',
    trigger: 'hover',
    play(svg, { reduced }) {
      if (reduced) return blink(svg);
      const [heart] = partsOf(svg);
      return [
        move(
          heart,
          [
            { transform: 'scale(1)' },
            { transform: 'scale(1.16)', offset: 0.18 },
            { transform: 'scale(0.96)', offset: 0.38 },
            { transform: 'scale(1.08)', offset: 0.56 },
            { transform: 'scale(1)' },
          ],
          { duration: 560, easing: EASE_OUT },
          '12px 13px'
        ),
      ].filter(Boolean);
    },
  },
  {
    name: 'magnifier-linear',
    label: 'Search',
    trigger: 'hover',
    play(svg, { reduced }) {
      if (reduced) return blink(svg);
      const path = [
        [0, 0],
        [-1.6, -1.2],
        [1.4, -1.6],
        [1.2, 1.2],
        [0, 0],
      ];
      return [move(rootOf(svg), path.map(([x, y]) => ({ transform: `translate(${x}px, ${y}px)` })), { duration: 640, easing: EASE_IN_OUT })].filter(Boolean);
    },
  },
  {
    name: 'download-minimalistic-linear',
    label: 'Download',
    trigger: 'hover',
    play(svg, { reduced }) {
      if (reduced) return blink(svg);
      const [tray, arrow] = partsOf(svg);
      return [
        move(
          arrow,
          [
            { transform: 'translateY(0)', opacity: 1 },
            { transform: 'translateY(5px)', opacity: 0, offset: 0.34 },
            { transform: 'translateY(-7px)', opacity: 0, offset: 0.35 },
            { transform: 'translateY(0)', opacity: 1 },
          ],
          { duration: 600, easing: EASE_OUT }
        ),
        move(
          tray,
          [
            { transform: 'translateY(0)' },
            { transform: 'translateY(0)', offset: 0.2 },
            { transform: 'translateY(1.2px)', offset: 0.34 },
            { transform: 'translateY(0)', offset: 0.6 },
            { transform: 'translateY(0)' },
          ],
          { duration: 600, easing: EASE_OUT }
        ),
      ].filter(Boolean);
    },
  },
  {
    name: 'check-circle-linear',
    label: 'Draw check',
    trigger: 'hover',
    play(svg, { reduced }) {
      if (reduced) return blink(svg);
      const [ring, check] = partsOf(svg);
      return [
        move(ring, [{ transform: 'scale(1)' }, { transform: 'scale(0.92)', offset: 0.3 }, { transform: 'scale(1)' }], { duration: 420, easing: EASE_OUT }),
        move(check, [{ transform: 'rotate(24deg)', opacity: 0 }, { transform: 'rotate(0deg)', opacity: 1 }], { duration: 550, easing: CHECK_EASE, fill: 'backwards' }),
        check?.animate([{ translate: '0 3px' }, { translate: '0 0' }], { duration: 450, easing: CHECK_BOB, fill: 'backwards' }),
        check?.animate([{ filter: 'blur(1.5px)' }, { filter: 'blur(0)' }], { duration: 500, easing: CHECK_EASE, fill: 'backwards' }),
        drawOn(check, { duration: 550, delay: 80, easing: CHECK_EASE, fill: 'backwards' }),
      ].filter(Boolean);
    },
  },
  {
    name: 'settings-linear',
    label: 'Turn',
    trigger: 'hover',
    play(svg, { reduced }) {
      if (reduced) return blink(svg);
      const [hub, gear] = partsOf(svg);
      return [
        move(gear, [{ transform: 'rotate(0deg)' }, { transform: 'rotate(120deg)' }], { duration: 640, easing: EASE_IN_OUT }),
        move(hub, [{ transform: 'scale(1)' }, { transform: 'scale(0.8)', offset: 0.5 }, { transform: 'scale(1)' }], { duration: 640, easing: EASE_IN_OUT }),
      ].filter(Boolean);
    },
  },
  {
    name: 'trash-bin-minimalistic-linear',
    label: 'Open lid',
    trigger: 'hover',
    play(svg, { reduced }) {
      if (reduced) return blink(svg);
      const [handle, lid] = partsOf(svg);
      const frames = [
        { transform: 'translateY(0) rotate(0deg)' },
        { transform: 'translateY(-2.5px) rotate(-14deg)', offset: 0.4 },
        { transform: 'translateY(0) rotate(2deg)', offset: 0.78 },
        { transform: 'translateY(0) rotate(0deg)' },
      ];
      const options = { duration: 580, easing: EASE_OUT };
      return [move(handle, frames, options, '3.5px 6px'), move(lid, frames, options, '3.5px 6px')].filter(Boolean);
    },
  },
  {
    name: 'hamburger-menu-linear',
    label: 'Menu ↔ close',
    trigger: 'toggle',
    play(svg, { reduced, on }) {
      const [top, middle, bottom] = partsOf(svg);
      const options = { duration: reduced ? 0 : 260, easing: EASE_IN_OUT, fill: 'forwards' };
      return [
        move(top, [{ transform: on ? 'translateY(5px) rotate(45deg) scaleX(0.88)' : 'none' }], options, '12px 7px'),
        move(middle, [{ transform: on ? 'scaleX(0.2)' : 'none', opacity: on ? 0 : 1 }], options),
        move(bottom, [{ transform: on ? 'translateY(-5px) rotate(-45deg) scaleX(0.88)' : 'none' }], options, '12px 17px'),
      ].filter(Boolean);
    },
  },
  {
    name: 'refresh-linear',
    label: 'Spin',
    trigger: 'hover',
    play(svg, { reduced }) {
      if (reduced) return blink(svg);
      return [move(rootOf(svg), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(180deg)' }], { duration: 560, easing: EASE_IN_OUT })].filter(Boolean);
    },
  },
  {
    name: 'eye-linear',
    label: 'Blink',
    trigger: 'hover',
    play(svg, { reduced }) {
      if (reduced) return blink(svg);
      const [lid, pupil] = partsOf(svg);
      const frames = [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0.12)', offset: 0.4 }, { transform: 'scaleY(1)' }];
      return [
        move(lid, frames, { duration: 300, easing: EASE_IN_OUT }),
        move(pupil, frames, { duration: 300, easing: EASE_IN_OUT }),
        pupil?.animate(
          [
            { transform: 'translateX(0)' },
            { transform: 'translateX(2.2px)', offset: 0.45 },
            { transform: 'translateX(2.2px)', offset: 0.65 },
            { transform: 'translateX(0)' },
          ],
          { duration: 560, delay: 300, easing: EASE_IN_OUT, composite: 'add' }
        ),
      ].filter(Boolean);
    },
  },
];

export const MOTION_MAP = new Map(MOTIONS.map((m) => [m.name, m]));
export const MOTION_NAMES = MOTIONS.map((m) => m.name);
export const getMotion = (name) => MOTION_MAP.get(name);

const prefersReducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function playMotion(svg, name, { on = false, reduced = prefersReducedMotion() } = {}) {
  if (!svg) return [];
  const motion = getMotion(name);
  if (!motion) return [];
  return motion.play(svg, { on, reduced });
}

const kebab = (prop) => prop.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const round = (value) => value.replace(NUMBER_RE, (n) => String(+Number(n).toFixed(3) || 0));

function parseValue(value) {
  return {
    shape: value.replace(NUMBER_RE, '#'),
    nums: (value.match(NUMBER_RE) ?? []).map(Number),
  };
}

function onLine(a, m, b, track) {
  const k = (m.time - a.time) / (b.time - a.time);
  return a.values[track].every((value, j) => {
    const pa = parseValue(value);
    const pm = parseValue(m.values[track][j]);
    const pb = parseValue(b.values[track][j]);
    if (pa.shape !== pm.shape || pm.shape !== pb.shape) {
      return value === m.values[track][j] && value === b.values[track][j];
    }
    return pm.nums.every((n, x) => Math.abs(pa.nums[x] + (pb.nums[x] - pa.nums[x]) * k - n) <= TOLERANCE);
  });
}

function simplify(frames, track) {
  const kept = [frames[0]];
  let anchor = 0;
  for (let i = 1; i < frames.length - 1; i++) {
    const next = i + 1;
    const fits = frames.slice(anchor + 1, next).every((f) => onLine(frames[anchor], f, frames[next], track));
    if (!fits) {
      kept.push(frames[i]);
      anchor = i;
    }
  }
  kept.push(frames[frames.length - 1]);
  return kept;
}

function pretty(markup) {
  let depth = 0;
  return (markup.match(/<[^>]+>/g) ?? [])
    .map((tag) => {
      if (tag.startsWith('</')) depth--;
      const line = `${'  '.repeat(Math.max(0, depth))}${tag}`;
      if (!tag.startsWith('</') && !tag.endsWith('/>')) depth++;
      return line;
    })
    .join('\n');
}

export function bakeMotion(name, svgMarkup) {
  if (typeof document === 'undefined') return undefined;
  const motion = getMotion(name);
  if (!motion) return undefined;

  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.style.cssText = 'position:fixed;left:-10000px;top:0;visibility:hidden;pointer-events:none';
  host.innerHTML = sanitizeSvg(svgMarkup);
  document.body.append(host);

  try {
    const svg = host.querySelector('svg');
    if (!svg) return undefined;
    const phases = motion.trigger === 'toggle' ? [true, false] : [false];
    const run = (on) => {
      const animations = motion.play(svg, { reduced: false, on });
      animations.forEach((a) => a.pause());
      return animations;
    };

    const tracks = [];
    const discovered = phases.flatMap(run);
    for (const a of discovered) {
      const effect = a.effect;
      if (!effect?.target) continue;
      const props = effect
        .getKeyframes()
        .flatMap((k) => Object.keys(k).filter((p) => !KEYFRAME_META.has(p)).map(kebab));
      let track = tracks.find((t) => t.el === effect.target);
      if (!track) {
        track = { el: effect.target, props: [] };
        tracks.push(track);
      }
      for (const p of props) if (!track.props.includes(p)) track.props.push(p);
    }
    discovered.forEach((a) => a.cancel());
    if (!tracks.length) return { name, svg: svgMarkup, markup: pretty(svgMarkup), css: '' };

    const frames = [];
    const sample = (time) =>
      frames.push({
        time,
        values: tracks.map(({ el, props }) => {
          const style = getComputedStyle(el);
          return props.map((p) => round(style.getPropertyValue(p)));
        }),
      });

    let start = 0;
    for (const on of phases) {
      const animations = run(on);
      const end = Math.max(0, ...animations.map((a) => Number(a.effect?.getComputedTiming().endTime ?? 0)));
      for (let t = 0; ; t = Math.min(end, t + FRAME_MS)) {
        animations.forEach((a) => {
          a.currentTime = t;
        });
        sample(start + t);
        if (t >= end) break;
      }
      start += end + REST_MS;
    }
    frames.push({ time: start, values: frames[frames.length - 1].values });

    const total = Math.round(start);
    const rules = [];
    const names = [];
    tracks.forEach(({ el, props }, i) => {
      const cls = `${motion.name}-${i}`;
      names.push(`.${cls}`);
      el.classList.add(cls);
      const steps = simplify(frames, i)
        .map((f) => `${+((f.time / start) * 100).toFixed(3)}%{${props.map((p, j) => `${p}:${f.values[i][j]}`).join(';')}}`)
        .join('');
      rules.push(`@keyframes ${cls}{${steps}}`, `.${cls}{animation:${cls} ${total}ms linear infinite}`);
    });
    rules.push(`@media (prefers-reduced-motion:reduce){${names.join(',')}{animation:none}}`);

    const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
    style.textContent = rules.join('');
    svg.prepend(style);
    const outSvg = new XMLSerializer().serializeToString(svg);
    return {
      name,
      svg: outSvg,
      markup: pretty(outSvg.replace(/<style>[\s\S]*?<\/style>/, '')),
      css: rules.join('\n'),
    };
  } finally {
    host.remove();
  }
}
