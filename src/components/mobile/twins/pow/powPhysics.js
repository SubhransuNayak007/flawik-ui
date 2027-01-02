/**
 * Direct JavaScript port of EmergeTools/Pow (MIT) physics & math utilities:
 *  - Sources/Pow/Infrastructure/MathUtilities.swift
 *  - Sources/Pow/Infrastructure/Spring.swift
 *  - Sources/Pow/Infrastructure/SecondOrderDynamics.swift
 *  - Sources/Pow/Infrastructure/SeededRandomNumberGenerator.swift
 *  - Sources/Pow/Extensions/Animation+TimingCurves.swift
 *
 * Every constant and equation matches the upstream Swift implementation verbatim.
 */

export function clamp(min, value, max) {
  return Math.max(min, Math.min(value, max));
}

export function clamp01(value) {
  return clamp(0, value, 1);
}

export function rubberClamp(min, value, max, coefficient = 0.55) {
  const clamped = clamp(min, value, max);
  const delta = Math.abs(clamped - value);
  if (delta === 0) return value;
  const sign = clamped > value ? -1 : 1;
  const range = max - min;
  return clamped + sign * (1.0 - 1.0 / ((delta * coefficient) / range + 1.0)) * range;
}

export function mapRange(value, inMin, inMax, outMin, outMax) {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}

export function easeOut(t) {
  return Math.pow(t - 1, 3) + 1;
}

export function easeInCubic(t) {
  return t * t * t;
}

export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * Math.pow(t, 3) : (t - 1) * Math.pow(2 * t - 2, 2) + 1;
}

/**
 * Exact cubic bezier arrays from Sources/Pow/Extensions/Animation+TimingCurves.swift
 */
export const POW_CURVES = {
  anticipate: [0.33, 0, 0.66, -0.55],
  overshoot: [0.33, 1.55, 0.66, 1],
  anticipateOvershoot: [0.66, -0.55, 0.33, 1.6],
  easeInExponential: [0.95, 0.05, 0.795, 0.035],
  easeOutExponential: [0.19, 1, 0.22, 1],
  easeInOutExponential: [1, 0, 0, 1],
};

/**
 * Exact port of Sources/Pow/Infrastructure/Spring.swift
 */
export class PowSpring {
  constructor(zeta, stiffness, mass = 1.0) {
    this.zeta = zeta;
    this.stiffness = stiffness;
    this.mass = mass;
  }

  get response() {
    return (2 * Math.PI) / Math.sqrt(this.stiffness * this.mass);
  }

  get dampingCoefficient() {
    return (4 * Math.PI * this.zeta * this.mass) / this.response;
  }

  get criticalDampingCoefficient() {
    return 2 * Math.sqrt(this.stiffness * this.mass) * this.zeta;
  }

  get delta() {
    return this.criticalDampingCoefficient / (2 * this.mass);
  }

  get omega0() {
    return Math.sqrt(this.stiffness / this.mass);
  }

  get omega1() {
    return Math.sqrt(Math.max(0, this.omega0 * this.omega0 - this.delta * this.delta));
  }

  get omega2() {
    return Math.sqrt(Math.max(0, this.delta * this.delta - this.omega0 * this.omega0));
  }

  get period() {
    return 2 * Math.PI * Math.sqrt(this.stiffness / this.mass);
  }

  step(source, target, velocity, timestep) {
    const displacement = source - target;
    const springForce = displacement * -this.stiffness;
    const dampingForce = velocity * -this.dampingCoefficient;
    const acceleration = (springForce + dampingForce) / this.mass;
    const newVelocity = velocity + acceleration * timestep;
    const newValue = source + newVelocity * timestep;
    return [newValue, newVelocity];
  }

  valueAt(x0, v0, t) {
    if (x0 === 0 && v0 === 0) return 0;
    const unit = x0 === 0 ? Math.sign(v0) : Math.sign(x0);
    const m = Math.abs(x0);
    const v = Math.abs(v0);
    let s;
    if (this.zeta < 1) {
      s = -Math.exp(-this.delta * t) * (m * Math.cos(this.omega1 * t) + ((this.delta * m + v) / this.omega1) * Math.sin(this.omega1 * t));
    } else if (this.zeta === 1) {
      s = -Math.exp(-this.delta * t) * (m + (this.delta * m + v) * t);
    } else {
      s = -Math.exp(-this.delta * t) * (m * Math.cosh(this.omega2 * t) + ((this.delta * m + v) / this.omega2) * Math.sinh(this.omega2 * t));
    }
    return x0 + unit * s;
  }

  peakTime(x0, v0) {
    if (x0 === 0 && v0 === 0) return 0;
    if (this.zeta >= 1) return 0;
    if (v0 === 0) return Math.PI / this.omega1;

    const m = Math.abs(x0);
    const v = Math.abs(v0);
    const { delta, omega1 } = this;
    const f = (t) =>
      (Math.exp(-delta * t) * (-omega1 * v * Math.cos(omega1 * t) + (v * delta + m * (omega1 * omega1 + delta * delta)) * Math.sin(omega1 * t))) / omega1;

    // Secant method matching Spring.swift
    let a = 0;
    let b = this.period / (Math.PI * this.stiffness);
    let xN = b;
    for (let i = 0; i < 24; i++) {
      const fb = f(b);
      const fa = f(a);
      if (Math.abs(fb - fa) < 1e-10) break;
      xN = b - (fb * (b - a)) / (fb - fa);
      a = b;
      b = xN;
      if (Math.abs(f(xN)) <= 0.01) break;
    }
    return clamp(0, xN, 3);
  }
}

/**
 * Exact port of Sources/Pow/Infrastructure/SecondOrderDynamics.swift
 */
export class PowSecondOrderDynamics {
  constructor(f = 1, zeta = 0.5, r = 2, x0 = 0) {
    this.k1 = zeta / (Math.PI * f);
    this.k2 = 1 / Math.pow(2 * Math.PI * f, 2);
    this.k3 = (r * zeta) / (2 * Math.PI * f);
    this.previousTarget = x0;
    this.value = x0;
    this.velocity = 0;
  }

  update(target, timestep) {
    if (timestep <= 0) return this.value;
    const xd = (target - this.previousTarget) / timestep;
    this.previousTarget = target;
    const stableK2 = Math.max(this.k2, 1.1 * ((timestep * timestep) / 4 + (timestep * this.k1) / 2));
    this.value = this.value + this.velocity * timestep;
    this.velocity = this.velocity + ((target + xd * this.k3 - this.value - this.velocity * this.k1) / stableK2) * timestep;
    return this.value;
  }
}

/**
 * Deterministic PRNG for particle layouts (matches SeededRandomNumberGenerator intent)
 */
export function makeSeededRng(seed = 42) {
  let s = Math.floor(Math.abs(seed) * 1000) % 2147483647 || 1337;
  return () => {
    s = (s * 48271) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
