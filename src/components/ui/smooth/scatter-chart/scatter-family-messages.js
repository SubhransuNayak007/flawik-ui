"use client";
import { useChartFamilyMessages } from "../chart";
import { useMemo } from "react";
const scatterFamilyMessages = {
  close: "Close",
  high: "High",
  liveLatest: (value) => `Latest value: ${value}`,
  livePause: "Pause live updates",
  livePlay: "Resume live updates",
  loss: "Loss",
  low: "Low",
  open: "Open",
  profit: "Profit",
  sparklinePoint: (position, total, value) => `Point ${position} of ${total}: ${value}`
};
function useScatterFamilyMessages(overrides) {
  const fromChart = useChartFamilyMessages(scatterFamilyMessages);
  return useMemo(
    () => overrides ? { ...fromChart, ...overrides } : fromChart,
    [fromChart, overrides]
  );
}
export {
  scatterFamilyMessages,
  useScatterFamilyMessages
};
