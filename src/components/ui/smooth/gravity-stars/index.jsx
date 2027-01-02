import React from "react";
"use client";
import { cn } from "../../smooth-lib/utils";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
const MAX_DPR = 2;
const MS_PER_SECOND = 1e3;
const TAU = Math.PI * 2;
const DEFAULT_COUNT = 220;
const DEFAULT_STAR_SIZE = 1.5;
const DEFAULT_GRAVITY = 1;
const DEFAULT_DRAG = 0.03;
const DEFAULT_CONNECT_DISTANCE = 130;
const DEFAULT_TWINKLE = 0.55;
const DEFAULT_GLOW = 5.5;
const DEFAULT_SPEED = 1;
const DEFAULT_TINT = 0.5;
const DEFAULT_COLOR = "var(--color-foreground, oklch(0.93 0.004 265))";
const TINT_COOL = "oklch(0.92 0.028 255)";
const TINT_WARM = "oklch(0.92 0.055 75)";
const FALLBACK_BASE = [232, 233, 238];
const FALLBACK_COOL = [221, 233, 247];
const FALLBACK_WARM = [243, 226, 194];
const FALLBACK_PALETTE = {
  base: FALLBACK_BASE,
  cool: FALLBACK_COOL,
  warm: FALLBACK_WARM
};
const MAX_COUNT = 600;
const MIN_COUNT = 8;
const SMALL_VIEWPORT_WIDTH = 640;
const SMALL_VIEWPORT_RATIO = 0.6;
const POINTER_RANGE = 260;
const POINTER_ACCEL = 4e6;
const SOFTENING_SQ = 676;
const MAX_ACCEL = 5e3;
const MAX_SPEED = 1200;
const SWIRL = 0.85;
const DRIFT_SPEED = 12;
const MAX_DELTA = 0.05;
const REFERENCE_FPS = 60;
const MIN_GRID_CELL = 24;
const MAX_LINKS_PER_STAR = 8;
const DEPTH_BIAS = 1.7;
const NEAR_SIZE_GAIN = 1.9;
const FAR_SIZE_FLOOR = 0.42;
const NEAR_ALPHA_GAIN = 0.82;
const FAR_ALPHA_FLOOR = 0.18;
const NEAR_HALO_GAIN = 0.7;
const FAR_HALO_FLOOR = 0.6;
const NEAR_REACH_GAIN = 0.8;
const FAR_REACH_FLOOR = 0.6;
const NEAR_PULL_GAIN = 1;
const FAR_PULL_FLOOR = 0.35;
const MIN_VISIBLE_ALPHA = 0.01;
const LINE_LEVELS = 6;
const LINE_BASE_ALPHA = 0.3;
const LINE_MIN_WIDTH = 0.3;
const LINE_WIDTH_STEP = 0.12;
const LINE_CLOSENESS_CURVE = 1.5;
const LINE_DEPTH_FLOOR = 0.25;
const LINE_DEPTH_GAIN = 0.75;
const TWINKLE_RATE = 1.15;
const TWINKLE_RATE_SPREAD = 0.8;
const TWINKLE_DEPTH = 0.5;
const SIZE_JITTER = 0.5;
const SPRITE_PX = 128;
const SPRITE_LEVELS = 5;
const SEED = 987654321;
const LEHMER_MULTIPLIER = 16807;
const LEHMER_MODULUS = 2147483647;
const FORWARD_NEIGHBOURS = [1, 0, -1, 1, 0, 1, 1, 1];
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const mix = (from, to, amount) => from + (to - from) * amount;
const toCssColor = (input) => input.trim().startsWith("--") ? `var(${input.trim()})` : input.trim();
const resolveCssColors = (inputs, host) => {
  const probe = document.createElement("span");
  probe.style.display = "none";
  host.append(probe);
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const resolved = inputs.map((input, index) => {
    const fallback = index === 0 ? FALLBACK_BASE : FALLBACK_PALETTE[index === 1 ? "cool" : "warm"] ?? FALLBACK_BASE;
    if (!context) {
      return fallback;
    }
    probe.style.color = "";
    probe.style.color = toCssColor(input);
    const computed = window.getComputedStyle(probe).color;
    if (!computed) {
      return fallback;
    }
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = "#000000";
    context.fillStyle = computed;
    context.fillRect(0, 0, 1, 1);
    const { data } = context.getImageData(0, 0, 1, 1);
    return [data[0], data[1], data[2]];
  });
  probe.remove();
  return resolved;
};
const createRandom = (seed) => {
  let state = seed % LEHMER_MODULUS || 1;
  return () => {
    state = state * LEHMER_MULTIPLIER % LEHMER_MODULUS;
    return state / LEHMER_MODULUS;
  };
};
const paintSprite = (sprite, color) => {
  const context = sprite.getContext("2d");
  if (!context) {
    return;
  }
  const [r, g, b] = color;
  const center = SPRITE_PX / 2;
  context.clearRect(0, 0, SPRITE_PX, SPRITE_PX);
  const gradient = context.createRadialGradient(
    center,
    center,
    0,
    center,
    center,
    center
  );
  gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, 1)`);
  gradient.addColorStop(0.06, `rgba(${r}, ${g}, ${b}, 0.95)`);
  gradient.addColorStop(0.14, `rgba(${r}, ${g}, ${b}, 0.5)`);
  gradient.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, 0.16)`);
  gradient.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, 0.04)`);
  gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, SPRITE_PX, SPRITE_PX);
};
const paintSprites = (sprites, palette, tint) => {
  const last = Math.max(sprites.length - 1, 1);
  for (let level = 0; level < sprites.length; level++) {
    const ramp = level / last;
    const color = [
      Math.round(
        mix(palette.base[0], mix(palette.cool[0], palette.warm[0], ramp), tint)
      ),
      Math.round(
        mix(palette.base[1], mix(palette.cool[1], palette.warm[1], ramp), tint)
      ),
      Math.round(
        mix(palette.base[2], mix(palette.cool[2], palette.warm[2], ramp), tint)
      )
    ];
    paintSprite(sprites[level], color);
  }
};
const samePalette = (a, b) => a.base[0] === b.base[0] && a.base[1] === b.base[1] && a.base[2] === b.base[2] && a.cool[0] === b.cool[0] && a.warm[0] === b.warm[0];
const createStarController = (canvas) => {
  const context = canvas.getContext("2d");
  if (!context) {
    return null;
  }
  const sprites = [];
  for (let level = 0; level < SPRITE_LEVELS; level++) {
    const sprite = document.createElement("canvas");
    sprite.width = SPRITE_PX;
    sprite.height = SPRITE_PX;
    sprites.push(sprite);
  }
  const posX = new Float32Array(MAX_COUNT);
  const posY = new Float32Array(MAX_COUNT);
  const velX = new Float32Array(MAX_COUNT);
  const velY = new Float32Array(MAX_COUNT);
  const driftX = new Float32Array(MAX_COUNT);
  const driftY = new Float32Array(MAX_COUNT);
  const depth = new Float32Array(MAX_COUNT);
  const phase = new Float32Array(MAX_COUNT);
  const rate = new Float32Array(MAX_COUNT);
  const jitter = new Float32Array(MAX_COUNT);
  const seedX = new Float32Array(MAX_COUNT);
  const seedY = new Float32Array(MAX_COUNT);
  const tintLevel = new Uint8Array(MAX_COUNT);
  const random = createRandom(SEED);
  for (let i = 0; i < MAX_COUNT; i++) {
    seedX[i] = random();
    seedY[i] = random();
    const z = random() ** DEPTH_BIAS;
    depth[i] = z;
    phase[i] = random() * TAU;
    rate[i] = TWINKLE_RATE * (1 + (random() - 0.5) * TWINKLE_RATE_SPREAD);
    jitter[i] = 1 + (random() - 0.5) * SIZE_JITTER;
    const hue = (random() + random()) / 2;
    tintLevel[i] = Math.min(SPRITE_LEVELS - 1, Math.floor(hue * SPRITE_LEVELS));
    const angle = random() * TAU;
    const magnitude = DRIFT_SPEED * (0.15 + z);
    driftX[i] = Math.cos(angle) * magnitude;
    driftY[i] = Math.sin(angle) * magnitude;
  }
  const maxSegments = MAX_COUNT * MAX_LINKS_PER_STAR;
  const segments = new Float32Array(maxSegments * 4);
  const segmentLevel = new Uint8Array(maxSegments);
  let cellStart = new Int32Array(1);
  let cellCursor = new Int32Array(1);
  let cellItems = new Int32Array(MAX_COUNT);
  const startedAt = performance.now();
  let settings = {
    connect: true,
    connectDistance: DEFAULT_CONNECT_DISTANCE,
    count: DEFAULT_COUNT,
    drag: DEFAULT_DRAG,
    glow: DEFAULT_GLOW,
    gravity: DEFAULT_GRAVITY,
    palette: FALLBACK_PALETTE,
    speed: DEFAULT_SPEED,
    starSize: DEFAULT_STAR_SIZE,
    still: false,
    tint: DEFAULT_TINT,
    twinkle: DEFAULT_TWINKLE
  };
  paintSprites(sprites, settings.palette, settings.tint);
  let width = 1;
  let height = 1;
  let activeCount = 0;
  let seeded = false;
  let pointerX = 0;
  let pointerY = 0;
  let pointerActive = false;
  let lastFrameAt = startedAt;
  let frame = 0;
  let running = false;
  let destroyed = false;
  const effectiveCount = () => {
    const base = clamp(Math.round(settings.count), MIN_COUNT, MAX_COUNT);
    return width < SMALL_VIEWPORT_WIDTH ? Math.max(MIN_COUNT, Math.round(base * SMALL_VIEWPORT_RATIO)) : base;
  };
  const seedPositions = (next) => {
    for (let i = 0; i < next; i++) {
      posX[i] = seedX[i] * width;
      posY[i] = seedY[i] * height;
      velX[i] = 0;
      velY[i] = 0;
    }
    activeCount = next;
    seeded = true;
  };
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    const previousWidth = width;
    const previousHeight = height;
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    const pixelWidth = Math.max(1, Math.round(width * dpr));
    const pixelHeight = Math.max(1, Math.round(height * dpr));
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    const next = effectiveCount();
    if (!seeded || next !== activeCount) {
      seedPositions(next);
      return;
    }
    const scaleX = width / previousWidth;
    const scaleY = height / previousHeight;
    for (let i = 0; i < activeCount; i++) {
      posX[i] *= scaleX;
      posY[i] *= scaleY;
    }
  };
  const gridGeometry = () => {
    const cell = Math.max(settings.connectDistance, MIN_GRID_CELL);
    return {
      cell,
      cols: Math.max(1, Math.ceil(width / cell)),
      rows: Math.max(1, Math.ceil(height / cell))
    };
  };
  const sortIntoGrid = (cell, cols, rows) => {
    const total = cols * rows;
    if (cellStart.length < total + 1) {
      cellStart = new Int32Array(total + 1);
      cellCursor = new Int32Array(total + 1);
    }
    cellStart.fill(0, 0, total + 1);
    if (cellItems.length < activeCount) {
      cellItems = new Int32Array(activeCount);
    }
    for (let i = 0; i < activeCount; i++) {
      const col = clamp(Math.floor(posX[i] / cell), 0, cols - 1);
      const row = clamp(Math.floor(posY[i] / cell), 0, rows - 1);
      cellStart[row * cols + col + 1]++;
    }
    for (let c = 0; c < total; c++) {
      cellStart[c + 1] += cellStart[c];
      cellCursor[c] = cellStart[c];
    }
    for (let i = 0; i < activeCount; i++) {
      const col = clamp(Math.floor(posX[i] / cell), 0, cols - 1);
      const row = clamp(Math.floor(posY[i] / cell), 0, rows - 1);
      const index = row * cols + col;
      cellItems[cellCursor[index]] = i;
      cellCursor[index]++;
    }
  };
  const applyPointer = (i, out) => {
    const z = depth[i];
    const reach = POINTER_RANGE * (FAR_REACH_FLOOR + z * NEAR_REACH_GAIN);
    const dx = pointerX - posX[i];
    const dy = pointerY - posY[i];
    const distanceSq = dx * dx + dy * dy;
    if (distanceSq > reach * reach) {
      return;
    }
    const distance = Math.sqrt(distanceSq);
    const softened = Math.sqrt(distanceSq + SOFTENING_SQ);
    const fade = 1 - distance / reach;
    const pull = FAR_PULL_FLOOR + z * NEAR_PULL_GAIN;
    const strength = Math.min(
      settings.gravity * POINTER_ACCEL * pull / (softened * softened),
      MAX_ACCEL
    ) * fade * fade;
    const nx = dx / softened;
    const ny = dy / softened;
    out[0] += nx * strength - ny * strength * SWIRL;
    out[1] += ny * strength + nx * strength * SWIRL;
  };
  const accel = new Float32Array(2);
  const step = (delta) => {
    const damping = (1 - settings.drag) ** (delta * REFERENCE_FPS);
    const { speed } = settings;
    for (let i = 0; i < activeCount; i++) {
      accel[0] = 0;
      accel[1] = 0;
      if (pointerActive) {
        applyPointer(i, accel);
      }
      let vx = (velX[i] + accel[0] * delta) * damping;
      let vy = (velY[i] + accel[1] * delta) * damping;
      const speedSq = vx * vx + vy * vy;
      if (speedSq > MAX_SPEED * MAX_SPEED) {
        const scale = MAX_SPEED / Math.sqrt(speedSq);
        vx *= scale;
        vy *= scale;
      }
      velX[i] = vx;
      velY[i] = vy;
      posX[i] += (vx + driftX[i] * speed) * delta;
      posY[i] += (vy + driftY[i] * speed) * delta;
      if (posX[i] < 0) {
        posX[i] += width;
      } else if (posX[i] > width) {
        posX[i] -= width;
      }
      if (posY[i] < 0) {
        posY[i] += height;
      } else if (posY[i] > height) {
        posY[i] -= height;
      }
    }
  };
  const buildSegments = (cols, rows) => {
    const limit = settings.connectDistance * settings.connectDistance;
    let segmentTotal = 0;
    const consider = (a, b) => {
      if (segmentTotal >= maxSegments) {
        return;
      }
      const dx = posX[a] - posX[b];
      const dy = posY[a] - posY[b];
      const d2 = dx * dx + dy * dy;
      if (d2 > limit || d2 === 0) {
        return;
      }
      const closeness = (1 - Math.sqrt(d2) / settings.connectDistance) ** LINE_CLOSENESS_CURVE;
      const depthWeight = LINE_DEPTH_FLOOR + (depth[a] + depth[b]) / 2 * LINE_DEPTH_GAIN;
      const level = Math.min(
        LINE_LEVELS - 1,
        Math.floor(closeness * depthWeight * LINE_LEVELS)
      );
      const offset = segmentTotal * 4;
      segments[offset] = posX[a];
      segments[offset + 1] = posY[a];
      segments[offset + 2] = posX[b];
      segments[offset + 3] = posY[b];
      segmentLevel[segmentTotal] = level;
      segmentTotal++;
    };
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const index = row * cols + col;
        const start = cellStart[index];
        const end = cellStart[index + 1];
        for (let a = start; a < end; a++) {
          const i = cellItems[a];
          for (let b = a + 1; b < end; b++) {
            consider(i, cellItems[b]);
          }
          for (let n = 0; n < FORWARD_NEIGHBOURS.length; n += 2) {
            const nc = col + FORWARD_NEIGHBOURS[n];
            const nr = row + FORWARD_NEIGHBOURS[n + 1];
            if (nc < 0 || nc >= cols || nr >= rows) {
              continue;
            }
            const nIndex = nr * cols + nc;
            const nStart = cellStart[nIndex];
            const nEnd = cellStart[nIndex + 1];
            for (let b = nStart; b < nEnd; b++) {
              consider(i, cellItems[b]);
            }
          }
        }
      }
    }
    return segmentTotal;
  };
  const drawLinks = (segmentTotal) => {
    const [r, g, b] = settings.palette.base;
    for (let level = 0; level < LINE_LEVELS; level++) {
      const alpha = LINE_BASE_ALPHA * (level + 1) / LINE_LEVELS;
      context.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
      context.lineWidth = LINE_MIN_WIDTH + level * LINE_WIDTH_STEP;
      context.beginPath();
      let drew = false;
      for (let s = 0; s < segmentTotal; s++) {
        if (segmentLevel[s] !== level) {
          continue;
        }
        const offset = s * 4;
        context.moveTo(segments[offset], segments[offset + 1]);
        context.lineTo(segments[offset + 2], segments[offset + 3]);
        drew = true;
      }
      if (drew) {
        context.stroke();
      }
    }
  };
  const drawStars = () => {
    const elapsed = (performance.now() - startedAt) / MS_PER_SECOND;
    const { glow, starSize, still, twinkle } = settings;
    for (let i = 0; i < activeCount; i++) {
      const z = depth[i];
      const wave = still ? Math.sin(phase[i]) : Math.sin(elapsed * rate[i] + phase[i]);
      const brightness = (FAR_ALPHA_FLOOR + z * NEAR_ALPHA_GAIN) * (1 - twinkle * TWINKLE_DEPTH * (1 - wave));
      const alpha = clamp(brightness, 0, 1);
      if (alpha <= MIN_VISIBLE_ALPHA) {
        continue;
      }
      const core = starSize * (FAR_SIZE_FLOOR + z * NEAR_SIZE_GAIN) * jitter[i];
      const halo = core * glow * (FAR_HALO_FLOOR + z * NEAR_HALO_GAIN);
      context.globalAlpha = alpha;
      context.drawImage(
        sprites[tintLevel[i]],
        posX[i] - halo,
        posY[i] - halo,
        halo * 2,
        halo * 2
      );
    }
    context.globalAlpha = 1;
  };
  const draw = (segmentTotal) => {
    context.clearRect(0, 0, width, height);
    if (settings.connect && segmentTotal > 0) {
      drawLinks(segmentTotal);
    }
    drawStars();
  };
  const renderStatic = () => {
    const { cell, cols, rows } = gridGeometry();
    sortIntoGrid(cell, cols, rows);
    const segmentTotal = settings.connect ? buildSegments(cols, rows) : 0;
    draw(segmentTotal);
  };
  const tick = () => {
    if (destroyed || !running) {
      return;
    }
    const now = performance.now();
    const delta = Math.min((now - lastFrameAt) / MS_PER_SECOND, MAX_DELTA);
    lastFrameAt = now;
    step(delta);
    let segmentTotal = 0;
    if (settings.connect) {
      const { cell, cols, rows } = gridGeometry();
      sortIntoGrid(cell, cols, rows);
      segmentTotal = buildSegments(cols, rows);
    }
    draw(segmentTotal);
    frame = requestAnimationFrame(tick);
  };
  resize();
  return {
    destroy: () => {
      destroyed = true;
      running = false;
      cancelAnimationFrame(frame);
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      canvas.width = 0;
      canvas.height = 0;
      for (const sprite of sprites) {
        sprite.width = 0;
        sprite.height = 0;
      }
    },
    render: () => {
      resize();
      renderStatic();
    },
    resize: () => {
      resize();
      if (!running) {
        renderStatic();
      }
    },
    setPointer: (x, y, active) => {
      pointerX = x;
      pointerY = y;
      pointerActive = active;
    },
    setRunning: (next) => {
      if (destroyed || running === next) {
        return;
      }
      running = next;
      if (next) {
        lastFrameAt = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
      }
    },
    setSettings: (next) => {
      const changedCount = next.count !== settings.count;
      const changedSprites = next.tint !== settings.tint || !samePalette(next.palette, settings.palette);
      settings = next;
      if (changedSprites) {
        paintSprites(sprites, next.palette, next.tint);
      }
      if (changedCount) {
        seedPositions(effectiveCount());
      }
    }
  };
};
import { useLightStage } from "../../smooth-lib/light-stage";
import { FALLBACK } from "./fallback";
const orbit = `
vec3 paint(vec2 uv){
 vec2 p=(uv-.5)*size/min(size.x,size.y);
 p=mat2(.95,-.31,.31,.95)*p;
 float r=length(p);
 float a=atan(p.y,p.x);
 float t=time*.12;
 float cloud=terrain(p*4.+vec2(3.+pointer.x,t*.11));
 vec3 sky=vec3(.018,.021,.063)+vec3(.12,.12,.33)*pow(cloud,3.);
 // The back half of the disk bends over the dark core.
 float bend=.255*(1.+pointer.y*.23)*exp(-p.x*p.x*16.);
 float y=p.y-bend*(smoothstep(-.09,.1,p.y)*1.31-.31);
 float dust=terrain(vec2(p.x*3.+t,y*75.));
 float width=.021+.075*abs(p.x);
 float glow=exp(-abs(y)/width)*(.31+dust*dust*2.7);
 glow*=exp(-abs(p.x)*2.65);
 float rim=abs(r-.185);
 glow+=.39*exp(-rim*24.)+.93*exp(-rim*320.);
 glow+=.4*smoothstep(.12,.28,r)*exp(-abs(y)*8.)*cloud;
 glow*=smoothstep(.179,.186,r);
 glow*=1.+.26*sin(a-t);
 vec3 hot=mix(vec3(.31,.36,1.),vec3(1.,.51,.24),smoothstep(-.45,.13,p.x));
 return sky*smoothstep(.179,.186,r)+hot*glow*1.55+vec3(1.,.87,.71)*pow(glow,3.);
}`;
function DustLane({ paused, speed }) {
  const reduced = useReducedMotion();
  const canvas = useLightStage(orbit, {
    amount: 1,
    grain: 0.11,
    interactive: true,
    paused,
    reduced: Boolean(reduced),
    speed
  });
  return <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-center bg-cover"
    style={{ backgroundImage: `url(${FALLBACK})` }}
  >
      <canvas ref={canvas} className="size-full opacity-0" />
    </div>;
}
const GravityStars = ({
  nebula = false,
  children,
  className,
  color = DEFAULT_COLOR,
  connect = true,
  connectDistance = DEFAULT_CONNECT_DISTANCE,
  count = DEFAULT_COUNT,
  drag = DEFAULT_DRAG,
  glow = DEFAULT_GLOW,
  gravity = DEFAULT_GRAVITY,
  paused = false,
  speed = DEFAULT_SPEED,
  starSize = DEFAULT_STAR_SIZE,
  tint = DEFAULT_TINT,
  twinkle = DEFAULT_TWINKLE
}) => {
  const shouldReduceMotion = useReducedMotion();
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const controllerRef = useRef(null);
  const [isSupported, setIsSupported] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const [palette, setPalette] = useState(FALLBACK_PALETTE);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }
    const [base, cool, warm] = resolveCssColors(
      [color, TINT_COOL, TINT_WARM],
      host
    );
    setPalette({
      base: base ?? FALLBACK_BASE,
      cool: cool ?? FALLBACK_COOL,
      warm: warm ?? FALLBACK_WARM
    });
  }, [color]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const controller = createStarController(canvas);
    controllerRef.current = controller;
    setIsSupported(controller !== null);
    if (!controller) {
      return;
    }
    const observer = new ResizeObserver(() => controller.resize());
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      controller.destroy();
      controllerRef.current = null;
    };
  }, []);
  useEffect(() => {
    const host = hostRef.current;
    if (!(host && isSupported)) {
      return;
    }
    let isOnScreen = true;
    const sync = () => {
      setIsActive(isOnScreen && document.visibilityState === "visible");
    };
    const observer = new IntersectionObserver((entries) => {
      isOnScreen = entries.some((entry) => entry.isIntersecting);
      sync();
    });
    observer.observe(host);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [isSupported]);
  useEffect(() => {
    const controller = controllerRef.current;
    if (!controller) {
      return;
    }
    controller.setSettings({
      connect,
      connectDistance: Math.max(connectDistance, 1),
      count: clamp(Math.round(count), MIN_COUNT, MAX_COUNT),
      drag: clamp(drag, 0, 1),
      glow: Math.max(glow, 1),
      gravity: Math.max(gravity, 0),
      palette,
      speed: Math.max(speed, 0),
      starSize: Math.max(starSize, 0.2),
      still: shouldReduceMotion === true,
      tint: clamp(tint, 0, 1),
      twinkle: clamp(twinkle, 0, 1)
    });
    controller.render();
  }, [
    connect,
    connectDistance,
    count,
    drag,
    glow,
    gravity,
    palette,
    shouldReduceMotion,
    speed,
    starSize,
    tint,
    twinkle
  ]);
  useEffect(() => {
    const controller = controllerRef.current;
    if (!controller) {
      return;
    }
    const shouldRun = isActive && !paused && !shouldReduceMotion;
    controller.setRunning(shouldRun);
    if (!shouldRun) {
      controller.render();
    }
  }, [isActive, paused, shouldReduceMotion]);
  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!(host && canvas) || shouldReduceMotion) {
      return;
    }
    const handleMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      controllerRef.current?.setPointer(
        event.clientX - rect.left,
        event.clientY - rect.top,
        true
      );
    };
    const handleLeave = () => {
      controllerRef.current?.setPointer(0, 0, false);
    };
    host.addEventListener("pointermove", handleMove, { passive: true });
    host.addEventListener("pointerleave", handleLeave);
    host.addEventListener("pointercancel", handleLeave);
    return () => {
      host.removeEventListener("pointermove", handleMove);
      host.removeEventListener("pointerleave", handleLeave);
      host.removeEventListener("pointercancel", handleLeave);
    };
  }, [shouldReduceMotion]);
  const fallbackColor = toCssColor(color);
  return <div
    className={cn("relative isolate overflow-hidden", className)}
    ref={hostRef}
  >
      {nebula ? <DustLane paused={paused} speed={speed} /> : null}
      {isSupported ? <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0"
  >
          <canvas
    className="h-full w-full"
    style={nebula ? {
      maskImage: "radial-gradient(circle closest-side,transparent 34%,black 39%)"
    } : void 0}
    ref={canvasRef}
  />
        </div> : <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 opacity-60"
    style={{
      backgroundImage: [
        `radial-gradient(circle at 30% 30%, ${fallbackColor} 0px, transparent 1.5px)`,
        `radial-gradient(circle at 70% 65%, ${fallbackColor} 0px, transparent 1px)`
      ].join(", "),
      backgroundSize: "96px 96px, 53px 53px"
    }}
  />}
      <div className="relative z-10 h-full">{children}</div>
    </div>;
};
var stdin_default = GravityStars;
export {
  stdin_default as default
};
