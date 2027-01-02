import React from "react";
"use client";
import {
  ChartCenterStat,
  formatNumber
} from "../chart";
import { withPolarLayer } from "../polar-chart";
import { usePie } from "./pie-context";
function PieCenterImpl({
  defaultLabel,
  valueFormat,
  prefix,
  suffix,
  valueDisplay = "value",
  children,
  className,
  fit = true,
  valueClassName,
  labelClassName
}) {
  const pie = usePie();
  if (pie.innerRadius <= 0) {
    return null;
  }
  const active = pie.activeIndex === null ? void 0 : pie.data[pie.activeIndex];
  const value = active ? Math.max(0, Number(active.value) || 0) : pie.total;
  const label = active ? active.label : defaultLabel ?? pie.messages.total;
  let text = pie.format.value(value);
  let compact = pie.format.tick(value);
  if (valueDisplay === "percent") {
    text = formatNumber(
      pie.total > 0 ? value / pie.total * 100 : 0,
      { style: "percent", ...valueFormat },
      pie.format.locale
    );
    compact = void 0;
  } else if (valueFormat) {
    text = formatNumber(value, valueFormat, pie.format.locale);
    compact = formatNumber(
      value,
      { ...valueFormat, compact: true },
      pie.format.locale
    );
  }
  const affix = (s) => `${prefix ?? ""}${s}${suffix ?? ""}`;
  return <div
    data-slot="chart-pie-center"
    className="absolute inset-0 flex items-center justify-center"
  >
      <ChartCenterStat
    radius={pie.innerRadius}
    fit={fit}
    value={children ? void 0 : affix(text)}
    compactValue={compact === void 0 ? void 0 : affix(compact)}
    label={children ? void 0 : label}
    className={className}
    valueClassName={valueClassName}
    labelClassName={labelClassName}
  >
        {children ? children({ data: active, isHovered: Boolean(active), label, value }) : null}
      </ChartCenterStat>
    </div>;
}
const PieCenter = withPolarLayer(PieCenterImpl, "overlay");
export {
  PieCenter
};
