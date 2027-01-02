"use client";
import { useChartFamilyMessages } from "../chart";
import { useMemo } from "react";
const barChartMessages = {
  boxMax: "Max",
  boxMedian: "Median",
  boxMin: "Min",
  boxOutliers: "Outliers",
  boxQ1: "Q1",
  boxQ3: "Q3",
  waterfallChange: "Change",
  waterfallDecrease: "Decrease",
  waterfallIncrease: "Increase",
  waterfallTotal: "Total"
};
function useBarChartMessages(overrides) {
  const fromChart = useChartFamilyMessages(barChartMessages);
  return useMemo(
    () => overrides ? { ...fromChart, ...overrides } : fromChart,
    [fromChart, overrides]
  );
}
export {
  barChartMessages,
  useBarChartMessages
};
