import React from "react";
import { ChartBar } from "./ShadcnChart";

const data = [
  { label: "Mon", primary: 14, secondary: 8 },
  { label: "Tue", primary: 16, secondary: 10 },
  { label: "Wed", primary: 12, secondary: 7 },
  { label: "Thu", primary: 18, secondary: 12 },
  { label: "Fri", primary: 15, secondary: 9 },
];

const config = {
  primary: { label: "Naps (hrs)", color: "var(--component-accent-fill, #0071EB)" },
  secondary: { label: "Zoomies", color: "var(--border-strong, #D4D4D4)" },
};

export default function ShadcnChartShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <ChartBar data={data} config={config} />
      </div>
    </div>
  );
}
