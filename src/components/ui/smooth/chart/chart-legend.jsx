"use client";
import { cn } from "../../smooth-lib/utils";
import * as React from "react";
import { useChartMessages } from "./chart-a11y";
import { chartColorVar } from "./chart-colors";
import { useOptionalChart, withChartRole } from "./chart-context";
import { useChartFormat } from "./chart-format";
const toPercent = (ratio) => `${ratio * PERCENT}%`;
const PERCENT = 100;
const LegendContext = React.createContext(null);
const LegendItemContext = React.createContext(null);
function useLegend() {
  const value = React.useContext(LegendContext);
  if (!value) {
    throw new Error("Legend parts must be used inside ChartLegend.");
  }
  return value;
}
function useLegendItem() {
  const value = React.useContext(LegendItemContext);
  if (!value) {
    throw new Error("Legend item parts must be used inside ChartLegendItem.");
  }
  return value;
}
function ChartLegendImpl({
  items: itemsProp,
  hoveredIndex,
  onHoverChange,
  title,
  titleClassName,
  layout = "row",
  className,
  children,
  ...props
}) {
  const chart = useOptionalChart();
  const messages = useChartMessages();
  const items = React.useMemo(
    () => itemsProp ?? chart?.series.map((s) => ({
      color: s.color,
      colors: s.colors,
      label: s.name
    })) ?? [],
    [itemsProp, chart?.series]
  );
  const [innerHovered, setInnerHovered] = React.useState(null);
  const hovered = hoveredIndex === void 0 ? innerHovered : hoveredIndex;
  const setHoveredIndex = React.useCallback(
    (index) => {
      if (hoveredIndex === void 0) {
        setInnerHovered(index);
      }
      onHoverChange?.(index);
    },
    [hoveredIndex, onHoverChange]
  );
  const total = items.reduce((sum, item) => sum + (item.value ?? 0), 0);
  return <LegendContext.Provider
    value={{ hoveredIndex: hovered, items, setHoveredIndex, total }}
  >
      <div
    {...props}
    data-slot="chart-legend"
    className={cn("flex flex-col gap-2", className)}
  >
        {title ? <p
    className={cn(
      "font-medium text-muted-foreground text-xs",
      titleClassName
    )}
  >
            {title}
          </p> : null}
        <ul
    aria-label={typeof title === "string" ? title : messages.legend}
    className={cn(
      "flex gap-x-4 gap-y-2",
      layout === "row" ? "flex-wrap items-center" : "flex-col"
    )}
  >
          {items.map((item, index) => <LegendItemContext.Provider
    key={`${item.label}-${index}`}
    value={{ index, item }}
  >
              {children ?? <ChartLegendItem>
                  <ChartLegendMarker />
                  <ChartLegendLabel />
                  {item.value !== void 0 && <ChartLegendValue />}
                </ChartLegendItem>}
            </LegendItemContext.Provider>)}
        </ul>
      </div>
    </LegendContext.Provider>;
}
const ChartLegend = withChartRole(ChartLegendImpl, {
  layer: "html-after"
});
function ChartLegendItem({
  className,
  children,
  ...props
}) {
  const { hoveredIndex, setHoveredIndex } = useLegend();
  const { index } = useLegendItem();
  const dimmed = hoveredIndex !== null && hoveredIndex !== index;
  return <li
    {...props}
    data-slot="chart-legend-item"
    data-active={hoveredIndex === index || void 0}
    onPointerEnter={() => setHoveredIndex(index)}
    onPointerLeave={() => setHoveredIndex(null)}
    className={cn(
      "flex min-w-0 items-center gap-2 text-xs transition-opacity duration-150 ease-out motion-reduce:transition-none",
      dimmed && "opacity-40",
      className
    )}
  >
      {children}
    </li>;
}
function splitSwatch(colors) {
  const step = PERCENT / colors.length;
  const stops = colors.map(
    (color, i) => `${chartColorVar(color)} ${i * step}% ${(i + 1) * step}%`
  );
  return `linear-gradient(135deg, ${stops.join(", ")})`;
}
function ChartLegendMarker({
  className,
  ...props
}) {
  const { item, index } = useLegendItem();
  const split = item.colors && item.colors.length > 1 ? item.colors : null;
  return <span
    {...props}
    aria-hidden="true"
    data-slot="chart-legend-marker"
    className={cn("size-2 shrink-0 rounded-full", className)}
    style={{
      backgroundColor: split ? void 0 : chartColorVar(item.color, index),
      backgroundImage: split ? splitSwatch(split) : void 0,
      ...props.style
    }}
  />;
}
function ChartLegendLabel({
  className,
  ...props
}) {
  const { item } = useLegendItem();
  return <span
    {...props}
    data-slot="chart-legend-label"
    className={cn("truncate text-muted-foreground", className)}
  >
      {item.label}
    </span>;
}
function ChartLegendValue({
  showPercentage = false,
  percentageClassName,
  formatValue,
  formatPercentage,
  className,
  ...props
}) {
  const { total } = useLegend();
  const { item } = useLegendItem();
  const locale = useOptionalChart()?.format.locale;
  const format = useChartFormat(
    typeof formatValue === "function" ? { formatValue, locale } : { locale, valueFormat: formatValue }
  );
  const percentFormat = useChartFormat({
    locale,
    valueFormat: { maximumFractionDigits: 0, style: "percent" }
  });
  if (item.value === void 0) {
    return null;
  }
  const share = total ? item.value / total * 100 : 0;
  return <span
    {...props}
    data-slot="chart-legend-value"
    className={cn(
      "ms-auto ps-2 font-medium text-foreground tabular-nums",
      className
    )}
  >
      {format.value(item.value)}
      {showPercentage ? <span
    className={cn(
      "ms-1 font-normal text-muted-foreground",
      percentageClassName
    )}
  >
          {formatPercentage ? formatPercentage(share) : percentFormat.value(share)}
        </span> : null}
    </span>;
}
function ChartLegendProgress({
  height = "sm",
  trackClassName,
  indicatorClassName,
  className,
  ...props
}) {
  const { total } = useLegend();
  const { item, index } = useLegendItem();
  const max = item.maxValue ?? total;
  const ratio = max > 0 && item.value !== void 0 ? Math.min(1, Math.max(0, item.value / max)) : 0;
  return <span
    {...props}
    aria-hidden="true"
    data-slot="chart-legend-progress"
    className={cn(
      "block w-full overflow-hidden rounded-full bg-muted",
      height === "sm" ? "h-1" : "h-1.5",
      trackClassName,
      className
    )}
  >
      <span
    className={cn("block h-full rounded-full", indicatorClassName)}
    style={{
      backgroundColor: chartColorVar(item.color, index),
      width: toPercent(ratio)
    }}
  />
    </span>;
}
export {
  ChartLegend,
  ChartLegendItem,
  ChartLegendLabel,
  ChartLegendMarker,
  ChartLegendProgress,
  ChartLegendValue
};
