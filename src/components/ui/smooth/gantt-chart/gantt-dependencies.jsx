"use client";
import {
  chartColorVar,
  useInView
} from "../chart";
import { cn } from "../../smooth-lib/utils";
import { Plus, X } from "lucide-react";
import { motion as m, useReducedMotion } from "framer-motion";
import * as React from "react";
import { EASE_LINEAR } from "../../smooth-lib/animation";
import {
  ganttPart,
  useGantt,
  useGanttLayer
} from "./gantt-context";
import {
  ganttLinkEnds,
  ganttLinkPath
} from "./gantt-scale";
import { useAutoPlayLimit } from "./use-auto-play-limit";
const HANDLE_OFFSET = 12;
const HALF = 2;
const DASH_SEPARATOR = /[\s,]+/;
function rowBar(chart, row, gap) {
  const [first] = row.segments;
  const last = row.segments.at(-1) ?? first;
  const a = chart.segmentEdges(row, first, gap);
  const b = chart.segmentEdges(row, last, gap);
  return {
    x0: a.x0,
    x1: b.x1,
    y: row.index * chart.rowHeight + chart.rowHeight / 2
  };
}
function useLinks(props) {
  const chart = useGantt();
  const {
    curve = "step",
    corner = "round",
    cornerRadius = 6,
    stub = 10,
    gap = 3
  } = props;
  const { rows, rowById, rowWindow, rowHeight } = chart;
  const out = [];
  for (const target of rows) {
    if (!target.segments.length) {
      continue;
    }
    for (const dep of target.dependencies) {
      const source = rowById.get(dep.id);
      if (!source?.segments.length || source === target) {
        continue;
      }
      const lo = Math.min(source.index, target.index);
      const hi = Math.max(source.index, target.index);
      if (hi < rowWindow.start || lo >= rowWindow.end) {
        continue;
      }
      const ends = ganttLinkEnds(
        dep.type,
        rowBar(chart, source, gap),
        rowBar(chart, target, gap)
      );
      out.push({
        d: ganttLinkPath(ends, {
          corner,
          cornerRadius,
          curve,
          rowHeight,
          stub
        }),
        from: ends.from,
        in: ends.in,
        key: `${source.id}->${target.id}:${dep.type}`,
        link: { source: source.id, target: target.id, type: dep.type },
        source,
        target,
        to: ends.to
      });
    }
  }
  return out;
}
function Marker({
  kind,
  at,
  direction,
  size,
  paint
}) {
  if (kind === "dot") {
    return <circle cx={at.x} cy={at.y} r={size / 2} fill={paint} />;
  }
  const back = at.x - direction * size;
  return <path
    d={`M${back},${at.y - size / 2} L${at.x},${at.y} L${back},${at.y + size / 2} Z`}
    fill={paint}
  />;
}
function DependencyLines(props) {
  const chart = useGantt();
  const {
    stroke = "comparison",
    strokeWidth = 1.5,
    strokeOpacity = 0.5,
    strokeDasharray,
    strokeLinecap = "round",
    markerStart = "none",
    markerEnd = "arrow",
    markerSize = 6,
    highlightOnHover = true,
    activeStroke = "negative",
    activeStrokeDasharray,
    flow = true
  } = props;
  const links = useLinks(props);
  const groupRef = React.useRef(null);
  const inView = useInView(groupRef);
  const reducedMotion = useReducedMotion() === true;
  const { hover, selected, rows, motion, revealProgress } = chart;
  const hoveredId = highlightOnHover && hover ? rows[hover.row]?.id : void 0;
  const selectedId = selected?.rowId;
  const dashes = activeStrokeDasharray ?? strokeDasharray;
  const wantsFlow = flow && !(motion.reduced || reducedMotion) && inView && Boolean(dashes) && selectedId !== void 0;
  const expired = useAutoPlayLimit(wantsFlow, selectedId);
  const flowing = wantsFlow && !expired;
  const dashLength = dashes ? dashes.split(DASH_SEPARATOR).map(Number).filter(Number.isFinite).reduce((a, b) => a + b, 0) : 0;
  const flowDuration = Math.max(motion.reveal.duration, motion.replace.duration) * 2;
  return <g
    ref={groupRef}
    data-slot="gantt-dependencies"
    opacity={revealProgress}
    fill="none"
  >
      {links.map((shape) => {
    const attached = selectedId !== void 0 && (shape.source.id === selectedId || shape.target.id === selectedId);
    const hovered = hoveredId !== void 0 && (shape.source.id === hoveredId || shape.target.id === hoveredId);
    const paint = chartColorVar(attached ? activeStroke : stroke);
    let opacity = hoveredId === void 0 ? strokeOpacity : strokeOpacity * 0.4;
    if (attached || hovered) {
      opacity = 1;
    }
    const dash = attached ? dashes : strokeDasharray;
    return <g
      key={shape.key}
      data-mark="gantt-link"
      data-source={shape.source.id}
      data-target={shape.target.id}
      data-active={attached || void 0}
      opacity={opacity}
      className="transition-opacity duration-200 ease-out"
    >
            {attached && flowing && dash ? <m.path
      d={shape.d}
      stroke={paint}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      strokeDasharray={dash}
      initial={{ strokeDashoffset: dashLength }}
      animate={{ strokeDashoffset: 0 }}
      transition={{
        duration: flowDuration,
        ease: EASE_LINEAR,
        repeat: Number.POSITIVE_INFINITY
      }}
    /> : <path
      d={shape.d}
      stroke={paint}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      strokeDasharray={dash}
    />}
            {markerStart === "dot" ? <Marker
      kind="dot"
      at={shape.from}
      direction={1}
      size={markerSize}
      paint={paint}
    /> : null}
            {markerEnd === "none" ? null : <Marker
      kind={markerEnd}
      at={shape.to}
      direction={shape.in}
      size={markerSize}
      paint={paint}
    />}
          </g>;
  })}
    </g>;
}
function ConnectPreview() {
  const chart = useGantt();
  const { connect, rowById, rowHeight } = chart;
  if (!connect) {
    return null;
  }
  const target = rowById.get(connect.sourceId);
  if (!target?.segments.length) {
    return null;
  }
  const start = {
    x: chart.segmentEdges(target, target.segments[0]).x0,
    y: target.index * rowHeight + rowHeight / 2
  };
  return <line
    data-slot="gantt-connect-preview"
    x1={start.x}
    y1={start.y}
    x2={connect.x}
    y2={connect.y}
    stroke={chartColorVar("foreground")}
    strokeWidth={1.5}
    strokeDasharray="4 3"
  />;
}
function DependencyControls(props) {
  const chart = useGantt();
  const { onConnect, onDisconnect } = props;
  const links = useLinks(props);
  const {
    rows,
    rowWindow,
    rowHeight,
    hover,
    selected,
    connect,
    setConnect,
    messages
  } = chart;
  const rowAt = (y) => rows[Math.floor(y / rowHeight)];
  const localPoint = (event) => {
    const overlay = event.currentTarget.closest('[data-slot="gantt-overlay"]');
    const rect = overlay?.getBoundingClientRect();
    return rect ? { x: event.clientX - rect.left, y: event.clientY - rect.top } : { x: 0, y: 0 };
  };
  const handles = onConnect && rows.slice(rowWindow.start, rowWindow.end).map((row) => {
    if (!row.segments.length) {
      return null;
    }
    const visible = connect?.sourceId === row.id || !connect && hover?.row === row.index;
    const { x0 } = chart.segmentEdges(row, row.segments[0]);
    return <button
      key={row.id}
      type="button"
      data-gantt-control=""
      tabIndex={-1}
      aria-hidden="true"
      title={messages.ganttAddDependency}
      className={cn(
        "pointer-events-auto absolute flex size-4 -translate-x-1/2 -translate-y-1/2 cursor-crosshair items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-opacity duration-200 ease-out",
        visible ? "opacity-100" : "opacity-0"
      )}
      style={{
        left: x0 - HANDLE_OFFSET,
        top: row.index * rowHeight + rowHeight / HALF
      }}
      onPointerDown={(event) => {
        event.stopPropagation();
        event.currentTarget.setPointerCapture?.(event.pointerId);
        const p = localPoint(event);
        setConnect({ sourceId: row.id, targetId: null, x: p.x, y: p.y });
      }}
      onPointerMove={(event) => {
        if (!connect) {
          return;
        }
        const p = localPoint(event);
        const over = rowAt(p.y);
        setConnect({
          ...connect,
          targetId: over && over.id !== connect.sourceId ? over.id : null,
          x: p.x,
          y: p.y
        });
      }}
      onPointerUp={(event) => {
        event.currentTarget.releasePointerCapture?.(event.pointerId);
        if (connect?.targetId) {
          onConnect({
            source: connect.targetId,
            target: connect.sourceId,
            type: "FS"
          });
        }
        setConnect(null);
      }}
      onPointerCancel={() => setConnect(null)}
      onClick={(event) => event.stopPropagation()}
    >
          <Plus aria-hidden="true" className="size-3" />
        </button>;
  });
  const removers = onDisconnect && selected && links.filter(
    (l) => l.source.id === selected.rowId || l.target.id === selected.rowId
  ).map((l) => <button
    key={l.key}
    type="button"
    data-gantt-control=""
    aria-label={messages.ganttRemoveDependency(
      l.source.name,
      l.target.name
    )}
    className="pointer-events-auto absolute flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card text-destructive outline-none focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2"
    style={{
      left: (l.from.x + l.to.x) / HALF,
      top: (l.from.y + l.to.y) / HALF
    }}
    onPointerDown={(event) => event.stopPropagation()}
    onClick={(event) => {
      event.stopPropagation();
      onDisconnect(l.link);
    }}
  >
          <X aria-hidden="true" className="size-3" />
        </button>);
  return <>
      {handles}
      {removers}
    </>;
}
function GanttDependenciesImpl(props) {
  const layer = useGanttLayer();
  if (layer === "background") {
    return <DependencyLines {...props} />;
  }
  if (layer === "foreground" && props.onConnect) {
    return <ConnectPreview />;
  }
  if (layer === "overlay" && (props.onConnect || props.onDisconnect)) {
    return <DependencyControls {...props} />;
  }
  return null;
}
const GanttDependencies = ganttPart(GanttDependenciesImpl);
export {
  GanttDependencies
};
