const WIDTH = 420;
const HEIGHT = 222;
const FLOOR = 196;
const FIRST = 6;
const SPAN = 24;
const HALF_LIFE = 5;
function contribution(dose, hour) {
  const age = hour - dose.hour;
  if (age <= 0) {
    return 0;
  }
  return dose.amount * (1 - Math.exp(-age * 3.8)) * 2 ** (-age / HALF_LIFE);
}
const totalAt = (doses, hour) => doses.reduce((v, dose) => v + contribution(dose, hour), 0);
const xFor = (hour) => (hour - FIRST) * WIDTH / SPAN;
function getRelief(doses) {
  const amount = (at) => totalAt(doses, at);
  const crest = Array.from({ length: 193 }, (_, i) => FIRST + i / 8).reduce(
    (best, at) => amount(at) > amount(best) ? at : best,
    FIRST
  );
  const peak = Math.max(50, amount(crest));
  const yFor = (v) => FLOOR - v / peak * 157;
  const tones = Array.from({ length: 11 }, () => "");
  const accents = doses.map(() => Array.from({ length: 4 }, () => ""));
  for (let x = 1.5; x < WIDTH; x += 3) {
    const at = FIRST + x * SPAN / WIDTH;
    const value = amount(at);
    const yTop = yFor(value);
    const slope = Math.max(
      0,
      (amount(at + 0.06) - amount(at - 0.06)) / peak * 18
    );
    const dose = doses.reduce(
      (last, item, i) => item.hour < at && item.hour > (doses[last]?.hour ?? Number.NEGATIVE_INFINITY) ? i : last,
      -1
    );
    const age = at - (doses[dose]?.hour ?? at + 99);
    for (let y = FLOOR - 2; y > yTop - 8; y -= 3) {
      const rim = Math.exp(-Math.max(0, y - yTop) / 30);
      const body = Math.max(0, 1 - (y - yTop) / Math.max(18, FLOOR - yTop));
      const noise = (Math.sin(x * 13.13 + y * 7.23) + 1) * 0.033;
      const front = Math.min(1, slope) * (0.5 + 0.5 * rim) * body;
      const cover = y >= yTop ? 1 : Math.max(0, 1 - (yTop - y) / 8) * 0.29;
      const light = cover * (0.022 + body * 0.19 + rim * 0.14 + noise + front * 0.78);
      const tone = Math.max(0, Math.min(10, Math.round(light * 11)));
      if (tone === 0) {
        continue;
      }
      const size = 0.8 + tone * 0.112;
      const cell = `M${x.toFixed(1)} ${y}h${size.toFixed(2)}v${size.toFixed(2)}h-${size.toFixed(2)}Z`;
      tones[tone] += cell;
      const ink = accents[dose];
      if (ink && age < 1.25 && cover > 0.5) {
        const glow = Math.max(
          0,
          Math.min(3, Math.round((front * 2.8 + rim * 0.4) * 4))
        );
        if (glow) {
          ink[glow] += cell;
        }
      }
    }
  }
  return { accents, amount, crest, tones, yFor };
}
export {
  FIRST,
  FLOOR,
  HALF_LIFE,
  HEIGHT,
  SPAN,
  WIDTH,
  contribution,
  getRelief,
  xFor
};
