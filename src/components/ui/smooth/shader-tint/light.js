const HEX = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i;
function hexToRgb(hex) {
  const match = HEX.exec(hex);
  if (!match) {
    return [0, 0, 0];
  }
  return [1, 2, 3].map(
    (index) => Number.parseInt(match[index] ?? "0", 16) / 255
  );
}
function approach(current, target, deltaSeconds, rate) {
  return target + (current - target) * Math.exp(-rate * deltaSeconds);
}
function easeColors(current, target, deltaSeconds, rate) {
  for (const [stop, color] of current.entries()) {
    const goal = target[stop];
    if (!goal) {
      continue;
    }
    for (let channel = 0; channel < 3; channel += 1) {
      color[channel] = approach(
        color[channel] ?? 0,
        goal[channel] ?? 0,
        deltaSeconds,
        rate
      );
    }
  }
}
function stepIndex(index, by, count) {
  if (count <= 0) {
    return 0;
  }
  return ((index + by) % count + count) % count;
}
export {
  approach,
  easeColors,
  hexToRgb,
  stepIndex
};
