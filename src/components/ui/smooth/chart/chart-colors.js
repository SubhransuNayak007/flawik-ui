const CHART_PALETTE = [
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
  "chart-6"
];
const ROLE_VARS = {
  "chart-1": "var(--color-chart-1)",
  "chart-2": "var(--color-chart-2)",
  "chart-3": "var(--color-chart-3)",
  "chart-4": "var(--color-chart-4)",
  "chart-5": "var(--color-chart-5)",
  "chart-6": "var(--color-chart-6)",
  comparison: "var(--color-muted-foreground)",
  foreground: "var(--color-foreground)",
  muted: "var(--color-muted)",
  negative: "var(--color-destructive)",
  positive: "var(--color-success)"
};
function isChartColor(value) {
  return typeof value === "string" && value in ROLE_VARS;
}
function paletteColor(index) {
  const size = CHART_PALETTE.length;
  return CHART_PALETTE[(index % size + size) % size];
}
function chartColorVar(color, index = 0) {
  if (color && isChartColor(color)) {
    return ROLE_VARS[color];
  }
  return ROLE_VARS[paletteColor(index)];
}
function chartColorAlpha(color, alpha, index = 0) {
  const percent = Math.round(Math.min(1, Math.max(0, alpha)) * 100);
  return `color-mix(in oklab, ${chartColorVar(color, index)} ${percent}%, transparent)`;
}
function sequentialColor(t, base = "chart-1") {
  const clamped = Math.min(1, Math.max(0, Number.isFinite(t) ? t : 0));
  const percent = Math.round(12 + clamped * 88);
  return `color-mix(in oklab, ${chartColorVar(base)} ${percent}%, var(--color-muted))`;
}
function divergingColor(t) {
  const clamped = Math.min(1, Math.max(-1, Number.isFinite(t) ? t : 0));
  const role = clamped < 0 ? "negative" : "positive";
  const percent = Math.round(Math.abs(clamped) * 100);
  return `color-mix(in oklab, ${chartColorVar(role)} ${percent}%, var(--color-muted))`;
}
const CHART_CHROME = {
  crosshair: "color-mix(in oklab, var(--color-foreground) 40%, transparent)",
  foreground: "var(--color-foreground)",
  grid: "var(--color-border)",
  label: "var(--color-muted-foreground)",
  surface: "var(--color-card)",
  track: "var(--color-muted)"
};
export {
  CHART_CHROME,
  CHART_PALETTE,
  chartColorAlpha,
  chartColorVar,
  divergingColor,
  isChartColor,
  paletteColor,
  sequentialColor
};
