function numericX(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.getTime();
  }
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }
  return null;
}
function smallestXStep(data, xDataKey) {
  const values = [
    ...new Set(
      data.map((row) => numericX(row[xDataKey])).filter((v) => v !== null)
    )
  ].sort((a, b) => a - b);
  if (values.length < 2) {
    return null;
  }
  let step = Number.POSITIVE_INFINITY;
  for (let i = 1; i < values.length; i += 1) {
    step = Math.min(step, values[i] - values[i - 1]);
  }
  return Number.isFinite(step) && step > 0 ? step : null;
}
function insetXDomain(data, xDataKey, fraction) {
  const step = smallestXStep(data, xDataKey);
  if (step === null || fraction <= 0) {
    return;
  }
  const numbers = data.map((row) => numericX(row[xDataKey])).filter((v) => v !== null);
  const lo = Math.min(...numbers) - step * fraction;
  const hi = Math.max(...numbers) + step * fraction;
  const isDate = data.some((row) => row[xDataKey] instanceof Date);
  return isDate ? [new Date(lo), new Date(hi)] : [lo, hi];
}
function hasContinuousX(data, xDataKey) {
  const first = data.find(
    (row) => row[xDataKey] !== null && row[xDataKey] !== void 0
  )?.[xDataKey];
  return first instanceof Date || typeof first === "number";
}
export {
  hasContinuousX,
  insetXDomain,
  smallestXStep
};
