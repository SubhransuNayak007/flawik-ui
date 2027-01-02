import {
  curveBasis,
  curveCardinal,
  curveCatmullRom,
  curveLinear,
  curveMonotoneX,
  curveMonotoneY,
  curveNatural,
  curveStep,
  curveStepAfter,
  curveStepBefore
} from "d3-shape";
const CURVES = {
  basis: curveBasis,
  cardinal: curveCardinal,
  catmullRom: curveCatmullRom,
  linear: curveLinear,
  monotone: curveMonotoneX,
  monotoneY: curveMonotoneY,
  natural: curveNatural,
  step: curveStep,
  stepAfter: curveStepAfter,
  stepBefore: curveStepBefore
};
function resolveCurve(curve) {
  if (!curve) {
    return curveMonotoneX;
  }
  if (typeof curve === "function") {
    return curve;
  }
  return CURVES[curve] ?? curveMonotoneX;
}
export {
  resolveCurve
};
