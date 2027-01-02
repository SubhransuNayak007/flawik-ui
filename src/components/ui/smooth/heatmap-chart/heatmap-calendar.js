function getHeatmapLevel(value, thresholds) {
  if (value === null || value === void 0 || !Number.isFinite(value) || value <= 0) {
    return 0;
  }
  let level = 1;
  thresholds.forEach((threshold, i) => {
    if (value >= threshold) {
      level = i + 2;
    }
  });
  return level;
}
function evenHeatmapThresholds(max, levels) {
  const count = Math.max(1, Math.round(levels));
  if (!(max > 0)) {
    return Array.from({ length: count - 1 }, (_, i) => i + 1);
  }
  return Array.from({ length: count - 1 }, (_, i) => max * (i + 1) / count);
}
function heatmapCalendarRow(date, weekStartDay = 0) {
  return (date.getDay() - weekStartDay + 7) % 7;
}
function buildHeatmapCalendar(days, options = {}) {
  const weekStartDay = options.weekStartDay ?? 0;
  const sorted = [...days].sort((a, b) => a.date.getTime() - b.date.getTime());
  if (!sorted.length) {
    return [];
  }
  const first = sorted[0].date;
  const start = new Date(
    first.getFullYear(),
    first.getMonth(),
    first.getDate() - heatmapCalendarRow(first, weekStartDay)
  );
  const columns = [];
  for (const day of sorted) {
    const dayStart = new Date(
      day.date.getFullYear(),
      day.date.getMonth(),
      day.date.getDate()
    );
    const week = Math.floor(
      Math.round((dayStart.getTime() - start.getTime()) / 864e5) / 7
    );
    while (columns.length <= week) {
      columns.push({ bin: columns.length, bins: [] });
    }
    columns[week].bins.push({
      bin: day.date.getDay(),
      count: day.value,
      date: day.date
    });
  }
  return columns;
}
function buildHeatmapRowOpacity(rows, opacity, rowCount = 7) {
  const match = typeof rows === "function" ? rows : (row) => rows.includes(row);
  return Array.from(
    { length: rowCount },
    (_, row) => match(row) ? opacity : 1
  );
}
function rowOpacityAt(rowOpacity, row) {
  if (rowOpacity === void 0) {
    return 1;
  }
  if (typeof rowOpacity === "number") {
    return rowOpacity;
  }
  return rowOpacity[row] ?? 1;
}
const HEATMAP_SEPARATOR_MARK = "heatmapSeparator";
export {
  HEATMAP_SEPARATOR_MARK,
  buildHeatmapCalendar,
  buildHeatmapRowOpacity,
  evenHeatmapThresholds,
  getHeatmapLevel,
  heatmapCalendarRow,
  rowOpacityAt
};
