import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const MAX_DPR = 2;
const MAX_COLORS = 6;
const MAX_BANDS = 8;
const MIN_BANDS = 1;
const MS_PER_SECOND = 1000;
const GRAIN_SHORTHAND = 0.6;
const GRAIN_SEED_CYCLE = 977;
const RGB_MAX = 255;
const DEFAULT_BANDS = 4;
const DEFAULT_SPEED = 1;
const DEFAULT_BLUR = 0.5;
const DEFAULT_INTENSITY = 1;

const DEFAULT_COLORS = [
  'var(--neutral-500)',
  'var(--component-accent)',
  'var(--neutral-700)',
];

const FALLBACK_COLORS = [
  [0.45, 0.45, 0.45],
  [0, 0.478, 1],
  [0.25, 0.25, 0.25],
];

const VERTEX_SHADER = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform float uBands;
uniform float uSpeed;
uniform float uBlur;
uniform float uIntensity;
uniform float uDirection;
uniform float uGrain;
uniform float uSeed;
uniform float uPixel;
uniform int uColorCount;
uniform vec3 uColors[6];

const int MAX_BANDS = 8;

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float grainHash(vec2 p, float seed) {
  return fract(sin(dot(p, vec2(12.9898, 78.233)) + seed * 1.6180339) * 43758.5453123);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm2(vec2 p) {
  float value = vnoise(p) * 0.5 + vnoise(p * 2.07 + 9.31) * 0.25;
  return value * 1.3333333;
}

vec3 bandColor(int index) {
  int count = max(uColorCount, 1);
  int slot = index - (index / count) * count;
  return uColors[slot];
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float y = mix(uv.y, 1. - uv.y, uDirection);
  float t = uTime * uSpeed * .28;
  vec3 radiance = vec3(0.);
  for (int i = 0; i < MAX_BANDS; i++) {
    float k = float(i);
    if (k >= uBands) break;
    float x = (uv.x - .5) * clamp(uRes.x / uRes.y, .72, 2.) / (1. + y * .67) + k * .57;
    float a = 6.2 * x + t + k;
    float lip = .22 + .126 * k + .126 * sin(a) + .045 * sin(a * 2.3 - t) + .065 * fbm2(vec2(x * 7., t));
    float d = y - lip;
    float ray = fbm2(vec2(x * 125. + t * 2., k + t * .63));
    float cloud = fbm2(vec2(x * 8. - t, y * 1.3 + k));
    float veil = smoothstep(-.012 - .08 * uBlur, .02, d) * exp(-max(d, 0.) * 6.);
    float beam = exp(-abs(d) * mix(180., 40., uBlur));
    vec3 tint = mix(bandColor(i), bandColor(i + 1), smoothstep(.0, .28, d));
    radiance += (tint * (veil * (.29 + ray * ray * 2.) + .5 * beam) + beam * .14) * pow(cloud, 2.) * 4.;
  }
  radiance *= uIntensity * 1.55 / sqrt(max(1., uBands));
  vec3 accum = 1. - exp(-radiance);
  float alpha = max(max(accum.r, accum.g), accum.b);
  if (uGrain > 0.0) {
    vec2 cell = floor(gl_FragCoord.xy / max(uPixel, 1.0));
    float g = grainHash(cell, uSeed) + grainHash(cell + vec2(41.7, 17.3), uSeed + 7.31) - 1.0;
    float amp = uGrain * 0.42;
    accum *= 1.0 + g * amp * 1.10;
    float bright = max(g, 0.0) * amp * 0.48;
    float dark = max(-g, 0.0) * amp * 0.34;
    accum += vec3(bright);
    alpha = clamp(alpha + bright + dark, 0.0, 1.0);
  }
  fragColor = vec4(max(accum, vec3(0.0)), alpha);
}`;

const QUAD = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);
const cx = (...args) => args.filter(Boolean).join(' ');
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const toCssColor = (input) =>
  input.trim().startsWith('--') ? `var(${input.trim()})` : input.trim();

const resolveGrain = (noise) => {
  if (typeof noise === 'boolean') return noise ? GRAIN_SHORTHAND : 0;
  return clamp(noise, 0, 1);
};

const resolveCssColors = (inputs, host) => {
  const probe = document.createElement('span');
  probe.style.display = 'none';
  host.append(probe);
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext('2d', { willReadFrequently: true });

  const resolved = inputs.map((input, index) => {
    const fallback = FALLBACK_COLORS[index % FALLBACK_COLORS.length];
    if (!context) return fallback;
    probe.style.color = '';
    probe.style.color = toCssColor(input);
    const computed = window.getComputedStyle(probe).color;
    if (!computed) return fallback;
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = '#000000';
    context.fillStyle = computed;
    context.fillRect(0, 0, 1, 1);
    const { data } = context.getImageData(0, 0, 1, 1);
    return [data[0] / RGB_MAX, data[1] / RGB_MAX, data[2] / RGB_MAX];
  });

  probe.remove();
  return resolved;
};

const compileShader = (gl, type, source) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

const createAuroraController = (canvas) => {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
  });
  if (!gl) return null;

  const vertex = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!(vertex && fragment && program)) return null;

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, QUAD, gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'aPosition');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const uRes = gl.getUniformLocation(program, 'uRes');
  const uTime = gl.getUniformLocation(program, 'uTime');
  const uBands = gl.getUniformLocation(program, 'uBands');
  const uSpeed = gl.getUniformLocation(program, 'uSpeed');
  const uBlur = gl.getUniformLocation(program, 'uBlur');
  const uIntensity = gl.getUniformLocation(program, 'uIntensity');
  const uDirection = gl.getUniformLocation(program, 'uDirection');
  const uGrain = gl.getUniformLocation(program, 'uGrain');
  const uSeed = gl.getUniformLocation(program, 'uSeed');
  const uPixel = gl.getUniformLocation(program, 'uPixel');
  const uColorCount = gl.getUniformLocation(program, 'uColorCount');
  const uColors = gl.getUniformLocation(program, 'uColors');

  const palette = new Float32Array(MAX_COLORS * 3);
  let elapsed = 0;
  let previous = 0;
  let settings = {
    bands: DEFAULT_BANDS,
    blur: DEFAULT_BLUR,
    colors: FALLBACK_COLORS,
    direction: 0,
    grain: 0,
    intensity: DEFAULT_INTENSITY,
    speed: DEFAULT_SPEED,
  };
  let colorCount = FALLBACK_COLORS.length;
  let pixelRatio = 1;
  let grainSeed = 0;
  let frame = 0;
  let running = false;
  let destroyed = false;

  const applyPalette = () => {
    colorCount = clamp(settings.colors.length, 1, MAX_COLORS);
    for (let i = 0; i < colorCount; i++) {
      const rgb = settings.colors[i] ?? FALLBACK_COLORS[0];
      palette[i * 3] = rgb[0];
      palette[i * 3 + 1] = rgb[1];
      palette[i * 3 + 2] = rgb[2];
    }
  };
  applyPalette();

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    pixelRatio = dpr;
    const width = Math.max(1, Math.round(rect.width * dpr));
    const height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  };

  const draw = () => {
    if (destroyed) return;
    grainSeed = (grainSeed + 1) % GRAIN_SEED_CYCLE;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, elapsed);
    gl.uniform1f(uBands, settings.bands);
    gl.uniform1f(uSpeed, settings.speed);
    gl.uniform1f(uBlur, settings.blur);
    gl.uniform1f(uIntensity, settings.intensity);
    gl.uniform1f(uDirection, settings.direction);
    gl.uniform1f(uGrain, settings.grain);
    gl.uniform1f(uSeed, grainSeed);
    gl.uniform1f(uPixel, pixelRatio);
    gl.uniform1i(uColorCount, colorCount);
    gl.uniform3fv(uColors, palette);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const tick = () => {
    if (destroyed || !running) return;
    const now = performance.now();
    elapsed += Math.min(0.08, (now - previous) / MS_PER_SECOND);
    previous = now;
    draw();
    frame = requestAnimationFrame(tick);
  };

  resize();

  return {
    destroy: () => {
      destroyed = true;
      running = false;
      cancelAnimationFrame(frame);
      if (buffer) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
    render: () => {
      resize();
      draw();
    },
    resize: () => {
      resize();
      if (!running) draw();
    },
    setRunning: (next) => {
      if (destroyed || running === next) return;
      running = next;
      if (next) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
      }
    },
    setSettings: (next) => {
      settings = next;
      applyPalette();
    },
  };
};

/**
 * SmoothAuroraCurtain — WebGL2 flowing ribbon curtain in monochrome and blue accent.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAuroraCurtain({
  bands = DEFAULT_BANDS,
  blur = DEFAULT_BLUR,
  children,
  className,
  colors = DEFAULT_COLORS,
  direction = 'up',
  intensity = DEFAULT_INTENSITY,
  noise = 0,
  paused = false,
  speed = DEFAULT_SPEED,
}) {
  const shouldReduceMotion = useReducedMotion();
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const controllerRef = useRef(null);
  const [isSupported, setIsSupported] = useState(true);
  const [isActive, setIsActive] = useState(false);
  const [resolvedColors, setResolvedColors] = useState(FALLBACK_COLORS);

  const colorKey = colors.join('|');
  const grain = resolveGrain(noise);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    setResolvedColors(resolveCssColors(colorKey.split('|'), host));
  }, [colorKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const controller = createAuroraController(canvas);
    controllerRef.current = controller;
    setIsSupported(controller !== null);
    if (!controller) return;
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
    if (!(host && isSupported)) return;
    let isOnScreen = true;
    const sync = () => {
      setIsActive(isOnScreen && document.visibilityState === 'visible');
    };
    const observer = new IntersectionObserver((entries) => {
      isOnScreen = entries.some((entry) => entry.isIntersecting);
      sync();
    });
    observer.observe(host);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [isSupported]);

  useEffect(() => {
    const controller = controllerRef.current;
    if (!controller) return;
    controller.setSettings({
      bands: clamp(Math.round(bands), MIN_BANDS, MAX_BANDS),
      blur: clamp(blur, 0, 1),
      colors: resolvedColors,
      direction: direction === 'down' ? 1 : 0,
      grain,
      intensity: clamp(intensity, 0, 1),
      speed: Math.max(speed, 0),
    });
    controller.render();
  }, [bands, blur, direction, grain, intensity, resolvedColors, speed]);

  useEffect(() => {
    const controller = controllerRef.current;
    if (!controller) return;
    const shouldRun = isActive && !paused && !shouldReduceMotion;
    controller.setRunning(shouldRun);
    if (!shouldRun) controller.render();
  }, [isActive, paused, shouldReduceMotion]);

  const fallbackBackground = colors
    .map((color, index) => {
      const x = 14 + index * (72 / Math.max(colors.length, 1));
      const y = direction === 'up' ? 108 : -8;
      return `radial-gradient(58% 96% at ${x}% ${y}%, ${toCssColor(color)} 0%, transparent 68%)`;
    })
    .join(', ');

  return (
    <div
      className={cx('relative isolate overflow-hidden', className)}
      ref={hostRef}
    >
      {isSupported ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <canvas className="h-full w-full" ref={canvasRef} />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 blur-2xl"
          style={{ backgroundImage: fallbackBackground }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
