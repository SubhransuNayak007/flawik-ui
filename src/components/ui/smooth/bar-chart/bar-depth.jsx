"use client";
import {
  CHART_CHROME,
  chartColorVar,
  useChart,
  useChartId,
  useInView,
  withChartRole
} from "../chart";
import { motion, useReducedMotion } from "framer-motion";
import * as React from "react";
import {
  useBarRects,
  useHoverTransition,
  useRowOpacity
} from "./bar-context";
import { barPath } from "./bar-geometry";
const AUTO_PLAY_LIMIT_MS = 5e3;
function useAutoPlayLimit(active, restartKey, limitMs = AUTO_PLAY_LIMIT_MS) {
  const [expired, setExpired] = React.useState(false);
  const [run, setRun] = React.useState({ active, restartKey });
  if (!(Object.is(run.active, active) && Object.is(run.restartKey, restartKey))) {
    setRun({ active, restartKey });
    setExpired(false);
  }
  React.useEffect(() => {
    if (!active) {
      return;
    }
    const id = window.setTimeout(() => setExpired(true), limitMs);
    return () => window.clearTimeout(id);
  }, [active, restartKey, limitMs]);
  return expired;
}
const BarDepthContext = React.createContext({
  groundShadow: 0.26,
  minBarHeight: 0
});
function BarDepthProvider({
  segmentsAccessor,
  groundShadow = 0.26,
  minBarHeight = 0,
  children
}) {
  const value = React.useMemo(
    () => ({ groundShadow, minBarHeight, segmentsAccessor }),
    [segmentsAccessor, groundShadow, minBarHeight]
  );
  return <BarDepthContext.Provider value={value}>
      {children}
    </BarDepthContext.Provider>;
}
function depthOffset(thickness) {
  const d = Math.max(2, Math.min(12, thickness * 0.3));
  return { dx: d, dy: d * 0.6 };
}
const sideShade = (role) => `color-mix(in oklab, ${chartColorVar(role)} 72%, ${CHART_CHROME.foreground})`;
const lidShade = (role) => `color-mix(in oklab, ${chartColorVar(role)} 70%, ${CHART_CHROME.surface})`;
function useDepthRects(dataKey) {
  const { minBarHeight } = React.useContext(BarDepthContext);
  return useBarRects(dataKey, { minBarHeight });
}
function BarDepthBackImpl({
  dataKey,
  color,
  colorAccessor
}) {
  const chart = useChart();
  const { segmentsAccessor, groundShadow } = React.useContext(BarDepthContext);
  const rects = useDepthRects(dataKey);
  const opacityOf = useRowOpacity(0.3);
  const reduced = useReducedMotion() === true;
  const hover = useHoverTransition(reduced);
  const id = useChartId("bar-depth");
  if (chart.orientation !== "vertical") {
    return null;
  }
  const role = color ?? chart.seriesFor(dataKey)?.color ?? "chart-1";
  const scale = chart.valueScale(chart.seriesFor(dataKey)?.yAxisId);
  return <g data-slot="chart-bar-depth-back" data-series={dataKey}>
      <defs>
        <radialGradient id={`${id}-shadow`}>
          <stop
    offset="0"
    stopColor={CHART_CHROME.foreground}
    stopOpacity={1}
  />
          <stop
    offset="1"
    stopColor={CHART_CHROME.foreground}
    stopOpacity={0}
  />
        </radialGradient>
      </defs>
      {rects.map((rect) => {
    if (!rect.defined) {
      return null;
    }
    const { dx, dy } = depthOffset(rect.thickness);
    const { x, width: w } = rect;
    const base = rect.basePixel;
    const segments = segmentsAccessor?.(chart.data[rect.index]) ?? null;
    let top = rect.y;
    let faces;
    if (segments?.length) {
      let running = 0;
      faces = segments.map((segment) => {
        const from = scale(running * rect.progress);
        running += segment.value;
        return {
          from,
          role: segment.color,
          to: scale(running * rect.progress)
        };
      });
      top = Math.min(...faces.map((f) => f.to), base);
    } else {
      const own = colorAccessor?.(chart.data[rect.index], rect.index) ?? role;
      faces = [{ from: base, role: own, to: top }];
    }
    const lidRole = faces.at(-1)?.role ?? role;
    return <motion.g
      key={rect.index}
      data-mark="depth"
      initial={false}
      animate={{ opacity: opacityOf(rect.index) }}
      transition={hover}
    >
            {groundShadow > 0 && <ellipse
      cx={x + (w + dx) / 2}
      cy={base}
      rx={(w + dx) / 2 + 2}
      ry={3}
      fill={`url(#${id}-shadow)`}
      opacity={groundShadow}
    />}
            {faces.map((face, k) => {
      const a = Math.max(face.from, face.to);
      const b = Math.min(face.from, face.to);
      return <path
        key={k}
        d={`M${x + w},${a} L${x + w + dx},${a - dy} L${x + w + dx},${b - dy} L${x + w},${b} Z`}
        fill={sideShade(face.role)}
      />;
    })}
            <path
      d={`M${x},${top} L${x + w},${top} L${x + w + dx},${top - dy} L${x + dx},${top - dy} Z`}
      fill={lidShade(lidRole)}
    />
          </motion.g>;
  })}
    </g>;
}
const BarDepthBack = withChartRole(BarDepthBackImpl, {});
function BarDepthFrontImpl({ dataKey }) {
  const chart = useChart();
  const rects = useDepthRects(dataKey);
  const opacityOf = useRowOpacity(0.3);
  const reduced = useReducedMotion() === true;
  const hover = useHoverTransition(reduced);
  const id = useChartId("bar-glass");
  if (chart.orientation !== "vertical") {
    return null;
  }
  return <g
    data-slot="chart-bar-depth-front"
    data-series={dataKey}
    pointerEvents="none"
  >
      <defs>
        <linearGradient id={`${id}-sheen`} x1="0" x2="1" y1="0" y2="0">
          <stop
    offset="0"
    stopColor={CHART_CHROME.surface}
    stopOpacity={0.35}
  />
          <stop
    offset="0.4"
    stopColor={CHART_CHROME.surface}
    stopOpacity={0.05}
  />
          <stop
    offset="0.85"
    stopColor={CHART_CHROME.surface}
    stopOpacity={0}
  />
          <stop
    offset="1"
    stopColor={CHART_CHROME.surface}
    stopOpacity={0.14}
  />
        </linearGradient>
      </defs>
      {rects.map(
    (rect) => rect.defined ? <motion.path
      key={rect.index}
      d={barPath(
        rect.x,
        rect.y,
        rect.width,
        rect.height,
        0,
        rect.valueEnd
      )}
      fill={`url(#${id}-sheen)`}
      initial={false}
      animate={{ opacity: opacityOf(rect.index) }}
      transition={hover}
    /> : null
  )}
    </g>;
}
const BarDepthFront = withChartRole(BarDepthFrontImpl, {});
function BarPulseImpl({
  dataKey,
  activeIndex,
  pulsePaused = false
}) {
  const chart = useChart();
  const rects = useDepthRects(dataKey);
  const id = useChartId("bar-pulse");
  const ref = React.useRef(null);
  const inView = useInView(ref);
  const reduced = useReducedMotion() === true || chart.motion.reduced;
  const rect = activeIndex === void 0 ? void 0 : rects[activeIndex];
  const wanted = !reduced && inView && !pulsePaused && !!rect?.defined && rect.progress >= 1;
  const expired = useAutoPlayLimit(wanted, activeIndex);
  const running = wanted && !expired;
  if (!rect?.defined || chart.orientation !== "vertical") {
    return <g ref={ref} />;
  }
  const band = Math.max(8, rect.height * 0.35);
  return <g
    ref={ref}
    data-slot="chart-bar-pulse"
    data-running={running || void 0}
    pointerEvents="none"
  >
      <defs>
        <clipPath id={`${id}-clip`}>
          <path
    d={barPath(
      rect.x,
      rect.y,
      rect.width,
      rect.height,
      0,
      rect.valueEnd
    )}
  />
        </clipPath>
        <linearGradient id={`${id}-band`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={CHART_CHROME.surface} stopOpacity={0} />
          <stop
    offset="0.5"
    stopColor={CHART_CHROME.surface}
    stopOpacity={0.45}
  />
          <stop offset="1" stopColor={CHART_CHROME.surface} stopOpacity={0} />
        </linearGradient>
      </defs>
      {running ? <g clipPath={`url(#${id}-clip)`}>
          <motion.rect
    x={rect.x}
    width={rect.width}
    height={band}
    fill={`url(#${id}-band)`}
    initial={{ y: rect.y + rect.height }}
    animate={{ y: rect.y - band }}
    transition={{
      duration: chart.motion.reveal.duration * 2,
      ease: chart.motion.reveal.ease,
      repeat: Number.POSITIVE_INFINITY
    }}
  />
        </g> : null}
    </g>;
}
const BarPulse = withChartRole(BarPulseImpl, {});
export {
  BarDepthBack,
  BarDepthFront,
  BarDepthProvider,
  BarPulse
};
