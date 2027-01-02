import React, { useEffect, useRef } from 'react';

const MAX_PARTICLES = 1200;
const INTRO_SECONDS = 1.2;
const SHAPES = { dot: 0, square: 1, streak: 2 };
const CELL = 16;
const MAX_COLS = 64;
const MAX_ROWS = 40;
const PRESSURE_STEPS = 10;

const VERTEX = `#version 300 es
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aAgent;
layout(location = 2) in vec4 aLook;
layout(location = 3) in vec2 aExtra;
uniform vec2 uView;
out vec2 vLocal;
out vec2 vHalf;
out float vAlpha;
out float vTint;
out float vSoft;
out float vShape;
void main() {
  vec2 dir = aAgent.zw;
  vec2 side = vec2(-dir.y, dir.x);
  vec2 extent = aLook.xy * 0.5;
  vec2 pad = extent + 1.0 + aExtra.x * 1.5;
  vec2 local = aCorner * pad;
  vec2 center = aAgent.xy - dir * (extent.x - extent.y);
  vec2 pos = center + dir * local.x + side * local.y;
  vLocal = local; vHalf = extent; vAlpha = aLook.z; vTint = aLook.w; vSoft = aExtra.x; vShape = aExtra.y;
  vec2 clip = pos / uView * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
uniform vec3 uColor;
uniform vec3 uAccent;
uniform float uRatio;
in vec2 vLocal;
in vec2 vHalf;
in float vAlpha;
in float vTint;
in float vSoft;
in float vShape;
out vec4 outColor;
void main() {
  float d;
  if (vShape > 0.5 && vShape < 1.5) {
    float corner = vHalf.y * 0.3;
    vec2 q = abs(vLocal) - vHalf + corner;
    d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - corner;
  } else {
    vec2 q = vLocal;
    q.x = max(abs(q.x) - (vHalf.x - vHalf.y), 0.0);
    d = length(q) - vHalf.y;
  }
  float edge = 0.6 / uRatio + vSoft;
  float cover = 1.0 - smoothstep(-edge, edge, d);
  float stretch = clamp(1.0 - vHalf.y / max(vHalf.x, 0.001), 0.0, 1.0);
  float head = clamp((vLocal.x + vHalf.x) / max(2.0 * vHalf.x, 0.001), 0.0, 1.0);
  cover *= mix(1.0, 0.12 + 0.88 * head * head, stretch);
  float alpha = cover * vAlpha;
  outColor = vec4(mix(uColor, uAccent, vTint) * alpha, alpha);
}`;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

const compile = (gl, type, source) => {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, source);
  gl.compileShader(sh);
  if (gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return sh;
  gl.deleteShader(sh);
  return null;
};

const link = gl => {
  const vs = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i);
    if (info) uniforms[info.name] = gl.getUniformLocation(program, info.name);
  }
  return { program, uniforms };
};

const random = seed => {
  let state = seed >>> 0 || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
};

const rectField = (x, y, hx, hy, r, out) => {
  const sx = x < 0 ? -1 : 1; const sy = y < 0 ? -1 : 1;
  const qx = Math.abs(x) - (hx - r); const qy = Math.abs(y) - (hy - r);
  if (qx > 0 && qy > 0) {
    const l = Math.hypot(qx, qy) || 1;
    out[0] = l - r; out[1] = (qx / l) * sx; out[2] = (qy / l) * sy;
  } else if (qx > qy) {
    out[0] = qx - r; out[1] = sx; out[2] = 0;
  } else {
    out[0] = qy - r; out[1] = 0; out[2] = sy;
  }
};

export default function RbSwarmCursor({
  count = 520,
  size = 2.6,
  shape = 'dot',
  color,
  accentColor = '#007AFF',
  spread = 78,
  speed = 1,
  swirl = 0.6,
  tail = 0.5,
  trail = 0.6,
  wander = 0.5,
  depth = 0.7,
  targets = 'a, button, [data-swarm-target]',
  idle = 'roam',
  clickEffect = 'burst',
  intro = true,
  enabled = true,
  lightMode = false,
  dpr,
  children,
  className = '',
  style,
  ...rest
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const wakeRef = useRef(null);
  const ink = lightMode ? '#171717' : '#FFFFFF';
  const settingsRef = useRef({});
  settingsRef.current = {
    count: Math.round(clamp(count, 1, MAX_PARTICLES)),
    size: clamp(size, 0.5, 16),
    shape: SHAPES[shape] ?? 0,
    color: color || ink,
    accentColor: accentColor || '#007AFF',
    spread: clamp(spread, 20, 400),
    speed: clamp(speed, 0, 4),
    swirl: clamp(swirl, 0, 1),
    tail: clamp(tail, 0, 1),
    trail: clamp(trail, 0, 3),
    wander: clamp(wander, 0, 2),
    depth: clamp(depth, 0, 1),
    targets,
    idle,
    clickEffect,
    intro,
    enabled,
    lightMode,
    dpr
  };

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
    if (!container || !canvas || !gl) return undefined;
    const shader = link(gl);
    if (!shader) return undefined;
    const u = shader.uniforms;

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const cornerBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cornerBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const agentData = new Float32Array(MAX_PARTICLES * 4);
    const lookData = new Float32Array(MAX_PARTICLES * 4);
    const extraData = new Float32Array(MAX_PARTICLES * 2);
    const instanced = (loc, width, data) => {
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, width, gl.FLOAT, false, 0, 0);
      gl.vertexAttribDivisor(loc, 1);
      return buf;
    };
    const agentBuffer = instanced(1, 4, agentData);
    const lookBuffer = instanced(2, 4, lookData);
    const extraBuffer = instanced(3, 2, extraData);
    gl.bindVertexArray(null);

    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const parse = value => {
      if (!probe) return [1, 1, 1];
      probe.clearRect(0, 0, 1, 1);
      probe.fillStyle = '#FFFFFF';
      probe.fillStyle = value;
      probe.fillRect(0, 0, 1, 1);
      const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
      return [r / 255, g / 255, b / 255];
    };

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const view = { width: 1, height: 1, ratio: 1 };
    const px = new Float32Array(MAX_PARTICLES);
    const py = new Float32Array(MAX_PARTICLES);
    const pz = new Float32Array(MAX_PARTICLES);
    const vx = new Float32Array(MAX_PARTICLES);
    const vy = new Float32Array(MAX_PARTICLES);
    const vz = new Float32Array(MAX_PARTICLES);
    const home = new Float32Array(MAX_PARTICLES);
    const heft = new Float32Array(MAX_PARTICLES);
    const bob = new Float32Array(MAX_PARTICLES);
    const bobRate = new Float32Array(MAX_PARTICLES);
    const grain = new Float32Array(MAX_PARTICLES);
    const glint = new Float32Array(MAX_PARTICLES);
    const order = new Int32Array(MAX_PARTICLES);
    const field = [0, 0, 0];
    let cols = 1; let rows = 1; let cell = CELL;
    let flowX = new Float32Array(1); let flowY = new Float32Array(1);
    let lastX = new Float32Array(1); let lastY = new Float32Array(1);
    let pressure = new Float32Array(1); let divergence = new Float32Array(1); let curl = new Float32Array(1);
    const pointer = { x: 0, y: 0, inside: false };
    const anchor = { x: 0, y: 0, lastX: 0, lastY: 0, moveX: 0, moveY: 0 };
    const ring = { active: false, x: 0, y: 0, hx: 0, hy: 0, corner: 0, spin: 1 };
    const burst = { age: 10 };
    const ping = { age: 10, x: 0, y: 0 };
    let hovered = null; let time = 0; let presence = 1;
    let introClock = settingsRef.current.intro && !reduce ? 0 : 1;
    let raf = 0; let last = 0; let visible = true; let seeded = false; let sorted = 0;

    const allocate = () => {
      const nextCols = clamp(Math.round(view.width / CELL), 8, MAX_COLS);
      const nextRows = clamp(Math.round(view.height / CELL), 8, MAX_ROWS);
      cell = Math.max(view.width / nextCols, view.height / nextRows);
      if (nextCols === cols && nextRows === rows) return;
      cols = nextCols; rows = nextRows;
      const total = cols * rows;
      flowX = new Float32Array(total); flowY = new Float32Array(total);
      lastX = new Float32Array(total); lastY = new Float32Array(total);
      pressure = new Float32Array(total); divergence = new Float32Array(total); curl = new Float32Array(total);
    };

    const sample = (values, x, y) => {
      let gx = x / cell - 0.5; let gy = y / cell - 0.5;
      gx = clamp(gx, 0, cols - 1.001); gy = clamp(gy, 0, rows - 1.001);
      const i = gx | 0; const j = gy | 0; const fx = gx - i; const fy = gy - j;
      const k = i + j * cols;
      return (values[k] * (1 - fx) + values[k + 1] * fx) * (1 - fy) + (values[k + cols] * (1 - fx) + values[k + cols + 1] * fx) * fy;
    };

    const walls = (values, axis) => {
      for (let j = 1; j < rows - 1; j++) {
        const l = j * cols; const r = l + cols - 1;
        values[l] = axis === 1 ? -values[l + 1] : values[l + 1];
        values[r] = axis === 1 ? -values[r - 1] : values[r - 1];
      }
      for (let i = 1; i < cols - 1; i++) {
        const b = i + (rows - 1) * cols;
        values[i] = axis === 2 ? -values[i + cols] : values[i + cols];
        values[b] = axis === 2 ? -values[b - cols] : values[b - cols];
      }
    };

    const stir = (s, dt, ease) => {
      const radius = s.spread; const reach = radius * 2.2;
      const i0 = Math.max(1, Math.floor((anchor.x - reach) / cell));
      const i1 = Math.min(cols - 2, Math.ceil((anchor.x + reach) / cell));
      const j0 = Math.max(1, Math.floor((anchor.y - reach) / cell));
      const j1 = Math.min(rows - 2, Math.ceil((anchor.y + reach) / cell));
      const inv = 1 / (radius * radius * 0.55);
      const grab = (1 - Math.exp(-dt * 20)) * clamp(Math.hypot(anchor.moveX, anchor.moveY) / 240, 0, 1) * presence;
      const whirl = ring.active ? 0 : radius * (0.5 + 4 * (1 - ease)) * (0.35 + 0.65 * s.speed);
      const churn = s.wander * radius * 14 * (0.4 + 0.6 * s.speed);
      const fk = 1.4 / radius; const ft = time * 0.75 * (0.4 + 0.6 * s.speed);
      for (let j = j0; j <= j1; j++) {
        for (let i = i0; i <= i1; i++) {
          const k = i + j * cols;
          const x = (i + 0.5) * cell; const y = (j + 0.5) * cell;
          const rx = x - anchor.x; const ry = y - anchor.y;
          const d2 = rx * rx + ry * ry; const w = Math.exp(-d2 * inv);
          if (w < 0.003) continue;
          const d = Math.sqrt(d2) + 0.001;
          flowX[k] += (anchor.moveX - flowX[k]) * w * grab;
          flowY[k] += (anchor.moveY - flowY[k]) * w * grab;
          const reachOut = Math.min(1, d / (radius * 0.45));
          flowX[k] += (-ry / d) * whirl * reachOut * w * dt;
          flowY[k] += (rx / d) * whirl * reachOut * w * dt;
          flowX[k] += (-Math.sin(x * fk + ft) * Math.sin(y * fk * 1.1 - ft * 0.8) * 1.1) * churn * w * dt;
          flowY[k] += (-(Math.cos(x * fk + ft) * Math.cos(y * fk * 1.1 - ft * 0.8))) * churn * w * dt;
        }
      }
      if (!ring.active) return;
      const band = Math.max(4, radius * 0.16); const margin = band + 24;
      const circulate = 230 * (0.4 + 0.6 * s.speed) * ring.spin;
      const rate = 1 - Math.exp(-dt * 6);
      for (let j = Math.max(1, Math.floor((ring.y - ring.hy - margin) / cell)); j <= Math.min(rows - 2, Math.ceil((ring.y + ring.hy + margin) / cell)); j++) {
        for (let i = Math.max(1, Math.floor((ring.x - ring.hx - margin) / cell)); i <= Math.min(cols - 2, Math.ceil((ring.x + ring.hx + margin) / cell)); i++) {
          const k = i + j * cols;
          rectField((i + 0.5) * cell - ring.x, (j + 0.5) * cell - ring.y, ring.hx, ring.hy, ring.corner, field);
          const off = field[0] - (5 + band * 0.5);
          const w = Math.exp(-(off * off) / (margin * margin * 0.35));
          if (w < 0.01) continue;
          flowX[k] += (-field[2] * circulate - flowX[k]) * w * rate;
          flowY[k] += (field[1] * circulate - flowY[k]) * w * rate;
        }
      }
    };

    const flow = (s, dt) => {
      const total = cols * rows;
      for (let j = 1; j < rows - 1; j++) {
        for (let i = 1; i < cols - 1; i++) {
          const k = i + j * cols;
          curl[k] = (flowY[k + 1] - flowY[k - 1] - flowX[k + cols] + flowX[k - cols]) * (0.5 / cell);
        }
      }
      const confine = s.swirl * cell * 9;
      for (let j = 2; j < rows - 2; j++) {
        for (let i = 2; i < cols - 2; i++) {
          const k = i + j * cols;
          const gx = Math.abs(curl[k + 1]) - Math.abs(curl[k - 1]);
          const gy = Math.abs(curl[k + cols]) - Math.abs(curl[k - cols]);
          const len = Math.hypot(gx, gy) + 1e-5;
          flowX[k] += (gy / len) * curl[k] * confine * dt;
          flowY[k] -= (gx / len) * curl[k] * confine * dt;
        }
      }
      lastX.set(flowX); lastY.set(flowY);
      const back = dt / cell;
      const fade = Math.exp(-dt / (0.35 + 1.5 * s.swirl));
      for (let j = 1; j < rows - 1; j++) {
        for (let i = 1; i < cols - 1; i++) {
          const k = i + j * cols;
          const x = clamp(i - back * lastX[k], 0.5, cols - 1.5);
          const y = clamp(j - back * lastY[k], 0.5, rows - 1.5);
          const i0 = x | 0; const j0 = y | 0; const fx = x - i0; const fy = y - j0; const a = i0 + j0 * cols;
          flowX[k] = ((lastX[a] * (1 - fx) + lastX[a + 1] * fx) * (1 - fy) + (lastX[a + cols] * (1 - fx) + lastX[a + cols + 1] * fx) * fy) * fade;
          flowY[k] = ((lastY[a] * (1 - fx) + lastY[a + 1] * fx) * (1 - fy) + (lastY[a + cols] * (1 - fx) + lastY[a + cols + 1] * fx) * fy) * fade;
        }
      }
      walls(flowX, 1); walls(flowY, 2);
      const h2 = cell * cell;
      for (let j = 1; j < rows - 1; j++) {
        for (let i = 1; i < cols - 1; i++) {
          const k = i + j * cols;
          divergence[k] = (flowX[k + 1] - flowX[k - 1] + flowY[k + cols] - flowY[k - cols]) * (0.5 / cell);
        }
      }
      pressure.fill(0, 0, total);
      for (let step = 0; step < PRESSURE_STEPS; step++) {
        for (let j = 1; j < rows - 1; j++) {
          for (let i = 1; i < cols - 1; i++) {
            const k = i + j * cols;
            pressure[k] = (pressure[k - 1] + pressure[k + 1] + pressure[k - cols] + pressure[k + cols] - h2 * divergence[k]) * 0.25;
          }
        }
      }
      for (let j = 1; j < rows - 1; j++) {
        for (let i = 1; i < cols - 1; i++) {
          const k = i + j * cols;
          flowX[k] -= (pressure[k + 1] - pressure[k - 1]) * (0.5 / cell);
          flowY[k] -= (pressure[k + cols] - pressure[k - cols]) * (0.5 / cell);
        }
      }
      walls(flowX, 1); walls(flowY, 2);
    };

    const move = (s, dt, ease) => {
      const n = s.count; const radius = s.spread;
      const loose = 1 - 0.6 * s.tail;
      const gather = 12 * loose * (0.2 + 0.8 * ease);
      const pull = 30 * loose * (0.2 + 0.8 * ease);
      const band = Math.max(4, radius * 0.16);
      const w = view.width; const h = view.height;
      for (let i = 0; i < n; i++) {
        const x = px[i]; const y = py[i];
        const k = 10 * (1 - 0.6 * s.tail * heft[i]);
        let ax = (sample(flowX, x, y) - vx[i]) * k;
        let ay = (sample(flowY, x, y) - vy[i]) * k;
        if (ring.active) {
          rectField(x - ring.x, y - ring.y, ring.hx, ring.hy, ring.corner, field);
          const e = field[0] - (5 + band * home[i] * home[i]);
          const hold = e > 0 ? 70 : 140;
          ax -= field[1] * e * hold; ay -= field[2] * e * hold;
        } else {
          const dx = anchor.x - x; const dy = anchor.y - y;
          const d = Math.hypot(dx, dy) + 0.001;
          const over = Math.max(0, d - radius);
          ax += (dx / d) * (d * gather + over * pull);
          ay += (dy / d) * (d * gather + over * pull);
        }
        if (introClock >= 1) {
          if (x < 8) ax += (8 - x) * 30; else if (x > w - 8) ax -= (x - w + 8) * 30;
          if (y < 8) ay += (8 - y) * 30; else if (y > h - 8) ay -= (y - h + 8) * 30;
        }
        const lift = Math.sin(time * bobRate[i] + bob[i]) * radius * (ring.active ? 0.15 : 0.55);
        const az = (lift - pz[i]) * 36 - vz[i] * 9;
        vx[i] += ax * dt; vy[i] += ay * dt; vz[i] += az * dt;
        px[i] += vx[i] * dt; py[i] += vy[i] * dt; pz[i] += vz[i] * dt;
      }
    };

    const seed = () => {
      const rand = random(7);
      for (let i = 0; i < MAX_PARTICLES; i++) {
        home[i] = 0.08 + 0.92 * Math.sqrt(rand());
        heft[i] = rand() * rand();
        bob[i] = rand() * Math.PI * 2;
        bobRate[i] = 0.5 + rand() * 1.1;
        grain[i] = 0.55 + rand() * 0.9;
        glint[i] = rand() * 100;
      }
      seeded = true;
    };

    const place = gathered => {
      const s = settingsRef.current; const rand = random(11);
      const reachOut = Math.hypot(view.width, view.height) * 0.5;
      for (let i = 0; i < MAX_PARTICLES; i++) {
        const a = rand() * Math.PI * 2;
        const r = gathered ? home[i] * s.spread : (0.35 + 0.65 * Math.sqrt(rand())) * reachOut;
        px[i] = anchor.x + Math.cos(a) * r;
        py[i] = anchor.y + Math.sin(a) * r;
        pz[i] = Math.sin(bob[i]) * s.spread * 0.55;
        vx[i] = 0; vy[i] = 0; vz[i] = 0;
      }
    };

    const updateAnchor = (s, dt) => {
      const w = view.width; const h = view.height;
      if (hovered && hovered.isConnected) {
        const box = hovered.getBoundingClientRect();
        const frameRect = container.getBoundingClientRect();
        ring.x = box.left - frameRect.left + box.width / 2;
        ring.y = box.top - frameRect.top + box.height / 2;
        ring.hx = box.width / 2; ring.hy = box.height / 2;
        ring.corner = Math.min(parseFloat(getComputedStyle(hovered).borderTopLeftRadius) || 0, ring.hx, ring.hy);
        ring.active = true;
      } else {
        ring.active = false;
      }
      let goal = 1;
      if (pointer.inside) { anchor.x = pointer.x; anchor.y = pointer.y; }
      else if (s.idle === 'gather') { anchor.x = w * 0.5; anchor.y = h * 0.5; }
      else if (s.idle === 'hide') { goal = 0; }
      else {
        anchor.x = w * (0.5 + 0.28 * Math.sin(time * 0.41) + 0.06 * Math.sin(time * 0.93 + 1.7));
        anchor.y = h * (0.5 + 0.22 * Math.sin(time * 0.59 + 0.8) + 0.05 * Math.sin(time * 1.1));
      }
      if (dt > 0) {
        const moveX = clamp((anchor.x - anchor.lastX) / dt, -4000, 4000);
        const moveY = clamp((anchor.y - anchor.lastY) / dt, -4000, 4000);
        const blend = 1 - Math.exp(-dt * 30);
        anchor.moveX += (moveX - anchor.moveX) * blend;
        anchor.moveY += (moveY - anchor.moveY) * blend;
      }
      anchor.lastX = anchor.x; anchor.lastY = anchor.y;
      presence += (goal - presence) * (1 - Math.exp(-dt / 0.25));
    };

    const draw = () => {
      const s = settingsRef.current; const n = s.count;
      const fade = introClock * introClock * (3 - 2 * introClock) * presence;
      const zr = Math.max(s.spread * 0.55, 10);
      if (sorted !== n) { for (let a = 0; a < n; a++) order[a] = a; sorted = n; }
      const flash = burst.age < 1.2 ? Math.exp(-burst.age / 0.3) : 0;
      const front = ping.age * 520;
      for (let a = 0; a < n; a++) {
        const i = order[a];
        const near = clamp(pz[i] / zr, -1, 1);
        const scale = 1 + s.depth * 0.6 * near;
        const body = s.size * grain[i] * scale;
        const soft = s.depth * s.size * (s.lightMode ? 0.35 : 1.2) * Math.pow(Math.abs(near), 1.6);
        const flat = Math.hypot(vx[i], vy[i]);
        const dx = flat > 0.001 ? vx[i] / flat : 1;
        const dy = flat > 0.001 ? vy[i] / flat : 0;
        let wave = 0;
        if (ping.age < 1.6) {
          const offset = (Math.hypot(px[i] - ping.x, py[i] - ping.y) - front) / 40;
          wave = Math.exp(-offset * offset) * (1 - ping.age / 1.6);
        }
        const tint = Math.max(clamp((flat - 260) / 700, 0, 1), flash, wave);
        const width = body * (1 + wave * 0.8);
        let length = width + Math.min(flat * s.trail * 0.02, body * 14);
        if (s.shape === 2) length = width * 2.6 + Math.min(flat * s.trail * 0.03, body * 18);
        const twinkle = 0.86 + 0.14 * Math.sin(time * 3.1 + glint[i]);
        const dim = 1 - s.depth * 0.45 * Math.max(0, -near);
        const o = a * 4;
        agentData[o] = px[i]; agentData[o + 1] = py[i]; agentData[o + 2] = dx; agentData[o + 3] = dy;
        lookData[o] = length; lookData[o + 1] = width;
        lookData[o + 2] = clamp(0.95 * dim * (body / (body + soft)) * twinkle * (1 + wave * 0.4), 0, 1) * fade;
        lookData[o + 3] = tint;
        extraData[a * 2] = soft; extraData[a * 2 + 1] = s.shape;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      if (!s.enabled || !n) return;
      gl.useProgram(shader.program);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, agentBuffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, agentData, 0, n * 4);
      gl.bindBuffer(gl.ARRAY_BUFFER, lookBuffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, lookData, 0, n * 4);
      gl.bindBuffer(gl.ARRAY_BUFFER, extraBuffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, extraData, 0, n * 2);
      gl.uniform2f(u.uView, view.width, view.height);
      gl.uniform3fv(u.uColor, parse(s.color));
      gl.uniform3fv(u.uAccent, parse(s.accentColor));
      gl.uniform1f(u.uRatio, view.ratio);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
      gl.bindVertexArray(null);
    };

    const resize = () => {
      const s = settingsRef.current;
      view.width = Math.max(1, container.clientWidth);
      view.height = Math.max(1, container.clientHeight);
      view.ratio = Math.min(s.dpr || window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(view.width * view.ratio));
      canvas.height = Math.max(1, Math.round(view.height * view.ratio));
      allocate();
      if (!seeded) {
        seed(); updateAnchor(s, 0);
        if (reduce) { anchor.x = view.width / 2; anchor.y = view.height / 2; }
        anchor.lastX = anchor.x; anchor.lastY = anchor.y;
        place(introClock >= 1);
      }
      draw(); wake();
    };

    const findTarget = () => {
      const s = settingsRef.current;
      if (!s.targets || !pointer.inside) return null;
      const rect = container.getBoundingClientRect();
      const el = document.elementFromPoint(rect.left + pointer.x, rect.top + pointer.y);
      if (!el || !container.contains(el)) return null;
      try {
        const match = el.closest(s.targets);
        return match && container.contains(match) ? match : null;
      } catch {
        return null;
      }
    };

    const frame = now => {
      raf = 0;
      if (!visible || document.hidden) return;
      const s = settingsRef.current;
      const dt = last ? clamp((now - last) / 1000, 0.001, 1 / 30) : 1 / 60;
      last = now;
      if (!s.enabled || reduce) { draw(); return; }
      time += dt; burst.age += dt; ping.age += dt;
      if (introClock < 1) introClock = Math.min(1, introClock + dt / INTRO_SECONDS);
      const ease = introClock * introClock * (3 - 2 * introClock);
      hovered = findTarget();
      updateAnchor(s, dt);
      stir(s, dt, ease);
      flow(s, dt);
      move(s, dt / 2, ease);
      move(s, dt / 2, ease);
      draw();
      raf = requestAnimationFrame(frame);
    };

    function wake() {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
    }

    const onMove = e => {
      const r = container.getBoundingClientRect();
      const x = e.clientX - r.left; const y = e.clientY - r.top;
      pointer.x = x; pointer.y = y;
      pointer.inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
    };
    const onDown = e => {
      const s = settingsRef.current;
      const r = container.getBoundingClientRect();
      const x = e.clientX - r.left; const y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height || !s.enabled || reduce || s.clickEffect === 'none') return;
      const reachOut = s.spread * 2.2;
      if (s.clickEffect === 'pulse') { ping.x = x; ping.y = y; ping.age = 0; }
      else burst.age = 0;
      const kick = s.clickEffect === 'pulse' ? 160 : 760;
      for (let i = 0; i < s.count; i++) {
        const dx = px[i] - x; const dy = py[i] - y; const d = Math.hypot(dx, dy) || 1;
        if (d > reachOut) continue;
        const k = (1 - d / reachOut) * kick * (0.6 + 0.4 * grain[i]);
        vx[i] += (dx / d) * k; vy[i] += (dy / d) * k;
      }
    };
    const onLeave = () => { pointer.inside = false; };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    const io = new IntersectionObserver(entries => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) { last = 0; wake(); }
    });
    io.observe(container);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    resize();
    wakeRef.current = wake;

    return () => {
      cancelAnimationFrame(raf); wakeRef.current = null;
      ro.disconnect(); io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      gl.deleteBuffer(cornerBuffer); gl.deleteBuffer(agentBuffer);
      gl.deleteBuffer(lookBuffer); gl.deleteBuffer(extraBuffer);
      gl.deleteVertexArray(vao); gl.deleteProgram(shader.program);
    };
  }, []);

  useEffect(() => { wakeRef.current?.(); });

  return (
    <div
      ref={containerRef}
      className={['relative h-full w-full overflow-hidden', className].filter(Boolean).join(' ')}
      style={style}
      {...rest}
    >
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 block h-full w-full" aria-hidden="true" />
      {children ? <div className="relative h-full w-full">{children}</div> : null}
    </div>
  );
}
