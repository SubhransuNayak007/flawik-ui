"use client";
import {
  isChartColor,
  paletteColor,
  useRevealProgress,
  useTweenedNumbers
} from "../chart";
import {
  formatShare,
  nextPolarIndex,
  PolarFrame,
  useActiveIndex,
  usePolarFrame,
  withPolarMessages
} from "../polar-chart";
import { pie as d3Pie } from "d3-shape";
import * as React from "react";
import {
  groupPieData,
  PieProvider
} from "./pie-context";
function PieChartRoot({
  data,
  innerRadius = 0,
  padAngle = 0,
  cornerRadius = 0,
  startAngle = 0,
  endAngle = 2 * Math.PI,
  hoverOffset = 10,
  groupOther = true,
  maxSlices = 5,
  animate = true,
  animationDuration,
  revealSignature,
  size,
  height,
  aspectRatio,
  hoveredIndex,
  onHoverChange,
  interactive = true,
  status = "ready",
  onRetry,
  loadingLabel,
  summary,
  locale,
  valueFormat,
  formatValue,
  children,
  ...props
}) {
  const frame = usePolarFrame("pie-chart", {
    aspectRatio,
    formatValue,
    height,
    locale,
    revealMs: animationDuration,
    size,
    valueFormat
  });
  const { messages, motion, format, width, height: plotHeight } = frame;
  const slices = React.useMemo(() => {
    if (!Array.isArray(data)) {
      return [];
    }
    return groupOther ? groupPieData(data, maxSlices, messages.other) : [...data];
  }, [data, groupOther, maxSlices, messages.other]);
  const total = slices.reduce(
    (sum, d) => sum + Math.max(0, Number(d.value) || 0),
    0
  );
  const arcs = React.useMemo(() => {
    const generator = d3Pie().sort(null).value((d) => Math.max(0, Number(d.value) || 0)).startAngle(startAngle).endAngle(endAngle);
    return generator(slices).map((a) => ({
      endAngle: a.endAngle,
      index: a.index,
      startAngle: a.startAngle
    }));
  }, [slices, startAngle, endAngle]);
  const tweened = useTweenedNumbers(
    arcs.flatMap((a) => [a.startAngle, a.endAngle]),
    motion.replace
  );
  const revealProgress = useRevealProgress(
    motion.reveal,
    status === "ready" && animate,
    revealSignature
  );
  const sweepEnd = startAngle + (endAngle - startAngle) * revealProgress;
  const drawn = arcs.map((a, i) => {
    const s = tweened[i * 2] ?? a.startAngle;
    const e = tweened[i * 2 + 1] ?? a.endAngle;
    const forward = endAngle >= startAngle;
    const clip = (v) => forward ? Math.min(v, sweepEnd) : Math.max(v, sweepEnd);
    return { endAngle: clip(e), index: a.index, startAngle: clip(s) };
  });
  const radius = Math.max(0, Math.min(width, plotHeight) / 2 - hoverOffset - 2);
  const inner = Math.min(Math.max(0, innerRadius), Math.max(0, radius - 1));
  const [activeIndex, setActiveIndex] = useActiveIndex(
    hoveredIndex,
    onHoverChange
  );
  const colorFor = React.useCallback(
    (index) => {
      const c = slices[index]?.color;
      return isChartColor(c) ? c : paletteColor(index);
    },
    [slices]
  );
  const context = {
    activeIndex,
    arcs,
    chartId: frame.chartId,
    colorFor,
    cornerRadius,
    data: slices,
    drawn,
    endAngle,
    format,
    hoverOffset,
    innerRadius: inner,
    interactive,
    messages,
    motion,
    padAngle,
    radius,
    revealProgress,
    setActiveIndex,
    startAngle,
    total
  };
  const active = activeIndex === null ? void 0 : slices[activeIndex];
  const announcement = active ? messages.activePoint(
    active.label,
    `${format.value(Math.max(0, Number(active.value) || 0))}, ${formatShare(Math.max(0, Number(active.value) || 0), total, format.locale)}`
  ) : "";
  return <PieProvider value={context}>
      <PolarFrame
    {...props}
    frame={frame}
    name="pie-chart"
    status={status}
    onRetry={onRetry}
    loadingLabel={loadingLabel}
    summary={summary}
    skeleton="disc"
    interactive={interactive}
    focusable={slices.length > 0}
    hint={messages.sliceKeyboardHint}
    announcement={announcement}
    onKeyDown={(event) => {
      const next = nextPolarIndex(event.key, activeIndex, slices.length);
      if (next === void 0) {
        return;
      }
      event.preventDefault();
      setActiveIndex(next);
    }}
    onPointerLeave={() => setActiveIndex(null)}
  >
        {children}
      </PolarFrame>
    </PieProvider>;
}
import { PieCenter } from "./pie-center";
import { groupPieData as groupPieData2, usePie } from "./pie-context";
import { PieSlice } from "./pie-slice";
import { PieTicks } from "./pie-ticks";
const PieChart = withPolarMessages(PieChartRoot);
var stdin_default = PieChart;
export {
  PieCenter,
  PieChart,
  PieSlice,
  PieTicks,
  stdin_default as default,
  groupPieData2 as groupPieData,
  usePie
};
