"use client";
import * as React from "react";
import { useChartMessages } from "./chart-a11y";
function useChartFamilyMessages(defaults) {
  const chart = useChartMessages();
  return React.useMemo(() => {
    const out = { ...defaults };
    for (const key of Object.keys(defaults)) {
      const value = chart[key];
      if (value !== void 0 && typeof value === typeof out[key]) {
        out[key] = value;
      }
    }
    return out;
  }, [chart, defaults]);
}
export {
  useChartFamilyMessages
};
