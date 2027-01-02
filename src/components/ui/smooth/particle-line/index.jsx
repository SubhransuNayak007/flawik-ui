import React from "react";
"use client";
import {
  chartColorVar,
  linePath,
  resolveCurve,
  useChart,
  useChartId,
  useInView,
  useSeriesPoints,
  withChartRole
} from "../chart";
import { useReducedMotion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";
import { createPortal } from "react-dom";
import {
  observeThemeChange,
  resolveChartColors,
  rgbToCanvas
} from "./chart-effect-colors";
const PARTICLE_LINE_TRANSITIONS = {
  dissolve: {
    burst: 0.6,
    chaos: 0.5,
    density: 5,
    durationScale: 6,
    force: 110,
    gravity: -12,
    heat: 0.5,
    landing: 1.8,
    lineFade: 0.25,
    order: "ltr",
    size: [1, 3],
    stagger: 0.6,
    turbulence: 10,
    twinkle: 0.6,
    wind: 40
  },
  flow: {
    burst: 0.2,
    chaos: 0.2,
    density: 4,
    durationScale: 4.3,
    force: 20,
    gravity: 0,
    heat: 0.4,
    landing: 1.2,
    lineFade: 0.2,
    order: "ltr",
    size: [1.2, 3],
    stagger: 0.4,
    turbulence: 4,
    twinkle: 0.2,
    wind: 0
  },
  shatter: {
    burst: 0.35,
    chaos: 0.35,
    density: 5,
    durationScale: 5,
    force: 70,
    gravity: 0,
    heat: 0.9,
    landing: 1.4,
    lineFade: 0.18,
    order: "center",
    size: [1.2, 3.4],
    stagger: 0.3,
    turbulence: 6,
    twinkle: 0.3,
    wind: 0
  },
  vortex: {
    burst: 0.4,
    chaos: 0.3,
    density: 5,
    durationScale: 6.3,
    force: 90,
    gravity: 0,
    heat: 1,
    landing: 1.6,
    lineFade: 0.2,
    order: "random",
    size: [1.2, 3.4],
    stagger: 0.2,
    turbulence: 8,
    twinkle: 0.4,
    wind: 0
  }
};
const MAX_PARTICLES = 6e3;
const COLOR_BINS = 16;
const REVEAL_TAIL_MS = 700;
const AUTO_PLAY_LIMIT_MS = 5e3;
function cubicBezier([x1, y1, x2, y2]) {
  const bx = (t) => 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3;
  const by = (t) => 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
  return (x) => {
    if (x <= 0) {
      return 0;
    }
    if (x >= 1) {
      return 1;
    }
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 24; i += 1) {
      const mid = (lo + hi) / 2;
      if (bx(mid) < x) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    return by((lo + hi) / 2);
  };
}
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const easeOutCubic = (t) => 1 - (1 - t) ** 3;
function rand(i, k) {
  const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return s - Math.floor(s);
}
function pathLength(path) {
  try {
    return path && typeof path.getTotalLength === "function" ? path.getTotalLength() : 0;
  } catch {
    return 0;
  }
}
function samplePath(path, count) {
  const length = pathLength(path);
  if (!(path && length > 0)) {
    return null;
  }
  const n = Math.max(2, Math.min(MAX_PARTICLES, Math.round(count)));
  const x = new Float32Array(n);
  const y = new Float32Array(n);
  const nx = new Float32Array(n);
  const ny = new Float32Array(n);
  for (let i = 0; i < n; i += 1) {
    const at = i / (n - 1) * length;
    const p = path.getPointAtLength(at);
    const q = path.getPointAtLength(Math.min(length, at + 1));
    const dx = q.x - p.x;
    const dy = q.y - p.y;
    const len = Math.hypot(dx, dy) || 1;
    x[i] = p.x;
    y[i] = p.y;
    nx[i] = -dy / len;
    ny[i] = dx / len;
  }
  return { count: n, nx, ny, x, y };
}
function orderKey(order, t, i) {
  if (order === "ltr") {
    return t;
  }
  if (order === "rtl") {
    return 1 - t;
  }
  if (order === "center") {
    return Math.abs(t - 0.5) * 2;
  }
  if (order === "edges") {
    return 1 - Math.abs(t - 0.5) * 2;
  }
  return rand(i, 9);
}
function stripUndefined(transition) {
  const out = {};
  if (!transition) {
    return out;
  }
  for (const [key, value] of Object.entries(transition)) {
    if (value !== void 0 && key !== "mode" && key !== "duration") {
      out[key] = value;
    }
  }
  return out;
}
function scatterTarget(t, old, i, centre, innerWidth) {
  const r1 = rand(i, 1);
  const r2 = rand(i, 2);
  const r3 = rand(i, 3);
  const r4 = rand(i, 4);
  const ox = old.x[i];
  const oy = old.y[i];
  if (t.mode === "shatter") {
    const sign = r4 > 0.5 ? 1 : -1;
    return [
      ox + old.nx[i] * t.force * (0.5 + r1) * sign + (r2 - 0.5) * 2 * t.force * t.chaos,
      oy + old.ny[i] * t.force * (0.5 + r1) * sign + (r3 - 0.5) * 2 * t.force * t.chaos
    ];
  }
  if (t.mode === "dissolve") {
    return [
      ox + t.force * (0.6 + r1) + (r2 - 0.5) * t.force * t.chaos,
      oy - t.force * 0.6 * (0.5 + r2) + (r3 - 0.5) * t.force * t.chaos
    ];
  }
  if (t.mode === "vortex") {
    const angle = Math.PI * (0.6 + r1 * t.chaos);
    const dx = ox - centre[0];
    const dy = oy - centre[1];
    const scale = 1 + t.force / Math.max(1, innerWidth) * (0.5 + r2);
    return [
      centre[0] + (dx * Math.cos(angle) - dy * Math.sin(angle)) * scale,
      centre[1] + (dx * Math.sin(angle) + dy * Math.cos(angle)) * scale
    ];
  }
  return [
    ox + (r2 - 0.5) * t.force * t.chaos,
    oy + (r3 - 0.5) * t.force * t.chaos
  ];
}
function ParticleLineImpl({
  dataKey,
  yAxisId = "left",
  color,
  colors,
  effect = "assemble",
  strokeWidth = 2.5,
  curve,
  duration,
  delay = 0,
  easing,
  density = 7,
  spread = 150,
  trail = 90,
  highlight,
  transition,
  className
}) {
  const chart = useChart();
  const shouldReduceMotion = useReducedMotion() === true;
  const id = useChartId("particle-line");
  const series = chart.seriesFor(dataKey);
  const role = color ?? series?.color;
  const index = series?.index ?? 0;
  const points = useSeriesPoints(dataKey, { yAxisId });
  const d = linePath(points, resolveCurve(curve), true);
  const roles = colors && colors.length > 0 ? colors : [role ?? "chart-1"];
  const rolesKey = roles.join(",");
  const reduced = shouldReduceMotion || chart.motion.reduced;
  const settled = chart.status === "ready";
  const pathRef = useRef(null);
  const lineGroupRef = useRef(null);
  const clipRectRef = useRef(null);
  const canvasRef = useRef(null);
  const inView = useInView(canvasRef);
  const [phase, setPhase] = useState(
    () => reduced || !settled ? "rest" : "reveal"
  );
  const transitionFromRef = useRef(null);
  const paletteRef = useRef({
    bins: [],
    hot: ""
  });
  const highlightOptions = highlight === false ? null : { dimOpacity: 0.25, fadeLength: 40, span: 3, ...highlight };
  const transitionMode = transition === false ? "shatter" : transition?.mode ?? "shatter";
  const transitionOptions = transition === false ? null : {
    ...PARTICLE_LINE_TRANSITIONS[transitionMode],
    ...stripUndefined(transition),
    duration: transition?.duration ?? PARTICLE_LINE_TRANSITIONS[transitionMode].durationScale * chart.motion.reveal.duration * 1e3,
    mode: transitionMode
  };
  const readPalette = useCallback(() => {
    const rgb = resolveChartColors(chart.overlay, [...roles, "foreground"]);
    const hot = rgb.pop();
    const at = (t) => {
      if (rgb.length === 1) {
        return rgb[0];
      }
      const k = clamp01(t) * (rgb.length - 1);
      const i = Math.min(rgb.length - 2, Math.floor(k));
      const f = k - i;
      return [0, 1, 2].map(
        (c) => rgb[i][c] + (rgb[i + 1][c] - rgb[i][c]) * f
      );
    };
    paletteRef.current = {
      bins: Array.from(
        { length: COLOR_BINS },
        (_, i) => rgbToCanvas(at(i / (COLOR_BINS - 1)))
      ),
      hot: rgbToCanvas(hot)
    };
  }, [chart.overlay, rolesKey]);
  useEffect(() => observeThemeChange(readPalette), [readPalette]);
  const dataRef = useRef(chart.data);
  const widthRef = useRef(chart.innerWidth);
  useLayoutEffect(() => {
    const changed = dataRef.current !== chart.data;
    const sameWidth = Math.abs(widthRef.current - chart.innerWidth) < 0.5;
    dataRef.current = chart.data;
    widthRef.current = chart.innerWidth;
    if (!(changed && sameWidth && transitionOptions && settled) || reduced || phase !== "rest") {
      return;
    }
    const len = pathLength(pathRef.current);
    const from = samplePath(pathRef.current, len * transitionOptions.density);
    if (!from) {
      return;
    }
    transitionFromRef.current = from;
    setPhase("morph");
  }, [chart.data, chart.innerWidth]);
  if (reduced && phase !== "rest") {
    setPhase("rest");
  }
  const revealMs = duration ?? chart.motion.reveal.duration * 1e3;
  const revealEase = easing ?? chart.motion.reveal.ease;
  const replaceMs = chart.motion.replace.duration * 1e3;
  useEffect(() => {
    if (phase === "rest" || !chart.overlay) {
      return;
    }
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;
    const path = pathRef.current;
    const toRest = () => setPhase("rest");
    if (!(canvas && ctx && path && inView)) {
      toRest();
      return;
    }
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(chart.width * dpr);
    canvas.height = Math.round(chart.height * dpr);
    readPalette();
    const { margin, innerWidth, innerHeight } = chart;
    const ease = cubicBezier(revealEase);
    const started = performance.now();
    const len = pathLength(path);
    const lineGroup = lineGroupRef.current;
    const clipRect = clipRectRef.current;
    let frame = 0;
    let to = null;
    const from = phase === "morph" ? transitionFromRef.current : null;
    const reveal = phase === "reveal" ? samplePath(path, len * density) : null;
    if (phase === "reveal" && !reveal || phase === "morph" && !from) {
      toRest();
      return;
    }
    if (phase === "morph" && lineGroup) {
      lineGroup.style.opacity = "0";
    }
    const linePath2D = typeof Path2D === "undefined" ? null : new Path2D(path.getAttribute("d") ?? "");
    const bin = (x) => paletteRef.current.bins[Math.min(
      COLOR_BINS - 1,
      Math.max(0, Math.floor(x / Math.max(1, innerWidth) * COLOR_BINS))
    )];
    const drawRevealParticle = (samples, i, p, after) => {
      const tx = samples.x[i];
      const ty = samples.y[i];
      const a = tx / Math.max(1, innerWidth);
      const r1 = rand(i, 1);
      const r2 = rand(i, 2);
      const r3 = rand(i, 3);
      let x = tx;
      let y = ty;
      let alpha = 0;
      if (effect === "assemble") {
        const u = clamp01((p - (a - 0.18)) / 0.18);
        if (u <= 0) {
          return;
        }
        const landedFor = p >= 1 ? after / REVEAL_TAIL_MS : (p - a) / 0.08;
        alpha = u < 1 ? u : 1 - clamp01(landedFor);
        const e = easeOutCubic(u);
        const swirl = Math.sin(u * Math.PI) * (r3 - 0.5) * 30;
        x = tx + spread * (0.4 + r1) * (1 - e) + samples.nx[i] * swirl;
        y = ty - spread * (0.3 + r2) * (1 - e) + samples.ny[i] * swirl;
      } else {
        if (p < a) {
          return;
        }
        const age = (p - a) * revealMs + after;
        const life = (effect === "comet" ? 520 : 900) * (0.5 + r1);
        if (age > life) {
          return;
        }
        const k = spread / 150;
        alpha = 1 - age / life;
        if (effect === "comet") {
          x = tx - age * 0.06 * k * (0.5 + r2);
          y = ty + (r3 - 0.5) * age * 0.04 * k;
        } else {
          x = tx + (r2 - 0.5) * age * 0.02 * k;
          y = ty - age * 0.035 * k * (0.5 + r3);
          alpha *= 0.55 + 0.45 * Math.sin(age * 0.025 + r3 * 6);
        }
      }
      if (alpha <= 0.01) {
        return;
      }
      const size = 0.8 + r2 * 1.8;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = bin(tx);
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
    };
    const drawRevealFront = (samples, p, front) => {
      if (!linePath2D || p <= 0 || p >= 1 || trail <= 0) {
        return;
      }
      ctx.save();
      ctx.beginPath();
      ctx.rect(front - trail, -margin.top, trail + 2, chart.height);
      ctx.clip();
      const gradient = ctx.createLinearGradient(front - trail, 0, front, 0);
      gradient.addColorStop(0, "transparent");
      gradient.addColorStop(1, paletteRef.current.hot);
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = gradient;
      ctx.lineWidth = strokeWidth + 0.5;
      ctx.lineCap = "round";
      ctx.stroke(linePath2D);
      ctx.restore();
      if (effect !== "comet") {
        return;
      }
      const i = Math.min(
        samples.count - 1,
        Math.round(p * (samples.count - 1))
      );
      const glow = ctx.createRadialGradient(
        samples.x[i],
        samples.y[i],
        0,
        samples.x[i],
        samples.y[i],
        14
      );
      glow.addColorStop(0, paletteRef.current.hot);
      glow.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.8;
      ctx.fillStyle = glow;
      ctx.fillRect(samples.x[i] - 14, samples.y[i] - 14, 28, 28);
    };
    const drawReveal = (elapsed, samples) => {
      const p = ease(clamp01((elapsed - delay) / Math.max(1, revealMs)));
      const front = p * innerWidth;
      clipRect?.setAttribute("width", String(Math.max(0, front + 2)));
      const after = Math.max(0, elapsed - delay - revealMs);
      for (let i = 0; i < samples.count; i += 1) {
        drawRevealParticle(samples, i, p, after);
      }
      drawRevealFront(samples, p, front);
      return elapsed < delay + revealMs + REVEAL_TAIL_MS;
    };
    const drawTransition = (elapsed, old) => {
      const t = transitionOptions;
      const phaseA = Math.max(1, replaceMs);
      if (!to && elapsed >= phaseA) {
        to = samplePath(path, old.count) ?? old;
      }
      const total = phaseA + t.duration;
      const centre = [innerWidth / 2, innerHeight / 2];
      for (let i = 0; i < old.count; i += 1) {
        const r1 = rand(i, 1);
        const r2 = rand(i, 2);
        const r3 = rand(i, 3);
        const r4 = rand(i, 4);
        const ti = i / Math.max(1, old.count - 1);
        const delayShare = t.stagger * 0.5 * orderKey(t.order, ti, i);
        const ox = old.x[i];
        const oy = old.y[i];
        const [mx, my] = scatterTarget(t, old, i, centre, innerWidth);
        let x;
        let y;
        let u;
        if (to) {
          const ub = clamp01(
            ((elapsed - phaseA) / Math.max(1, t.duration) - delayShare) / Math.max(0.1, 1 - t.stagger * 0.5)
          );
          const e = 1 - (1 - ub) ** (1 + 1 / Math.max(0.2, t.landing));
          const arc = Math.sin(ub * Math.PI);
          x = mx + (to.x[i] - mx) * e + Math.sin(ub * Math.PI * 3 + r4 * 6) * t.turbulence * (1 - ub) + arc * t.wind;
          y = my + (to.y[i] - my) * e + Math.cos(ub * Math.PI * 3 + r1 * 6) * t.turbulence * (1 - ub) + arc * t.gravity;
          u = 0.5 + ub * 0.5;
        } else {
          const ua = clamp01(elapsed / phaseA - delayShare);
          const e = 1 - (1 - ua) ** (1 + 2 / (0.3 + t.burst * 2));
          x = ox + (mx - ox) * e;
          y = oy + (my - oy) * e;
          u = ua * 0.5;
        }
        const flight = Math.sin(u * Math.PI);
        const size = t.size[0] + r1 * (t.size[1] - t.size[0]);
        const twinkle = 1 - t.twinkle * 0.5 * (1 + Math.sin(elapsed * 0.02 + r3 * 6)) * flight;
        ctx.globalAlpha = clamp01(0.35 + flight) * twinkle * (u >= 1 ? 0 : 1);
        ctx.fillStyle = r2 < t.heat * flight * 0.5 ? paletteRef.current.hot : bin(x);
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
      if (lineGroup) {
        const fadeStart = total - t.duration * t.lineFade;
        lineGroup.style.opacity = String(
          clamp01((elapsed - fadeStart) / Math.max(1, t.duration * t.lineFade))
        );
      }
      return elapsed < total;
    };
    const tick = (now) => {
      const elapsed = now - started;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, dpr * margin.left, dpr * margin.top);
      const more = reveal ? drawReveal(elapsed, reveal) : drawTransition(elapsed, from);
      if (more && elapsed < AUTO_PLAY_LIMIT_MS) {
        frame = requestAnimationFrame(tick);
      } else {
        toRest();
      }
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      if (lineGroup) {
        lineGroup.style.opacity = "";
      }
      clipRect?.setAttribute("width", String(chart.innerWidth + 4));
    };
  }, [phase, chart.overlay, inView]);
  const paint = roles.length > 1 ? `url(#${id}-gradient)` : chartColorVar(roles[0], index);
  const active = chart.activeIndex;
  const hovering = highlightOptions !== null && active !== null && points.length > 1;
  const activeX = hovering && active !== null ? points[active]?.x ?? 0 : 0;
  const half = hovering && highlightOptions ? Math.max(
    highlightOptions.span * chart.bandWidth,
    highlightOptions.fadeLength
  ) : 0;
  const fadeShare = hovering && highlightOptions ? Math.min(0.49, highlightOptions.fadeLength / Math.max(1, half * 2)) : 0;
  return <g
    className={className}
    data-phase={phase}
    data-series={dataKey}
    data-slot="chart-particle-line"
  >
      <defs>
        <clipPath id={`${id}-landed`}>
          <rect
    height={chart.height}
    ref={clipRectRef}
    width={phase === "reveal" ? 0 : chart.innerWidth + 4}
    x={-2}
    y={-chart.margin.top}
  />
        </clipPath>
        {roles.length > 1 ? <linearGradient
    gradientUnits="userSpaceOnUse"
    id={`${id}-gradient`}
    x1={0}
    x2={chart.innerWidth}
    y1={0}
    y2={0}
  >
            {roles.map((r, i) => <stop
    key={`${r}-${i.toString()}`}
    offset={i / (roles.length - 1)}
    stopColor={chartColorVar(r)}
  />)}
          </linearGradient> : null}
        <filter height="200%" id={`${id}-glow`} width="120%" x="-10%" y="-50%">
          <feGaussianBlur stdDeviation={strokeWidth * 2} />
        </filter>
        {hovering ? <>
            <linearGradient
    gradientUnits="userSpaceOnUse"
    id={`${id}-segment`}
    x1={activeX - half}
    x2={activeX + half}
    y1={0}
    y2={0}
  >
              <stop offset={0} stopColor="white" stopOpacity={0} />
              <stop offset={fadeShare} stopColor="white" stopOpacity={1} />
              <stop offset={1 - fadeShare} stopColor="white" stopOpacity={1} />
              <stop offset={1} stopColor="white" stopOpacity={0} />
            </linearGradient>
            <mask
    height={chart.height}
    id={`${id}-segment-mask`}
    maskUnits="userSpaceOnUse"
    width={chart.innerWidth}
    x={0}
    y={-chart.margin.top}
  >
              <rect
    fill={`url(#${id}-segment)`}
    height={chart.height}
    width={chart.innerWidth}
    x={0}
    y={-chart.margin.top}
  />
            </mask>
          </> : null}
      </defs>
      <g clipPath={`url(#${id}-landed)`} ref={lineGroupRef}>
        {hovering ? null : <path
    d={d}
    fill="none"
    filter={`url(#${id}-glow)`}
    opacity={0.35}
    stroke={paint}
    strokeWidth={strokeWidth * 2}
  />}
        <path
    d={d}
    data-mark="line"
    fill="none"
    opacity={hovering && highlightOptions ? highlightOptions.dimOpacity : 1}
    ref={pathRef}
    stroke={paint}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth}
  />
        {hovering ? <path
    d={d}
    data-slot="chart-particle-line-highlight"
    fill="none"
    mask={`url(#${id}-segment-mask)`}
    stroke={paint}
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={strokeWidth}
  /> : null}
      </g>
      {phase !== "rest" && chart.overlay ? createPortal(
    // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas is not focusable; this one is decorative.
    <canvas
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      data-slot="chart-particle-canvas"
      ref={canvasRef}
      style={{ height: chart.height, width: chart.width }}
    />,
    chart.overlay
  ) : null}
    </g>;
}
const ParticleLine = withChartRole(ParticleLineImpl, {
  series: "line",
  stackable: false
});
var stdin_default = ParticleLine;
export {
  PARTICLE_LINE_TRANSITIONS,
  ParticleLine,
  stdin_default as default
};
