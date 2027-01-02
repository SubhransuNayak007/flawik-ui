"use client";
import {
  ChartMessagesProvider,
  ChartState,
  ChartSummary,
  flattenChartChildren,
  parseAspectRatio,
  useChartDimensions,
  useChartFormat,
  useChartId,
  useChartMessages,
  useChartMotion,
  useInView
} from "../chart";
import {
  useScatterFamilyMessages
} from "../scatter-chart";
import { cn } from "../../smooth-lib/utils";
import { scaleLinear } from "d3-scale";
import { Pause, Play } from "lucide-react";
import { MotionConfig, useReducedMotion } from "framer-motion";
import * as React from "react";
import {
  LiveLineChartProvider
} from "./live-line-context";
function partRole(element) {
  return element.type?.liveRole;
}
const PULSE_SECONDS = 1.6;
const LABEL_CHAR_WIDTH = 7;
const BADGE_SPACE = 64;
function readingValue(point, key) {
  const v = point[key];
  return typeof v === "number" && Number.isFinite(v) ? v : null;
}
function targetDomain(data, key, from, tip, exaggerate) {
  let lo = Number.isFinite(tip) ? tip : 0;
  let hi = lo;
  for (const point of data) {
    if (point.time < from) {
      continue;
    }
    const v = readingValue(point, key);
    if (v === null) {
      continue;
    }
    lo = Math.min(lo, v);
    hi = Math.max(hi, v);
  }
  const range = hi - lo || Math.abs(hi) * 0.1 || 1;
  const pad = range * (exaggerate ? 0.05 : 0.2);
  return [lo - pad, hi + pad];
}
function LivePauseButton({
  paused,
  label,
  onClick
}) {
  const Icon = paused ? Play : Pause;
  return <button
    aria-label={label}
    className="focus-ring state-transition absolute top-0 right-0 inline-flex size-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background text-muted-foreground outline-none before:absolute before:-inset-1 before:content-[''] hover:text-foreground"
    data-slot="live-pause-button"
    onClick={onClick}
    type="button"
  >
      <Icon aria-hidden="true" className="size-4" />
    </button>;
}
function LiveLineChart({
  data,
  value,
  dataKey = "value",
  window: windowSeconds = 30,
  numXTicks = 5,
  nowOffsetUnits = 0,
  exaggerate = false,
  lerpSpeed = 0.08,
  margin: marginProp,
  height,
  aspectRatio = "2 / 1",
  paused: pausedProp,
  defaultPaused = false,
  onPausedChange,
  showPauseButton = true,
  status = "ready",
  onRetry,
  loadingLabel,
  summary,
  messages: messagesProp,
  valueFormat,
  formatValue,
  xFormat,
  formatX,
  className,
  style,
  children,
  "aria-label": ariaLabel,
  ...props
}) {
  const baseMessages = useChartMessages();
  const chartLabel = messagesProp?.chart ?? baseMessages.chart;
  const messages = useScatterFamilyMessages(messagesProp);
  const containerRef = React.useRef(null);
  const { width, height: measuredHeight } = useChartDimensions(containerRef, {
    aspectRatio: parseAspectRatio(aspectRatio),
    height
  });
  const motion = useChartMotion();
  const reduced = useReducedMotion() === true || motion.reduced;
  const inView = useInView(containerRef);
  const format = useChartFormat({
    formatValue,
    formatX,
    valueFormat,
    xFormat: xFormat ?? {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }
  });
  const chartId = useChartId("live-line");
  const summaryId = `${chartId}-summary`;
  const latestId = `${chartId}-latest`;
  const [overlay, setOverlay] = React.useState(null);
  const [innerPaused, setInnerPaused] = React.useState(defaultPaused);
  const paused = pausedProp ?? innerPaused;
  const setPaused = (next) => {
    if (pausedProp === void 0) {
      setInnerPaused(next);
    }
    onPausedChange?.(next);
  };
  const running = !(paused || reduced) && inView && status === "ready";
  const rows = React.useMemo(() => Array.isArray(data) ? data : [], [data]);
  const lastTime = rows.at(-1)?.time ?? 0;
  const tickUnit = windowSeconds / Math.max(1, numXTicks);
  const [frame, setFrame] = React.useState(() => {
    const [lo2, hi2] = targetDomain(
      rows,
      dataKey,
      lastTime - windowSeconds,
      value,
      exaggerate
    );
    return { display: value, hi: hi2, lo: lo2, now: lastTime, phase: 0 };
  });
  const latest = React.useRef({
    dataKey,
    exaggerate,
    lerpSpeed,
    rows,
    value,
    windowSeconds
  });
  React.useLayoutEffect(() => {
    latest.current = {
      dataKey,
      exaggerate,
      lerpSpeed,
      rows,
      value,
      windowSeconds
    };
  }, [rows, value, dataKey, windowSeconds, exaggerate, lerpSpeed]);
  React.useEffect(() => {
    if (!running) {
      return;
    }
    let handle = 0;
    const started = performance.now();
    const step = (time) => {
      const l = latest.current;
      const now2 = Date.now() / 1e3;
      const k = Math.min(1, Math.max(0, l.lerpSpeed));
      setFrame((prev) => {
        const display = prev.display + (l.value - prev.display) * k;
        const [lo2, hi2] = targetDomain(
          l.rows,
          l.dataKey,
          now2 - l.windowSeconds,
          display,
          l.exaggerate
        );
        return {
          display,
          hi: prev.hi + (hi2 - prev.hi) * k,
          lo: prev.lo + (lo2 - prev.lo) * k,
          now: now2,
          phase: (time - started) / 1e3 % PULSE_SECONDS / PULSE_SECONDS
        };
      });
      handle = requestAnimationFrame(step);
    };
    handle = requestAnimationFrame(step);
    return () => cancelAnimationFrame(handle);
  }, [running]);
  const stepping = !running && reduced;
  const now = stepping ? lastTime : frame.now;
  const displayValue = stepping ? value : frame.display;
  const [lo, hi] = running ? [frame.lo, frame.hi] : targetDomain(
    rows,
    dataKey,
    now - windowSeconds,
    displayValue,
    exaggerate
  );
  const elements = flattenChartChildren(children);
  const roles = elements.map(partRole);
  const lineWithBadge = elements.some(
    (el) => partRole(el) === "line" && el.props.badge !== false
  );
  const yAxis = elements.find((el) => partRole(el) === "y-axis");
  const yPosition = yAxis?.props?.position ?? "left";
  const yTickWidth = React.useMemo(() => {
    const ticks = scaleLinear().domain([lo, hi]).ticks(5);
    const longest = ticks.reduce(
      (max, t) => Math.max(max, format.tick(t).length),
      1
    );
    return longest * LABEL_CHAR_WIDTH + 10;
  }, [lo, hi, format]);
  const margin = {
    bottom: marginProp?.bottom ?? 8 + (roles.includes("x-axis") ? 24 : 0),
    left: marginProp?.left ?? 8 + (yAxis && yPosition === "left" ? yTickWidth : 0),
    right: marginProp?.right ?? 12 + (lineWithBadge ? BADGE_SPACE : 0) + (yAxis && yPosition === "right" ? yTickWidth : 0),
    top: marginProp?.top ?? 12
  };
  const innerWidth = Math.max(0, width - margin.left - margin.right);
  const innerHeight = Math.max(0, measuredHeight - margin.top - margin.bottom);
  const xScale = scaleLinear().domain([now - windowSeconds, now + nowOffsetUnits * tickUnit]).range([0, innerWidth]);
  const yScale = scaleLinear().domain([lo, hi]).range([innerHeight, 0]);
  const momentum = React.useMemo(() => {
    if (rows.length < 2) {
      return "flat";
    }
    const back = lastTime - Math.max(1, windowSeconds / 10);
    let earlier = null;
    for (let i = rows.length - 1; i >= 0; i -= 1) {
      if (rows[i].time <= back) {
        earlier = readingValue(rows[i], dataKey);
        break;
      }
    }
    if (earlier === null) {
      earlier = readingValue(rows[0], dataKey);
    }
    if (earlier === null) {
      return "flat";
    }
    const threshold = (hi - lo) * 0.02;
    const diff = value - earlier;
    if (diff > threshold) {
      return "up";
    }
    return diff < -threshold ? "down" : "flat";
  }, [rows, lastTime, windowSeconds, dataKey, value, hi, lo]);
  const context = {
    chartId,
    data: rows,
    dataKey,
    displayValue,
    format,
    height: measuredHeight,
    innerHeight,
    innerWidth,
    margin,
    momentum,
    now,
    overlay,
    pulsePhase: running ? frame.phase : null,
    running,
    tickUnit,
    width,
    window: windowSeconds,
    xScale,
    yScale
  };
  let liveState = "running";
  if (reduced) {
    liveState = "still";
  } else if (paused) {
    liveState = "paused";
  } else if (!inView) {
    liveState = "offscreen";
  }
  return <MotionConfig reducedMotion="user">
      <ChartMessagesProvider messages={messagesProp}>
        <LiveLineChartProvider value={context}>
          <div
    {...props}
    data-slot="chart"
    data-chart="live-line-chart"
    data-status={status}
    data-live={liveState}
    className={cn("relative flex w-full flex-col gap-3", className)}
    style={{ ...style }}
  >
            <ChartSummary id={summaryId}>{summary}</ChartSummary>
            <div
    ref={containerRef}
    className="relative w-full"
    style={{
      aspectRatio: height === void 0 ? aspectRatio : void 0,
      height
    }}
  >
              {status === "ready" ? <>
                  <div
    role="img"
    aria-label={ariaLabel ?? chartLabel}
    aria-describedby={summary ? `${summaryId} ${latestId}` : latestId}
    className="absolute inset-0"
  >
                    <svg
    width={width}
    height={measuredHeight}
    className="block overflow-visible"
    aria-hidden="true"
  >
                      <defs>
                        <clipPath id={`${chartId}-plot`}>
                          <rect
    x={0}
    y={-margin.top}
    width={innerWidth}
    height={innerHeight + margin.top + margin.bottom}
  />
                        </clipPath>
                      </defs>
                      <g transform={`translate(${margin.left},${margin.top})`}>
                        {elements.map(
    (el, i) => React.cloneElement(el, {
      key: el.key ?? `live-part-${i}`
    })
  )}
                      </g>
                    </svg>
                    <div
    ref={setOverlay}
    data-slot="chart-overlay"
    className="pointer-events-none absolute inset-0"
  />
                    {
    /* Inside role="img" its text is presentational: the description link is what exposes it. */
  }
                    <p id={latestId} className="sr-only">
                      {messages.liveLatest(format.value(value))}
                    </p>
                  </div>
                  {showPauseButton && !reduced ? <LivePauseButton
    label={paused ? messages.livePlay : messages.livePause}
    onClick={() => setPaused(!paused)}
    paused={paused}
  /> : null}
                </> : <ChartState
    status={status}
    onRetry={onRetry}
    shape="line"
    aria-label={status === "loading" ? loadingLabel : void 0}
  />}
            </div>
          </div>
        </LiveLineChartProvider>
      </ChartMessagesProvider>
    </MotionConfig>;
}
import { useLiveLineChart } from "./live-line-context";
import { LiveGrid, LiveLine, LiveXAxis, LiveYAxis } from "./live-line-parts";
var stdin_default = LiveLineChart;
export {
  LiveGrid,
  LiveLine,
  LiveLineChart,
  LiveXAxis,
  LiveYAxis,
  stdin_default as default,
  useLiveLineChart
};
