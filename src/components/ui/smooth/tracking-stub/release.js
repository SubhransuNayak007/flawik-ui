import { detachDistance, peel } from "./peel";
const STOPPED = { x: 0, y: 0 };
const cubicOut = (p) => 1 - (1 - p) ** 3;
function releaseVelocity(samples, now) {
  const recent = samples.filter(({ time }) => now - time <= 100);
  const [a] = recent;
  const b = recent.at(-1);
  if (!(a && b) || now - b.time > 60 || b.time - a.time < 8) {
    return STOPPED;
  }
  const span = b.time - a.time;
  const x = (b.point.x - a.point.x) / span;
  const y = (b.point.y - a.point.y) / span;
  const speed = Math.hypot(x, y);
  if (speed < 0.06) {
    return STOPPED;
  }
  const clamp = Math.min(1, 0.75 / speed);
  return { x: x * clamp, y: y * clamp };
}
function sheetRelease(delta, velocity, held) {
  const length = Math.hypot(delta.x, delta.y) || 1;
  const axis = { x: delta.x / length, y: delta.y / length };
  const along = (distance) => ({
    x: axis.x * distance,
    y: axis.y * distance
  });
  const end = Math.max(detachDistance(axis) + 0.25, length);
  const remaining = end - length;
  const anchor = along(end);
  const loose = held ?? { anchor, paper: peel(anchor).flap };
  const origin = held ? delta : anchor;
  const speed = Math.hypot(velocity.x, velocity.y);
  const feed = held ? 0 : remaining * 1.5;
  const flight = held ? Math.min(440, 300 + 190 * speed) : 280;
  return {
    duration: feed + flight,
    frame(t) {
      const elapsed = t * (feed + flight);
      if (elapsed < feed) {
        return { delta: along(length + elapsed / 1.5), opacity: 1 };
      }
      const p = (elapsed - feed) / flight;
      const carry = cubicOut(p);
      const opacity = 1 - p ** 1.6;
      if (!held) {
        return { delta: along(end + 120 * carry), loose, opacity };
      }
      return {
        delta: {
          x: origin.x + velocity.x * flight / 3 * carry,
          y: origin.y + velocity.y * flight / 3 * carry + 72 * p * p
        },
        loose,
        opacity
      };
    }
  };
}
export {
  releaseVelocity,
  sheetRelease
};
