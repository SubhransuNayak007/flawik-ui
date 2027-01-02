import React from "react";
"use client";
import {
  useChartMotion,
  useInView,
  useOptionalChart
} from "../chart";
import { cn } from "../../smooth-lib/utils";
import { useReducedMotion } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from "react";
import { createPortal } from "react-dom";
import {
  cssColorToRgb,
  observeThemeChange,
  resolveChartColors
} from "./chart-effect-colors";
import {
  packEffectParams,
  ShaderRevealRenderer
} from "./chart-shader-gl";
import {
  SHADER_REVEAL_EFFECT_PARAMS,
  SHADER_REVEAL_EFFECTS
} from "./chart-shader-gl";
const SHADER_REVEAL_DEFAULTS = {
  band: 28,
  bleed: 24,
  blend: "plus-lighter",
  distort: 1,
  effect: "aurora",
  halftone: 0,
  hover: true,
  hoverRadius: 90,
  intensity: 1,
  linger: 700,
  mode: "auto",
  palette: "chart",
  trail: 160,
  wash: 0.5,
  wobble: 36
};
const DEFAULT_PALETTE = [
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4"
];
const ALL_ROLES = [
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
  "chart-6",
  "foreground",
  "comparison",
  "positive",
  "negative"
];
const WHITE = [1, 1, 1];
const GRID_SELECTOR = '[data-slot="chart-grid"] line, [data-shader-grid] line, [data-shader-grid] path';
const BACKGROUND_SELECTOR = '[data-slot="chart-background"] rect, [data-slot="chart-background"] path';
const CROSSHAIR_SELECTOR = '[data-slot="chart-crosshair"], [data-shader-crosshair]';
const KEEP_SELECTOR = "[data-shader-keep], [data-slot='chart-tooltip-panel'], [data-slot='chart-date-pill']";
const HOVER_EASE = 0.18;
const AUTO_PLAY_LIMIT_MS = 5e3;
const POINTS_SEPARATOR = /[\s,]+/;
const MIN_SWEEP_MS = 900;
const SHAPE_SELECTOR = "path, rect, circle, ellipse, line, polygon, polyline";
const HIDDEN_SELECTOR = "defs, clipPath, mask, pattern, marker, symbol";
function markPath(element) {
  if (element instanceof SVGPathElement) {
    return new Path2D(element.getAttribute("d") ?? "");
  }
  const path = new Path2D();
  if (element instanceof SVGRectElement) {
    path.rect(
      element.x.baseVal.value,
      element.y.baseVal.value,
      element.width.baseVal.value,
      element.height.baseVal.value
    );
    return path;
  }
  if (element instanceof SVGCircleElement) {
    path.arc(
      element.cx.baseVal.value,
      element.cy.baseVal.value,
      element.r.baseVal.value,
      0,
      Math.PI * 2
    );
    return path;
  }
  if (element instanceof SVGEllipseElement) {
    path.ellipse(
      element.cx.baseVal.value,
      element.cy.baseVal.value,
      element.rx.baseVal.value,
      element.ry.baseVal.value,
      0,
      0,
      Math.PI * 2
    );
    return path;
  }
  if (element instanceof SVGLineElement) {
    path.moveTo(element.x1.baseVal.value, element.y1.baseVal.value);
    path.lineTo(element.x2.baseVal.value, element.y2.baseVal.value);
    return path;
  }
  if (element instanceof SVGPolygonElement || element instanceof SVGPolylineElement) {
    const pts = element.getAttribute("points")?.trim().split(POINTS_SEPARATOR).map(Number) ?? [];
    for (let i = 0; i + 1 < pts.length; i += 2) {
      if (i === 0) {
        path.moveTo(pts[i], pts[i + 1]);
      } else {
        path.lineTo(pts[i], pts[i + 1]);
      }
    }
    if (element instanceof SVGPolygonElement) {
      path.closePath();
    }
    return path;
  }
  return null;
}
function markShapes(svg, selector) {
  const out = /* @__PURE__ */ new Set();
  for (const element of svg.querySelectorAll(selector)) {
    if (element instanceof SVGGElement || element instanceof SVGAElement) {
      for (const child of element.querySelectorAll(SHAPE_SELECTOR)) {
        out.add(child);
      }
    } else {
      out.add(element);
    }
  }
  return [...out];
}
function rasterizeMarks(canvas, sources, selector, bleed, dpr, colorFor) {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const source of sources) {
    drawSourceMarks(ctx, source, selector, bleed, dpr, colorFor);
  }
}
function drawSourceMarks(ctx, { svg, dx, dy }, selector, bleed, dpr, colorFor) {
  for (const element of markShapes(svg, selector)) {
    if (element.closest(KEEP_SELECTOR) || element.closest(HIDDEN_SELECTOR)) {
      continue;
    }
    const graphic = element;
    const m = typeof graphic.getCTM === "function" ? graphic.getCTM() : null;
    const path = m ? markPath(element) : null;
    if (!(m && path)) {
      continue;
    }
    ctx.setTransform(
      dpr * m.a,
      dpr * m.b,
      dpr * m.c,
      dpr * m.d,
      dpr * (m.e + bleed + dx),
      dpr * (m.f + bleed + dy)
    );
    const style = getComputedStyle(element);
    const paint = colorFor(element);
    if (style.fill && style.fill !== "none" && !(element instanceof SVGLineElement)) {
      ctx.fillStyle = cssColorToRgb(style.fill) ? style.fill : paint;
      ctx.fill(path);
    }
    const width = Number.parseFloat(style.strokeWidth || "0");
    if (style.stroke && style.stroke !== "none" && width > 0) {
      ctx.strokeStyle = cssColorToRgb(style.stroke) ? style.stroke : paint;
      ctx.lineWidth = Math.max(2, width);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke(path);
    }
  }
}
const URL_REF = /url\(\s*["']?#([^"')\s]+)["']?\s*\)/g;
const COPY_SUFFIX = "-shader-copy";
function relabelCopyIds(copy) {
  const ids = /* @__PURE__ */ new Set();
  copy.removeAttribute("id");
  for (const el of copy.querySelectorAll("[id]")) {
    ids.add(el.id);
    el.id = `${el.id}${COPY_SUFFIX}`;
  }
  if (ids.size === 0) {
    return;
  }
  for (const el of [copy, ...copy.querySelectorAll("*")]) {
    for (const attr of el.attributes) {
      const { localName, value } = attr;
      if (value.includes("url(")) {
        attr.value = value.replace(
          URL_REF,
          (whole, id) => ids.has(id) ? `url(#${id}${COPY_SUFFIX})` : whole
        );
      } else if (localName === "href" && value.startsWith("#") && ids.has(value.slice(1))) {
        attr.value = `${value}${COPY_SUFFIX}`;
      }
    }
  }
}
function createCaptureSource(parent, onPaint, onFail) {
  const input = document.createElement("canvas");
  const ctx = input.getContext("2d");
  if (!(ctx && typeof ctx.drawElementImage === "function" && typeof input.requestPaint === "function")) {
    return null;
  }
  input.setAttribute("content", "drawable");
  input.setAttribute("aria-hidden", "true");
  input.dataset.slot = "chart-shader-capture-source";
  input.inert = true;
  input.style.cssText = "position:absolute;pointer-events:none;opacity:0;contain:strict;";
  parent.append(input);
  let stopped = false;
  const paint = () => {
    const copy = input.firstElementChild;
    if (stopped || !copy || !ctx.drawElementImage) {
      return;
    }
    try {
      ctx.clearRect(0, 0, input.width, input.height);
      ctx.drawElementImage(copy, 0, 0, input.width, input.height);
      onPaint(input);
    } catch {
      onFail();
    }
  };
  input.addEventListener("paint", paint);
  return {
    capture(sources, box) {
      if (stopped) {
        return;
      }
      const w = Math.max(1, Math.round(box.width * box.dpr));
      const h = Math.max(1, Math.round(box.height * box.dpr));
      if (input.width !== w || input.height !== h) {
        input.width = w;
        input.height = h;
      }
      Object.assign(input.style, {
        height: `${box.height}px`,
        left: `${box.left}px`,
        top: `${box.top}px`,
        width: `${box.width}px`
      });
      const frame = document.createElement("div");
      frame.setAttribute("drawable", "");
      frame.style.cssText = `position:relative;width:${box.width}px;height:${box.height}px;`;
      for (const { svg, dx, dy } of sources) {
        const rect = svg.getBoundingClientRect();
        const copy = svg.cloneNode(true);
        relabelCopyIds(copy);
        Object.assign(copy.style, {
          height: `${rect.height}px`,
          left: `${box.bleed + dx}px`,
          margin: "0",
          opacity: "1",
          position: "absolute",
          top: `${box.bleed + dy}px`,
          width: `${rect.width}px`
        });
        frame.append(copy);
      }
      input.replaceChildren(frame);
      input.requestPaint?.();
    },
    dispose() {
      stopped = true;
      input.removeEventListener("paint", paint);
      input.remove();
    }
  };
}
function hideSources(svgs) {
  const previous = svgs.map((svg) => svg.style.getPropertyValue("opacity"));
  for (const svg of svgs) {
    svg.style.setProperty("opacity", "0");
  }
  return () => {
    svgs.forEach((svg, i) => {
      if (previous[i]) {
        svg.style.setProperty("opacity", previous[i]);
      } else {
        svg.style.removeProperty("opacity");
      }
    });
  };
}
function revealFrame(state, now, front, bleed, linger) {
  let frontPx = -1;
  let lit = 0;
  let auto = false;
  if (typeof front === "number") {
    if (state.landedAt) {
      state.started = now;
    }
    frontPx = bleed + front;
    state.landedAt = 0;
    state.sawFront = true;
    auto = true;
  } else if (front === null && !state.landedAt) {
    state.landedAt = state.sawFront ? now : Number.NEGATIVE_INFINITY;
  }
  if (state.landedAt && linger > 0) {
    const fade = 1 - (now - state.landedAt) / linger;
    if (fade > 0) {
      lit = Math.max(lit, fade * 0.6);
      auto = true;
    }
  }
  if (!state.started) {
    state.started = now;
  }
  if (auto && now - state.started >= AUTO_PLAY_LIMIT_MS) {
    return { auto: false, frontPx: -1, lit: 0 };
  }
  return { auto, frontPx, lit };
}
function sweepFront(sweep, now, left, width, band) {
  if (!sweep) {
    return;
  }
  const t = (now - sweep.start) / Math.max(1, sweep.duration);
  if (t >= 1) {
    return null;
  }
  const eased = 1 - (1 - Math.max(0, t)) ** 3;
  return left - band + (width + band * 2) * eased;
}
function ShaderRevealEngine(props) {
  const {
    target,
    svg,
    host,
    width,
    height,
    selector,
    liveMask,
    seriesColorFor,
    frontRef,
    sweepRef,
    offset,
    sources,
    wake,
    still,
    plotLeft,
    plotWidth,
    onUnavailable,
    effect = SHADER_REVEAL_DEFAULTS.effect,
    fx,
    palette = SHADER_REVEAL_DEFAULTS.palette,
    intensity = SHADER_REVEAL_DEFAULTS.intensity,
    band = SHADER_REVEAL_DEFAULTS.band,
    trail = SHADER_REVEAL_DEFAULTS.trail,
    wobble = SHADER_REVEAL_DEFAULTS.wobble,
    wash = SHADER_REVEAL_DEFAULTS.wash,
    linger = SHADER_REVEAL_DEFAULTS.linger,
    blend = SHADER_REVEAL_DEFAULTS.blend,
    bleed = SHADER_REVEAL_DEFAULTS.bleed,
    halftone = SHADER_REVEAL_DEFAULTS.halftone,
    hover = SHADER_REVEAL_DEFAULTS.hover,
    hoverRadius = SHADER_REVEAL_DEFAULTS.hoverRadius,
    capture,
    distort,
    className
  } = props;
  const canvasRef = useRef(null);
  const captureRef = useRef(null);
  const readyRef = useRef(false);
  const dirtyRef = useRef(true);
  const restoreRef = useRef(null);
  const rendererRef = useRef(null);
  const maskRef = useRef(null);
  const colorsRef = useRef({ palette: [], roles: /* @__PURE__ */ new Map() });
  const frameRef = useRef(0);
  const stateRef = useRef({
    hover: 0,
    hoverTarget: 0,
    landedAt: 0,
    lastInput: 0,
    pointer: [0, 0],
    sawFront: false,
    started: 0
  });
  const inView = useInView(canvasRef);
  const inViewRef = useRef(inView);
  useLayoutEffect(() => {
    inViewRef.current = inView;
  }, [inView]);
  const cssWidth = width + bleed * 2;
  const cssHeight = height + bleed * 2;
  const dpr = typeof window === "undefined" ? 1 : Math.min(2, window.devicePixelRatio || 1);
  const fxValues = packEffectParams(effect, fx);
  const fxKey = fxValues.join(",");
  const series = palette === "series";
  const roles = Array.isArray(palette) ? palette : DEFAULT_PALETTE;
  const rolesKey = roles.join(",");
  const readColors = useCallback(() => {
    const unique = Array.from(/* @__PURE__ */ new Set([...roles, ...ALL_ROLES]));
    const rgb = resolveChartColors(host, unique);
    const map = /* @__PURE__ */ new Map();
    unique.forEach((role, i) => {
      const [r, g, b] = rgb[i];
      map.set(
        role,
        `color(srgb ${r.toFixed(4)} ${g.toFixed(4)} ${b.toFixed(4)})`
      );
    });
    colorsRef.current = {
      palette: roles.map((role) => rgb[unique.indexOf(role)]),
      roles: map
    };
  }, [host, rolesKey]);
  const readSources = useCallback(
    () => sources ? sources() : [{ dx: 0, dy: 0, svg }],
    [sources, svg]
  );
  const showCaptured = useCallback(
    (show) => {
      const canvas = canvasRef.current;
      if (show && !restoreRef.current) {
        restoreRef.current = hideSources(readSources().map((s) => s.svg));
      } else if (!show && restoreRef.current) {
        restoreRef.current();
        restoreRef.current = null;
      }
      if (canvas) {
        canvas.style.mixBlendMode = show ? "normal" : blend;
        if (show) {
          canvas.dataset.capture = "drawable";
        } else {
          delete canvas.dataset.capture;
        }
      }
    },
    [readSources, blend]
  );
  const rebuildMask = useCallback(() => {
    const renderer = rendererRef.current;
    if (!renderer) {
      return;
    }
    if (!maskRef.current) {
      maskRef.current = document.createElement("canvas");
    }
    const mask = maskRef.current;
    mask.width = Math.max(1, Math.round(cssWidth * dpr));
    mask.height = Math.max(1, Math.round(cssHeight * dpr));
    const roleMap = colorsRef.current.roles;
    rasterizeMarks(
      mask,
      readSources(),
      selector,
      bleed,
      dpr,
      (el) => roleMap.get(seriesColorFor(el)) ?? "transparent"
    );
    renderer.setMask(mask);
  }, [readSources, selector, bleed, dpr, cssWidth, cssHeight, seriesColorFor]);
  const draw = useCallback(
    (now) => {
      const renderer = rendererRef.current;
      if (!renderer) {
        return false;
      }
      const state = stateRef.current;
      let frame = { auto: false, frontPx: -1, lit: 0 };
      if (still === void 0) {
        const front = frontRef.current === void 0 ? sweepFront(sweepRef.current, now, plotLeft, plotWidth, band) : frontRef.current;
        frame = revealFrame(state, now, front, bleed, linger);
        if (state.hoverTarget > 0 && now - state.lastInput >= AUTO_PLAY_LIMIT_MS) {
          state.hoverTarget = 0;
        }
        state.hover += (state.hoverTarget - state.hover) * HOVER_EASE;
        if (state.hover < 5e-3) {
          state.hover = 0;
        }
      } else {
        frame.frontPx = bleed + plotLeft + Math.min(1, Math.max(0, still)) * plotWidth;
      }
      if (liveMask && (frame.auto || state.hover > 0)) {
        rebuildMask();
      }
      const active = still === void 0 && (frame.auto || state.hover > 0);
      const source = captureRef.current;
      if (source && active && dirtyRef.current) {
        dirtyRef.current = false;
        source.capture(readSources(), {
          bleed,
          dpr,
          height: cssHeight,
          left: offset.left - bleed,
          top: offset.top - bleed,
          width: cssWidth
        });
      }
      if (!active) {
        readyRef.current = false;
        dirtyRef.current = true;
      }
      const showCapture = !!source && active && readyRef.current;
      showCaptured(showCapture);
      const pal = colorsRef.current.palette;
      renderer.render(cssWidth, cssHeight, {
        band,
        blend,
        capture: showCapture,
        distort,
        effect,
        front: frame.frontPx,
        fx: fxValues,
        halftone,
        hover: state.hover,
        hoverRadius,
        intensity,
        lit: frame.lit,
        palette: pal.length === 4 ? pal : [WHITE, WHITE, WHITE, WHITE],
        pointer: state.pointer,
        series,
        time: now / 1e3,
        trail,
        wash,
        wobble
      });
      return still === void 0 && (frame.auto || state.hover > 0 || state.hoverTarget > 0);
    },
    [
      frontRef,
      sweepRef,
      still,
      bleed,
      plotLeft,
      plotWidth,
      linger,
      liveMask,
      rebuildMask,
      readSources,
      showCaptured,
      offset.left,
      offset.top,
      dpr,
      blend,
      distort,
      cssWidth,
      cssHeight,
      band,
      trail,
      wobble,
      wash,
      intensity,
      hoverRadius,
      halftone,
      effect,
      series,
      fxKey
    ]
  );
  const kick = useCallback(() => {
    if (frameRef.current || !rendererRef.current || !inViewRef.current) {
      return;
    }
    const tick = (now) => {
      frameRef.current = 0;
      if (!inViewRef.current) {
        readyRef.current = false;
        dirtyRef.current = true;
        showCaptured(false);
        return;
      }
      if (draw(now)) {
        frameRef.current = requestAnimationFrame(tick);
      }
    };
    frameRef.current = requestAnimationFrame(tick);
  }, [draw, showCaptured]);
  const kickRef = useRef(kick);
  useLayoutEffect(() => {
    kickRef.current = kick;
  }, [kick]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const renderer = ShaderRevealRenderer.create(canvas);
    if (!renderer) {
      onUnavailable();
      return;
    }
    rendererRef.current = renderer;
    return () => {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
      renderer.dispose(false);
      renderer.releaseWhenDetached(canvas);
      rendererRef.current = null;
    };
  }, []);
  useEffect(() => {
    if (!(capture && rendererRef.current)) {
      return;
    }
    let source = null;
    const release = () => {
      source?.dispose();
      source = null;
      captureRef.current = null;
      readyRef.current = false;
      restoreRef.current?.();
      restoreRef.current = null;
    };
    source = createCaptureSource(
      target,
      (canvas) => {
        rendererRef.current?.setChart(canvas);
        readyRef.current = true;
        kickRef.current();
      },
      release
    );
    captureRef.current = source;
    dirtyRef.current = true;
    return release;
  }, [capture, target]);
  useEffect(() => {
    if (!capture || typeof MutationObserver === "undefined") {
      return;
    }
    const svgs = readSources().map((s) => s.svg);
    const observer = new MutationObserver((records) => {
      const changed = records.some(
        (r) => !(r.type === "attributes" && r.attributeName === "style" && svgs.includes(r.target))
      );
      if (changed) {
        dirtyRef.current = true;
      }
    });
    for (const root of svgs) {
      observer.observe(root, {
        attributes: true,
        characterData: true,
        childList: true,
        subtree: true
      });
    }
    return () => observer.disconnect();
  }, [capture, readSources]);
  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (canvas && !restoreRef.current) {
      canvas.style.mixBlendMode = blend;
    }
  }, [blend]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!(canvas && rendererRef.current)) {
      return;
    }
    canvas.width = Math.max(1, Math.round(cssWidth * dpr));
    canvas.height = Math.max(1, Math.round(cssHeight * dpr));
    readColors();
    rebuildMask();
    if (still === void 0) {
      kick();
    } else {
      draw(performance.now());
    }
  }, [
    cssWidth,
    cssHeight,
    dpr,
    readColors,
    rebuildMask,
    draw,
    kick,
    still,
    wake
  ]);
  useEffect(
    () => observeThemeChange(() => {
      dirtyRef.current = true;
      readColors();
      rebuildMask();
      if (still !== void 0) {
        draw(performance.now());
      }
    }),
    [readColors, rebuildMask, draw, still]
  );
  useEffect(() => {
    if (inView) {
      kick();
    }
  }, [inView, kick]);
  useEffect(() => {
    if (!hover || still !== void 0) {
      return;
    }
    const onMove = (event) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) {
        return;
      }
      const state = stateRef.current;
      state.pointer = [event.clientX - rect.left, event.clientY - rect.top];
      state.lastInput = performance.now();
      if (state.hoverTarget === 0) {
        rebuildMask();
      }
      state.hoverTarget = 1;
      kick();
    };
    const onLeave = () => {
      stateRef.current.hoverTarget = 0;
      kick();
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [host, hover, still, kick, rebuildMask]);
  return createPortal(
    // biome-ignore lint/a11y/noAriaHiddenOnFocusable: a canvas is not focusable; this one is decorative.
    <canvas
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
      data-effect={effect}
      data-mode={capture ? "capture" : "overlay"}
      data-slot="chart-shader-reveal"
      ref={canvasRef}
      style={{
        height: cssHeight,
        left: offset.left - bleed,
        top: offset.top - bleed,
        width: cssWidth
      }}
    />,
    target
  );
}
function selectorFor(base, affect) {
  const parts = [base];
  if (affect?.grid) {
    parts.push(GRID_SELECTOR);
  }
  if (affect?.background) {
    parts.push(BACKGROUND_SELECTOR);
  }
  if (affect?.crosshair) {
    parts.push(CROSSHAIR_SELECTOR);
  }
  return parts.join(", ");
}
function frontOf(chart) {
  if (!chart) {
    return;
  }
  if (chart.revealProgress < 1) {
    return chart.margin.left - 2 + (chart.innerWidth + 4) * chart.revealProgress;
  }
  return null;
}
function wakeOf(progress) {
  if (Math.round(progress * 100) === 0) {
    return 0;
  }
  return progress < 1 ? 1 : 2;
}
function stillShareOf(still) {
  if (still === true) {
    return 0.9;
  }
  return typeof still === "number" ? still : void 0;
}
const ANDROID = /Android/i;
function resolveCapture(mode, still) {
  if (mode === "overlay" || still !== void 0 || !supportsHtmlInCanvas()) {
    return false;
  }
  return mode === "capture" || !ANDROID.test(navigator.userAgent);
}
const NO_OFFSET = { left: 0, top: 0 };
const NO_SWEEP = { current: null };
function CartesianShaderReveal({
  fill = true,
  shape = "series",
  still,
  affect,
  mode,
  distort = SHADER_REVEAL_DEFAULTS.distort,
  ...props
}) {
  const chart = useOptionalChart();
  const shouldReduceMotion = useReducedMotion() === true;
  const [unavailable, setUnavailable] = useState(false);
  const frontRef = useRef(void 0);
  const anchorRef = useRef(null);
  const [nodes, setNodes] = useState(null);
  const stillShare = stillShareOf(still);
  const reduced = shouldReduceMotion || chart?.motion.reduced === true;
  const enabled = !!chart && !unavailable && (stillShare !== void 0 || !reduced);
  useLayoutEffect(() => {
    const svg = anchorRef.current?.ownerSVGElement ?? null;
    const host = anchorRef.current?.closest(
      '[data-slot="chart"]'
    ) ?? null;
    setNodes(
      (prev) => svg && host && (prev?.svg !== svg || prev?.host !== host) ? { host, svg } : prev
    );
  }, []);
  const front = frontOf(chart);
  useLayoutEffect(() => {
    frontRef.current = front;
  }, [front]);
  const seriesRoles = useMemo(
    () => new Map(chart?.series.map((s) => [s.key, s.color]) ?? []),
    [chart?.series]
  );
  const seriesColorFor = useCallback(
    (element) => {
      const key = element.closest("[data-series]")?.getAttribute("data-series");
      return key && seriesRoles.get(key) || "chart-1";
    },
    [seriesRoles]
  );
  const onUnavailable = useCallback(() => setUnavailable(true), []);
  if (!chart) {
    return null;
  }
  const marks = fill ? "[data-series] [data-mark]" : '[data-series] [data-mark="line"], [data-series] [data-mark="line-tail"]';
  return <g data-slot="chart-shader-reveal-anchor" ref={anchorRef}>
      {enabled && nodes && chart.overlay ? <ShaderRevealEngine
    {...props}
    capture={resolveCapture(mode, stillShare)}
    distort={distort}
    frontRef={frontRef}
    height={chart.height}
    host={nodes.host}
    liveMask={shape === "dom"}
    offset={NO_OFFSET}
    onUnavailable={onUnavailable}
    plotLeft={chart.margin.left}
    plotWidth={chart.innerWidth}
    selector={selectorFor(marks, affect)}
    seriesColorFor={seriesColorFor}
    still={stillShare}
    svg={nodes.svg}
    sweepRef={NO_SWEEP}
    target={chart.overlay}
    wake={wakeOf(chart.revealProgress)}
    width={chart.width}
  /> : null}
    </g>;
}
function ChartShaderReveal(props) {
  const chart = useOptionalChart();
  if (!chart) {
    const { fill: _fill, shape: _shape, ...shared } = props;
    return <ShaderReveal {...shared} />;
  }
  return <CartesianShaderReveal {...props} />;
}
const SHADER_REVEAL_MARKS = ["[data-mark]", "[data-chart-mark]"].map(
  (base) => `${base}:not([data-mark*="label"]):not([data-mark*="tick"]):not([data-mark*="axis"]):not([data-mark*="grid"]):not([data-mark*="level"]):not([data-mark*="track"]):not([data-mark^="ghost"]):not([data-mark*="legend"]):not([data-mark*="separator"]):not([data-mark*="weekend"]):not([data-mark*="deadline"]):not([data-mark*="scrubber"]):not([data-mark^="ocean"]):not([data-mark="notch"]):not([data-mark="center-disc"])`
).concat('[data-mark="notch"][data-lit="true"]').join(", ");
function commonAncestor(nodes) {
  let node = nodes[0]?.parentElement ?? null;
  while (node && !nodes.every((n) => node?.contains(n))) {
    node = node.parentElement;
  }
  return node;
}
function unionRect(elements) {
  let left = Number.POSITIVE_INFINITY;
  let top = Number.POSITIVE_INFINITY;
  let right = Number.NEGATIVE_INFINITY;
  let bottom = Number.NEGATIVE_INFINITY;
  const rects = elements.map((el) => el.getBoundingClientRect());
  for (const r of rects) {
    left = Math.min(left, r.left);
    top = Math.min(top, r.top);
    right = Math.max(right, r.right);
    bottom = Math.max(bottom, r.bottom);
  }
  return { bottom, left, rects, right, top };
}
function containingBlock(from) {
  let node = from;
  while (node && node !== document.body) {
    const style = getComputedStyle(node);
    if (style.position !== "static" || style.transform !== "none" || style.filter !== "none" || style.contain.includes("paint")) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}
function locateNodes(anchor, selector) {
  const host = anchor.closest('[data-slot="chart"]') ?? anchor.closest('[data-slot="shader-stage"]');
  const own = anchor instanceof SVGElement ? anchor.ownerSVGElement : null;
  const scope = host ?? own?.parentElement ?? null;
  if (!scope) {
    return null;
  }
  const svgs = [...scope.querySelectorAll("svg")].filter(
    (candidate) => !candidate.parentElement?.closest("svg") && markShapes(candidate, selector).length > 0
  );
  if (svgs.length === 0 && own) {
    svgs.push(own);
  }
  const svg = svgs[0] ?? null;
  const target = svgs.length > 1 ? commonAncestor(svgs) : svg?.parentElement ?? null;
  if (!(svg && target)) {
    return null;
  }
  const union = unionRect(svgs);
  const svgRect = {
    height: union.bottom - union.top,
    left: union.left,
    top: union.top,
    width: union.right - union.left
  };
  const block = containingBlock(target);
  const blockRect = block?.getBoundingClientRect();
  const left = blockRect ? svgRect.left - blockRect.left - (block?.clientLeft ?? 0) + (block?.scrollLeft ?? 0) : svgRect.left + window.scrollX;
  const top = blockRect ? svgRect.top - blockRect.top - (block?.clientTop ?? 0) + (block?.scrollTop ?? 0) : svgRect.top + window.scrollY;
  return {
    height: svgRect.height,
    host: host ?? target,
    offset: { left, top },
    svg,
    svgs,
    target,
    width: svgRect.width
  };
}
function sameNodes(a, b) {
  return a === b || !!a && !!b && a.svg === b.svg && a.svgs.length === b.svgs.length && a.svgs.every((svg, i) => svg === b.svgs[i]) && a.host === b.host && a.target === b.target && Math.abs(a.width - b.width) < 0.5 && Math.abs(a.height - b.height) < 0.5 && Math.abs(a.offset.left - b.offset.left) < 0.5 && Math.abs(a.offset.top - b.offset.top) < 0.5;
}
function ShaderReveal({
  marks = SHADER_REVEAL_MARKS,
  trackChanges = false,
  seriesColor = "chart-1",
  affect,
  still,
  mode,
  distort = SHADER_REVEAL_DEFAULTS.distort,
  ...props
}) {
  const motion = useChartMotion();
  const stage = useContext(ShaderStageContext);
  const [anchor, setAnchor] = useState(null);
  const [unavailable, setUnavailable] = useState(false);
  const [nodes, setNodes] = useState(null);
  const [wake, setWake] = useState(1);
  const frontRef = useRef(void 0);
  const sweepRef = useRef(null);
  const selector = selectorFor(marks, affect);
  const stillShare = stillShareOf(still);
  const sweepMs = Math.max(MIN_SWEEP_MS, motion.reveal.duration * 2e3);
  useLayoutEffect(() => {
    if (!anchor) {
      return;
    }
    const update = () => setNodes((prev) => {
      const next = locateNodes(anchor, selector);
      return sameNodes(prev, next) ? prev : next;
    });
    update();
    if (typeof ResizeObserver === "undefined") {
      return;
    }
    const observer = new ResizeObserver(update);
    const host = anchor.closest('[data-slot="chart"]');
    if (host) {
      observer.observe(host);
    }
    for (const svg of locateNodes(anchor, selector)?.svgs ?? []) {
      observer.observe(svg);
    }
    return () => observer.disconnect();
  }, [anchor, selector]);
  useEffect(() => {
    sweepRef.current = { duration: sweepMs, start: performance.now() };
  }, [sweepMs]);
  useEffect(() => {
    const svg = nodes?.svg;
    if (!(trackChanges && svg) || typeof MutationObserver === "undefined") {
      return;
    }
    const observer = new MutationObserver(() => {
      sweepRef.current = { duration: sweepMs, start: performance.now() };
      setWake((w) => w + 1);
    });
    observer.observe(svg, {
      attributeFilter: ["d", "height", "width", "x", "y", "r", "cx", "cy"],
      attributes: true,
      subtree: true
    });
    return () => observer.disconnect();
  }, [trackChanges, nodes?.svg, sweepMs]);
  const onUnavailable = useCallback(() => setUnavailable(true), []);
  const seriesColorFor = useCallback(() => seriesColor, [seriesColor]);
  const sources = useMemo(() => {
    const svgs = nodes?.svgs ?? [];
    if (svgs.length < 2) {
      return;
    }
    return () => {
      const union = unionRect(svgs);
      return svgs.map((svg, i) => ({
        dx: union.rects[i].left - union.left,
        dy: union.rects[i].top - union.top,
        svg
      }));
    };
  }, [nodes]);
  const enabled = !(unavailable || stage?.disabled) && (stillShare !== void 0 || !motion.reduced) && nodes !== null && nodes.width > 0 && nodes.height > 0;
  return <span
    aria-hidden="true"
    data-slot="shader-reveal-anchor"
    hidden
    ref={setAnchor}
  >
      {enabled && nodes ? <ShaderRevealEngine
    {...props}
    capture={resolveCapture(mode, stillShare)}
    distort={distort}
    frontRef={frontRef}
    height={nodes.height}
    host={nodes.host}
    liveMask
    offset={nodes.offset}
    onUnavailable={onUnavailable}
    plotLeft={0}
    plotWidth={nodes.width}
    selector={selector}
    seriesColorFor={seriesColorFor}
    sources={sources}
    still={stillShare}
    svg={nodes.svg}
    sweepRef={sweepRef}
    target={nodes.target}
    wake={wake}
    width={nodes.width}
  /> : null}
    </span>;
}
const ShaderStageContext = createContext(null);
function ShaderStage({
  disabled = false,
  className,
  children,
  ...props
}) {
  const value = useMemo(() => ({ disabled }), [disabled]);
  return <ShaderStageContext.Provider value={value}>
      <div
    {...props}
    className={cn("relative", className)}
    data-slot="shader-stage"
  >
        {children}
      </div>
    </ShaderStageContext.Provider>;
}
function useShaderStage() {
  return useContext(ShaderStageContext);
}
function supportsHtmlInCanvas() {
  return typeof CanvasRenderingContext2D !== "undefined" && typeof HTMLCanvasElement !== "undefined" && "drawElementImage" in CanvasRenderingContext2D.prototype && "requestPaint" in HTMLCanvasElement.prototype;
}
var stdin_default = ChartShaderReveal;
export {
  ChartShaderReveal,
  SHADER_REVEAL_DEFAULTS,
  SHADER_REVEAL_EFFECTS,
  SHADER_REVEAL_EFFECT_PARAMS,
  SHADER_REVEAL_MARKS,
  ShaderReveal,
  ShaderStage,
  stdin_default as default,
  supportsHtmlInCanvas,
  useShaderStage
};
