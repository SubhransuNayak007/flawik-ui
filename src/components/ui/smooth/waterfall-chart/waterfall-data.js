import { toFiniteNumber } from "../bar-chart";
function waterfallData(rows, options = {}) {
  const { valueKey = "value", totalKey = "total", colors = {} } = options;
  const roles = {
    decrease: colors.decrease ?? "negative",
    increase: colors.increase ?? "positive",
    total: colors.total ?? "chart-1"
  };
  let running = 0;
  return rows.map((row) => {
    const value = toFiniteNumber(row[valueKey]);
    if (row[totalKey]) {
      if (value !== null) {
        running = value;
      }
      return {
        ...row,
        waterfallColor: roles.total,
        waterfallEnd: running,
        waterfallKind: "total",
        waterfallStart: 0
      };
    }
    const change = value ?? 0;
    const start = running;
    running += change;
    const kind = change < 0 ? "decrease" : "increase";
    return {
      ...row,
      waterfallColor: roles[kind],
      waterfallEnd: running,
      waterfallKind: kind,
      waterfallStart: start
    };
  });
}
export {
  waterfallData
};
