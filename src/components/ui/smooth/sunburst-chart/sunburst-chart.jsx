"use client";
import {
  isChartColor,
  paletteColor,
  useRevealProgress,
  useTweenedNumbers
} from "../chart";
import {
  formatShare,
  PolarFrame,
  usePolarFrame,
  withPolarMessages
} from "../polar-chart";
import * as React from "react";
import {
  SunburstProvider
} from "./sunburst-context";
import {
  buildArcs
} from "./sunburst-partition";
const TAU = 2 * Math.PI;
function clamp01(v) {
  return Math.min(1, Math.max(0, v));
}
function SunburstChartRoot({
  data,
  playKey = 0,
  focusId: focusIdProp,
  onFocusChange,
  hoverPop = 8,
  padding,
  animate = true,
  animationDuration,
  enterStaggerScale = 1,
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
  const frame = usePolarFrame("sunburst-chart", {
    aspectRatio,
    formatValue,
    height,
    locale,
    revealMs: animationDuration,
    size,
    valueFormat
  });
  const { messages, motion, format, width, height: plotHeight } = frame;
  const layout = React.useMemo(() => buildArcs(data), [data]);
  const { arcs, maxDepth, focusById, rootId } = layout;
  const [innerFocus, setInnerFocus] = React.useState(rootId);
  const requestedFocus = focusIdProp ?? innerFocus;
  const focus = focusById[requestedFocus] ?? focusById[rootId] ?? {
    depth: 0,
    hasChildren: false,
    id: rootId,
    name: rootId,
    parentId: null,
    value: 0,
    x0: 0,
    x1: 1
  };
  const zoomTo = React.useCallback(
    (id) => {
      if (!focusById[id]) {
        return;
      }
      if (focusIdProp === void 0) {
        setInnerFocus(id);
      }
      onFocusChange?.(id);
    },
    [focusById, focusIdProp, onFocusChange]
  );
  const [innerHovered, setInnerHovered] = React.useState(null);
  const activeIndex = hoveredIndex === void 0 ? innerHovered : hoveredIndex;
  const setHoveredIndex = React.useCallback(
    (index) => {
      if (hoveredIndex === void 0) {
        setInnerHovered(index);
      }
      onHoverChange?.(index);
    },
    [hoveredIndex, onHoverChange]
  );
  const levels = Math.max(1, maxDepth - (focus?.depth ?? 0));
  const pad = padding ?? hoverPop * Math.max(1, maxDepth);
  const radius = Math.max(0, Math.min(width, plotHeight) / 2 - pad);
  const ringWidth = radius / (levels + 1);
  const target = React.useMemo(() => {
    const span = focus ? focus.x1 - focus.x0 : 1;
    const depth = focus?.depth ?? 0;
    return arcs.map((arc) => {
      const a0 = clamp01((arc.x0 - (focus?.x0 ?? 0)) / (span || 1)) * TAU;
      const a1 = clamp01((arc.x1 - (focus?.x0 ?? 0)) / (span || 1)) * TAU;
      const rel = arc.depth - depth;
      const r0 = rel <= 0 ? Math.max(0, rel + 1) * ringWidth : rel * ringWidth;
      const r1 = rel <= 0 ? r0 : (rel + 1) * ringWidth;
      return [a0, a1, r0, r1];
    });
  }, [arcs, focus, ringWidth]);
  const tweened = useTweenedNumbers(target.flat(), motion.replace);
  const revealProgress = useRevealProgress(
    motion.reveal,
    status === "ready" && animate,
    playKey
  );
  const hoverArc = activeIndex === null ? void 0 : arcs[activeIndex];
  const hoverPath = React.useMemo(
    () => new Set(hoverArc ? [...hoverArc.ancestorIds, hoverArc.id] : []),
    [hoverArc]
  );
  const hoverRel = hoverArc && focus ? hoverArc.depth - focus.depth : 0;
  const stagger = 0.5 * Math.max(0, enterStaggerScale);
  const drawn = arcs.map((arc, i) => {
    const [ta0, ta1, tr0, tr1] = target[i];
    const a0 = tweened[i * 4] ?? ta0;
    const a1 = tweened[i * 4 + 1] ?? ta1;
    let r0 = tweened[i * 4 + 2] ?? tr0;
    let r1 = tweened[i * 4 + 3] ?? tr1;
    const rel = arc.depth - (focus?.depth ?? 0);
    const inFocus = !focus || arc.id === focus.id || arc.ancestorIds.includes(focus.id);
    const visible = rel >= 1 && inFocus && ta1 - ta0 > 1e-6;
    if (hoverArc && visible && rel >= 1) {
      if (hoverPath.has(arc.id)) {
        r0 += (rel - 1) * hoverPop;
        r1 += rel * hoverPop;
      } else if (arc.ancestorIds.includes(hoverArc.id)) {
        r0 += hoverRel * hoverPop;
        r1 += hoverRel * hoverPop;
      }
    }
    const ringReveal = clamp01(
      revealProgress * (1 + stagger) - stagger * (Math.max(1, rel) - 1) / Math.max(1, levels - 1)
    );
    const sweep = ringReveal * TAU;
    return {
      endAngle: Math.min(a1, sweep),
      innerRadius: r0,
      outerRadius: r1,
      relativeDepth: rel,
      reveal: ringReveal,
      startAngle: Math.min(a0, sweep),
      visible
    };
  });
  const colorFor = React.useCallback(
    (arcIndex) => {
      const arc = arcs[arcIndex];
      if (arc && isChartColor(arc.color)) {
        return arc.color;
      }
      return paletteColor(arc?.branchIndex ?? arcIndex);
    },
    [arcs]
  );
  const breadcrumb = React.useMemo(() => {
    const trail = [];
    let node = focus;
    while (node) {
      trail.unshift({
        id: node.id,
        isCurrent: node.id === focus?.id,
        label: node.name
      });
      node = node.parentId ? focusById[node.parentId] : void 0;
    }
    return trail;
  }, [focus, focusById]);
  const context = {
    arcs,
    breadcrumb,
    chartId: frame.chartId,
    colorFor,
    drawn,
    focus,
    focusById,
    format,
    hoveredIndex: activeIndex,
    hoverPath,
    interactive,
    maxDepth,
    messages,
    motion,
    radius,
    revealProgress,
    ringWidth,
    rootId,
    setHoveredIndex,
    zoomTo
  };
  const visibleArcs = arcs.filter((_, i) => drawn[i].visible);
  const childrenOf = (id) => visibleArcs.filter((a) => a.parentId === id);
  const onKeyDown = (event) => {
    const { key } = event;
    const current = activeIndex !== null && drawn[activeIndex]?.visible ? arcs[activeIndex] : void 0;
    const handled = () => event.preventDefault();
    if (!current) {
      if ([
        "ArrowRight",
        "ArrowLeft",
        "ArrowDown",
        "ArrowUp",
        "Home",
        "End"
      ].includes(key)) {
        const first = childrenOf(focus.id);
        const pick = key === "ArrowLeft" || key === "End" ? first.at(-1) : first[0];
        if (pick) {
          handled();
          setHoveredIndex(pick.arcIndex);
        }
        return;
      }
      if (key === "Escape" && focus.parentId) {
        handled();
        zoomTo(focus.parentId);
      }
      return;
    }
    const siblings = childrenOf(current.parentId ?? focus.id);
    const position = siblings.findIndex((s) => s.arcIndex === current.arcIndex);
    if (key === "ArrowRight" || key === "ArrowLeft") {
      handled();
      const step = key === "ArrowRight" ? 1 : -1;
      const next = siblings[(position + step + siblings.length) % siblings.length];
      if (next) {
        setHoveredIndex(next.arcIndex);
      }
    } else if (key === "Home" || key === "End") {
      handled();
      const next = key === "Home" ? siblings[0] : siblings.at(-1);
      if (next) {
        setHoveredIndex(next.arcIndex);
      }
    } else if (key === "ArrowDown") {
      handled();
      const [child] = childrenOf(current.id);
      if (child) {
        setHoveredIndex(child.arcIndex);
      }
    } else if (key === "ArrowUp") {
      handled();
      if (current.parentId && current.parentId !== focus.id) {
        const parent = arcs.find((a) => a.id === current.parentId);
        if (parent) {
          setHoveredIndex(parent.arcIndex);
        }
      }
    } else if (key === "Enter" || key === " ") {
      handled();
      if (current.hasChildren) {
        zoomTo(current.id);
        const child = arcs.find((a) => a.parentId === current.id);
        setHoveredIndex(child ? child.arcIndex : null);
      }
    } else if (key === "Escape") {
      handled();
      if (focus.parentId) {
        const previous = arcs.find((a) => a.id === focus.id);
        zoomTo(focus.parentId);
        setHoveredIndex(previous ? previous.arcIndex : null);
      } else {
        setHoveredIndex(null);
      }
    }
  };
  const announcement = (() => {
    if (!(hoverArc && focus)) {
      return "";
    }
    const below = [...hoverArc.ancestorIds, hoverArc.id].map((id) => focusById[id]).filter((n) => n && n.depth > focus.depth).map((n) => n.name).join(" / ");
    return messages.activePoint(
      below || hoverArc.name,
      `${format.value(hoverArc.value)}, ${formatShare(hoverArc.value, focus.value, format.locale)}`
    );
  })();
  return <SunburstProvider value={context}>
      <PolarFrame
    {...props}
    frame={frame}
    name="sunburst-chart"
    status={status}
    onRetry={onRetry}
    loadingLabel={loadingLabel}
    summary={summary}
    skeleton="disc"
    interactive={interactive}
    focusable={arcs.length > 0}
    hint={messages.sunburstKeyboardHint}
    announcement={announcement}
    onKeyDown={onKeyDown}
    onPointerLeave={() => setHoveredIndex(null)}
  >
        {children}
      </PolarFrame>
    </SunburstProvider>;
}
import { SunburstBreadcrumb } from "./sunburst-breadcrumb";
import { SunburstCenter } from "./sunburst-center";
import { useSunburst, useSunburstBreadcrumbItems } from "./sunburst-context";
import { SunburstHint } from "./sunburst-hint";
import { SunburstLabels } from "./sunburst-labels";
import { buildArcs as buildArcs2 } from "./sunburst-partition";
import { SunburstSegment } from "./sunburst-segment";
const SunburstChart = withPolarMessages(SunburstChartRoot);
var stdin_default = SunburstChart;
export {
  SunburstBreadcrumb,
  SunburstCenter,
  SunburstChart,
  SunburstHint,
  SunburstLabels,
  SunburstSegment,
  buildArcs2 as buildArcs,
  stdin_default as default,
  useSunburst,
  useSunburstBreadcrumbItems
};
