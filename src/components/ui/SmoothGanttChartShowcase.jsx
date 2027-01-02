import React from "react";
"use client";
import {
  PatternPreset,
  useChartId
} from "./smooth/chart";
import { ChartDitherPattern } from "./smooth/chart-dither-pattern";
import { ShaderReveal } from "./smooth/chart-shader-reveal";
import GanttChart, {
  GanttAxis,
  GanttBars,
  GanttDeadline,
  GanttDependencies,
  GanttGrid,
  GanttHeader,
  GanttLabel,
  GanttLabelDescription,
  GanttLabels,
  GanttScaleToggle,
  GanttToday,
  GanttTooltip,
  GanttWeekends
} from "./smooth/gantt-chart";
import { Check } from "lucide-react";
import { useState } from "react";
import { DemoOptionSelect, DemoOptionsPanel } from "./smooth-examples/demo-options";
import { ChartEffectOptions, useChartEffect } from "./smooth-examples/shared/chart-effects";
const TODAY = new Date(2026, 2, 16);
const day = (offset) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + offset);
const PLAN = [
  {
    end: day(-1),
    id: "brief",
    name: "Project brief",
    owner: "Product",
    progress: 1,
    start: day(-6)
  },
  {
    dependencies: ["brief"],
    end: day(5),
    id: "research",
    name: "User research",
    owner: "Research",
    progress: 0.6,
    start: day(-2)
  },
  {
    dependencies: ["brief"],
    end: day(8),
    id: "api",
    name: "API contract",
    owner: "Engineering",
    progress: 0.3,
    start: day(3)
  },
  {
    dependencies: ["research"],
    end: day(10),
    id: "flows",
    name: "Flows and wireframes",
    owner: "Design",
    progress: 0.1,
    start: day(4)
  },
  {
    dependencies: ["flows", "api"],
    end: day(22),
    id: "build",
    name: "Build first release",
    owner: "Engineering",
    start: day(10)
  },
  {
    dependencies: ["build"],
    end: day(25),
    id: "qa",
    name: "Quality pass",
    owner: "Quality",
    start: day(20)
  }
];
const ROW_HEIGHT = 44;
const STATUS_OPTIONS = [
  { label: "Ready", value: "ready" },
  { label: "Loading", value: "loading" },
  { label: "Empty", value: "empty" },
  { label: "Error", value: "error" }
];
const GanttChartDemo = () => {
  const [status, setStatus] = useState("ready");
  const fx = useChartEffect();
  const id = useChartId("gantt-demo");
  let barFill;
  let effectDefs;
  if (fx.effect === "dither") {
    barFill = `url(#${id}-dither)`;
    effectDefs = <ChartDitherPattern
      cell={2}
      from={1}
      height={ROW_HEIGHT}
      id={`${id}-dither`}
      kind="linear"
      to={0.2}
    />;
  } else if (fx.effect === "pattern") {
    barFill = `url(#${id}-pattern)`;
    effectDefs = <PatternPreset id={`${id}-pattern`} preset="diagonal-up" />;
  }
  return <div className="relative grid min-h-[var(--demo-stage-height,30rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-4xl">
        <GanttChart
    aria-label="Release plan"
    data={PLAN}
    defaultScale="week"
    defs={effectDefs}
    key={fx.key}
    onRetry={() => setStatus("ready")}
    status={status}
    summary="Six tasks over four weeks, from the brief to the quality pass before the April 10 launch."
    today={TODAY}
  >
          <GanttHeader>
            <GanttScaleToggle />
          </GanttHeader>
          <GanttLabels title="Task" width={200}>
            {(row) => <>
                <GanttLabel>{row.name}</GanttLabel>
                <GanttLabelDescription>{row.datum.owner}</GanttLabelDescription>
              </>}
          </GanttLabels>
          <GanttAxis position="top" />
          <GanttToday />
          <GanttWeekends />
          <GanttGrid />
          <GanttDeadline date={day(25)} label="Launch" />
          <GanttDependencies />
          <GanttBars
    fill={barFill}
    segmentLabel={(_, row) => row.progress === 1 ? <Check aria-hidden="true" className="size-3.5" /> : void 0}
    startLabel={false}
  />
          <GanttAxis position="bottom" />
          <GanttTooltip />
          {fx.effect === "shader" ? <ShaderReveal blend="normal" effect={fx.shader} /> : null}
        </GanttChart>
      </div>
      <DemoOptionsPanel>
        <ChartEffectOptions state={fx} />
        <DemoOptionSelect
    label="State"
    onValueChange={(value) => setStatus(value)}
    options={STATUS_OPTIONS}
    value={status}
  />
      </DemoOptionsPanel>
    </div>;
};
var stdin_default = GanttChartDemo;
export {
  GanttChartDemo,
  stdin_default as default
};
