"use client";
import { cn } from "../../smooth-lib/utils";
import * as React from "react";
import { createPortal } from "react-dom";
import { CHART_FOCUS_RING } from "./chart-a11y";
import {
  useAnnotationMessages,
  xValueToNumber
} from "./chart-annotation-shared";
import {
  useChart,
  withChartRole
} from "./chart-context";
import {
  ChartPattern,
  chartPatternFill,
  useChartId
} from "./chart-patterns";
const nonNegative = (value) => Math.max(0, value);
const EMPTY_LAYOUT = {
  brushSelection: null,
  onBrushSelectionChange: () => void 0,
  xDomain: void 0,
  xDomainSlotCount: void 0
};
function ChartBrushLayoutImpl({
  data,
  xDataKey: _xDataKey = "date",
  enabled,
  height,
  brushStrip,
  children,
  className,
  ...props
}) {
  const [selection, setSelection] = React.useState(
    null
  );
  const layout = React.useMemo(() => {
    if (!enabled) {
      return EMPTY_LAYOUT;
    }
    return {
      brushSelection: selection,
      onBrushSelectionChange: setSelection,
      xDomain: selection ? [selection.start, selection.end] : void 0,
      xDomainSlotCount: selection ? data.length : void 0
    };
  }, [enabled, selection, data.length]);
  return <div
    {...props}
    data-slot="chart-brush-layout"
    className={cn("flex w-full flex-col gap-2", className)}
  >
      {children(layout)}
      {enabled && brushStrip ? <div
    data-slot="chart-brush-strip"
    className="w-full"
    style={{ height }}
  >
          {brushStrip(layout)}
        </div> : null}
    </div>;
}
const ChartBrushLayout = withChartRole(ChartBrushLayoutImpl, {
  layer: "html-after"
});
function indexOfValue(chart, value) {
  const target = xValueToNumber(value);
  let best = 0;
  let distance = Number.POSITIVE_INFINITY;
  chart.xValues.forEach((x, i) => {
    const n = xValueToNumber(x);
    let d = Number.POSITIVE_INFINITY;
    if (Number.isFinite(n) && Number.isFinite(target)) {
      d = Math.abs(n - target);
    } else if (String(x) === String(value)) {
      d = 0;
    }
    if (d < distance) {
      distance = d;
      best = i;
    }
  });
  return best;
}
function rangeOf(chart, selection) {
  const last = Math.max(0, chart.data.length - 1);
  if (!selection) {
    return [0, last];
  }
  const a = indexOfValue(chart, selection.start);
  const b = indexOfValue(chart, selection.end);
  return [Math.min(a, b), Math.max(a, b)];
}
function ChartBrushImpl({
  onSelectionChange,
  initialSelection,
  selection,
  blurPx = 1.5,
  fadeOuterEdges = true,
  selectionPattern,
  "aria-label": ariaLabel,
  className
}) {
  const chart = useChart();
  const messages = useAnnotationMessages();
  const id = useChartId("brush");
  const count = chart.data.length;
  const last = Math.max(0, count - 1);
  const [inner, setInner] = React.useState(
    () => rangeOf(chart, initialSelection)
  );
  const controlled = selection ? rangeOf(chart, selection) : null;
  const [i0, i1] = controlled ?? [
    Math.min(inner[0], last),
    Math.min(inner[1], last)
  ];
  const dragRef = React.useRef(null);
  const commit = (next) => {
    const a = Math.max(0, Math.min(last, Math.round(next[0])));
    const b = Math.max(0, Math.min(last, Math.round(next[1])));
    const range = [Math.min(a, b), Math.max(a, b)];
    if (range[0] === i0 && range[1] === i1) {
      return;
    }
    if (!controlled) {
      setInner(range);
    }
    onSelectionChange?.({
      end: chart.xValues[range[1]],
      start: chart.xValues[range[0]]
    });
  };
  if (!chart.overlay || count < 2 || chart.orientation !== "vertical") {
    return null;
  }
  const { margin, innerWidth, innerHeight } = chart;
  const x0 = chart.categoryAt(i0);
  const x1 = chart.categoryAt(i1);
  const pxPerRow = count > 1 ? (chart.categoryAt(last) - chart.categoryAt(0)) / last : innerWidth;
  const page = Math.max(1, Math.round(count / 10));
  const blur = Math.min(5, Math.max(0, blurPx));
  const dimStyle = (side) => ({
    backdropFilter: blur ? `blur(${blur}px)` : void 0,
    maskImage: fadeOuterEdges ? `linear-gradient(to ${side === "left" ? "right" : "left"}, transparent, black 24px)` : void 0,
    WebkitBackdropFilter: blur ? `blur(${blur}px)` : void 0
  });
  const nearest = (pixel) => Math.round((pixel - chart.categoryAt(0)) / (pxPerRow || 1));
  const localX = (event) => {
    const rect = event.currentTarget.closest("[data-slot=chart-brush]").getBoundingClientRect();
    return event.clientX - rect.left;
  };
  const startDrag = (kind, event) => {
    event.stopPropagation();
    if (dragRef.current || event.button !== 0) {
      return;
    }
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragRef.current = {
      kind,
      pointerId: event.pointerId,
      origin: localX(event),
      range: [i0, i1]
    };
  };
  const moveDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }
    const shift = Math.round((localX(event) - drag.origin) / (pxPerRow || 1));
    const [a, b] = drag.range;
    if (drag.kind === "start") {
      commit([Math.min(a + shift, b - 1), b]);
    } else if (drag.kind === "end") {
      commit([a, Math.max(b + shift, a + 1)]);
    } else {
      const clamped = Math.max(-a, Math.min(last - b, shift));
      commit([a + clamped, b + clamped]);
    }
  };
  const endDrag = (event) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }
    dragRef.current = null;
    if (event.type !== "pointerup") {
      commit(drag.range);
    }
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };
  const onTrackDown = (event) => {
    const centre = nearest(localX(event));
    const half = (i1 - i0) / 2;
    const span = i1 - i0;
    let a = Math.round(centre - half);
    a = Math.max(0, Math.min(last - span, a));
    commit([a, a + span]);
  };
  const keyFor = (edge) => (event) => {
    const delta = {
      ArrowDown: -1,
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: 1,
      PageDown: -page,
      PageUp: page
    };
    let next;
    const current = edge === "start" ? i0 : i1;
    if (event.key in delta) {
      next = current + delta[event.key];
    }
    if (event.key === "Home") {
      next = edge === "start" ? 0 : i0 + 1;
    }
    if (event.key === "End") {
      next = edge === "start" ? i1 - 1 : last;
    }
    if (next === void 0) {
      return;
    }
    event.preventDefault();
    if (edge === "start") {
      commit([Math.max(0, Math.min(next, i1 - 1)), i1]);
    } else {
      commit([i0, Math.min(last, Math.max(next, i0 + 1))]);
    }
  };
  const handle = (edge, x) => {
    const index = edge === "start" ? i0 : i1;
    return <div
      role="slider"
      tabIndex={0}
      aria-label={edge === "start" ? messages.brushStart : messages.brushEnd}
      aria-orientation="horizontal"
      aria-valuemin={edge === "start" ? 0 : i0 + 1}
      aria-valuemax={edge === "start" ? i1 - 1 : last}
      aria-valuenow={index}
      aria-valuetext={chart.format.xLong(chart.xValues[index])}
      data-slot={`chart-brush-handle-${edge}`}
      className={cn(
        "pointer-coarse:after:-translate-1/2 absolute top-1/2 flex h-6 w-3 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize touch-none items-center justify-center rounded-full border border-border bg-background shadow-sm pointer-coarse:after:absolute pointer-coarse:after:top-1/2 pointer-coarse:after:left-1/2 pointer-coarse:after:size-(--sui-control)",
        CHART_FOCUS_RING
      )}
      style={{ left: x }}
      onKeyDown={keyFor(edge)}
      onPointerDown={(event) => startDrag(edge, event)}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
    >
        <span
      aria-hidden="true"
      className="h-3 w-px rounded-full bg-muted-foreground"
    />
      </div>;
  };
  return createPortal(
    <div
      role="group"
      aria-label={ariaLabel ?? messages.brushRegion}
      data-slot="chart-brush"
      className={cn("pointer-events-auto absolute select-none", className)}
      style={{
        height: innerHeight,
        left: margin.left,
        top: margin.top,
        width: innerWidth
      }}
      onPointerDown={onTrackDown}
    >
      <div
      data-slot="chart-brush-dim"
      className="absolute inset-y-0 left-0 bg-background/60"
      style={{ width: nonNegative(x0), ...dimStyle("left") }}
    />
      <div
      data-slot="chart-brush-dim"
      className="absolute inset-y-0 right-0 bg-background/60"
      style={{ width: nonNegative(innerWidth - x1), ...dimStyle("right") }}
    />
      <div
      data-slot="chart-brush-window"
      className={cn(
        "absolute inset-y-0 cursor-grab touch-none border-border border-x active:cursor-grabbing",
        !selectionPattern && "bg-foreground/5"
      )}
      style={{ left: x0, width: nonNegative(x1 - x0) }}
      onPointerDown={(event) => startDrag("pan", event)}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
    >
        {selectionPattern ? <svg aria-hidden="true" className="absolute inset-0 size-full">
            <defs>
              <ChartPattern
      id={`${id}-pattern`}
      preset={selectionPattern.preset}
      color={selectionPattern.color ?? "comparison"}
      opacity={0.5}
    />
            </defs>
            <rect
      width={nonNegative(x1 - x0)}
      height={innerHeight}
      fill={chartPatternFill(`${id}-pattern`)}
    />
          </svg> : null}
      </div>
      {handle("start", x0)}
      {handle("end", x1)}
    </div>,
    chart.overlay
  );
}
const ChartBrush = withChartRole(ChartBrushImpl, { hasControls: true });
export {
  ChartBrush,
  ChartBrushLayout
};
