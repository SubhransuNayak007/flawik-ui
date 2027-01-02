import React from "react";
"use client";
import {
  ChartGrid,
  ChartTooltip,
  ChartXAxis,
  ChartYAxis
} from "./smooth/chart";
import LineChart from "./smooth/line-chart";
import ParticleLine from "./smooth/particle-line";
import { useMemo, useState } from "react";
import {
  DemoOptionButton,
  DemoOptionSelect,
  DemoOptionsPanel
} from "./smooth-examples/demo-options";
const MONTHS = 12;
const EFFECT_OPTIONS = [
  { label: "Assemble", value: "assemble" },
  { label: "Comet", value: "comet" },
  { label: "Stardust", value: "stardust" }
];
const TRANSITION_OPTIONS = [
  { label: "Shatter", value: "shatter" },
  { label: "Dissolve", value: "dissolve" },
  { label: "Flow", value: "flow" },
  { label: "Vortex", value: "vortex" }
];
const buildRows = (seed) => Array.from({ length: MONTHS }, (_, month) => {
  const growth = 1.2 + month * (0.21 + seed % 3 * 0.03);
  const wobble = Math.sin((month + 1) * 1.3 + seed * 2.1) * 0.12;
  return {
    arr: Math.round((growth + wobble) * 1e6),
    month: new Date(2026, month, 1)
  };
});
const ParticleLineDemo = () => {
  const [seed, setSeed] = useState(0);
  const [replay, setReplay] = useState(0);
  const [effect, setEffect] = useState("assemble");
  const [mode, setMode] = useState("shatter");
  const data = useMemo(() => buildRows(seed), [seed]);
  return <div className="relative grid min-h-[var(--demo-stage-height,26rem)] w-full place-items-center px-4 py-10">
      <div className="w-full max-w-2xl">
        <LineChart
    aria-label="Annual recurring revenue, 2026"
    aspectRatio="16 / 9"
    data={data}
    key={`${effect}-${replay}`}
    summary="Annual recurring revenue grows from about 1.2 million dollars in January to over 3.5 million in December."
    valueFormat={{
      compact: true,
      currency: "USD",
      maximumFractionDigits: 1,
      style: "currency"
    }}
    xFormat={{ month: "short" }}
  >
          <ChartGrid />
          <ParticleLine
    colors={["chart-1", "chart-2"]}
    dataKey="arr"
    effect={effect}
    name="ARR"
    transition={{ mode }}
  />
          <ChartXAxis />
          <ChartYAxis />
          <ChartTooltip />
        </LineChart>
      </div>
      <DemoOptionsPanel>
        <DemoOptionSelect
    label="Reveal"
    onValueChange={(value) => setEffect(value)}
    options={EFFECT_OPTIONS}
    value={effect}
  />
        <DemoOptionSelect
    label="Transition"
    onValueChange={(value) => setMode(value)}
    options={TRANSITION_OPTIONS}
    value={mode}
  />
        <DemoOptionButton onClick={() => setSeed((value) => value + 1)}>
          New data
        </DemoOptionButton>
        <DemoOptionButton onClick={() => setReplay((value) => value + 1)}>
          Replay reveal
        </DemoOptionButton>
      </DemoOptionsPanel>
    </div>;
};
var stdin_default = ParticleLineDemo;
export {
  ParticleLineDemo,
  stdin_default as default
};
