"use client";
import * as React from "react";
const PieContext = React.createContext(null);
const PieProvider = PieContext.Provider;
function usePie() {
  const value = React.useContext(PieContext);
  if (!value) {
    throw new Error("usePie must be used inside PieChart.");
  }
  return value;
}
function groupPieData(data, maxSlices = 5, otherLabel = "Other") {
  const rows = Array.isArray(data) ? data : [];
  const limit = Math.max(2, Math.floor(maxSlices));
  if (rows.length <= limit) {
    return [...rows];
  }
  const keep = new Set(
    rows.map((row, index) => ({
      index,
      value: Math.max(0, Number(row.value) || 0)
    })).sort((a, b) => b.value - a.value).slice(0, limit - 1).map((entry) => entry.index)
  );
  const kept = rows.filter((_, index) => keep.has(index));
  const rest = rows.filter((_, index) => !keep.has(index));
  const other = rest.reduce(
    (sum, row) => sum + Math.max(0, Number(row.value) || 0),
    0
  );
  return [
    ...kept,
    { color: "comparison", isOther: true, label: otherLabel, value: other }
  ];
}
export {
  PieProvider,
  groupPieData,
  usePie
};
