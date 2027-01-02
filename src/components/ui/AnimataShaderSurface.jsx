/**
 * AnimataShaderSurface — WebGL2 shader surface primitive for image and video effects.
 * Adapted from codse/animata (MIT).
 */
import {
  useEffect,
  useRef,
  useState
} from "react";
const cn = (...classes) => classes.filter(Boolean).join(" ");
const NO_UNIFORMS = {};
const NO_COLORS = {};
const USES_TIME = /\buTime\b/;
const USES_LOD = /\btextureLod\s*\(/;
const VAR_NAME = /var\(\s*(--[\w-]+)/g;
const MAX_DPR = 2;
const MAX_PIXELS = 2048 * 2048;
const VERTEX = `#version 300 es
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;
const PRELUDE = `#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform vec2 uRes;
uniform vec2 uImageRes;
uniform float uDpr;
uniform float uTime;
uniform float uMotion;
uniform float uIntro;
uniform vec4 uInk;
uniform vec4 uPaper;
uniform vec2 uPointer;
uniform vec2 uPointerPrev;
uniform vec2 uPointerVelocity;
uniform float uPointerStrength;
uniform highp sampler2D uState;
uniform vec2 uStateRes;
uniform float uStateLive;
uniform float uDelta;
uniform float uFrame;
out vec4 outColor;
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float inkAmount(vec3 c, float contrast) {
  float inkL = uInk.a > 0.0 ? luma(uInk.rgb / uInk.a) : 0.0;
  float paperL = uPaper.a > 0.0 ? luma(uPaper.rgb / uPaper.a) : 1.0 - step(0.5, inkL);
  float span = paperL - inkL;
  if (abs(span) < 0.05) span = inkL < 0.5 ? 1.0 : -1.0;
  float amount = (inkL + span - luma(c)) / span;
  return clamp((amount - 0.5) * contrast + 0.5, 0.0, 1.0);
}
vec2 imageUv(vec2 frag) {
  float surface = uRes.x / uRes.y;
  float image = uImageRes.x / uImageRes.y;
  vec2 scale = surface > image ? vec2(1.0, image / surface) : vec2(surface / image, 1.0);
  return (frag / uRes - 0.5) * scale + 0.5;
}
`;
const VERTEX_PRELUDE = PRELUDE.replace("out vec4 outColor;\n", "");
let renderer;
const surfaces = /* @__PURE__ */ new Set();
let clock = 0;
let frame = 0;
const ticks = /* @__PURE__ */ new Set();
function watchFrame(tick) {
  ticks.add(tick);
  if (!frame) frame = requestAnimationFrame(pump);
  return () => {
    ticks.delete(tick);
    if (!ticks.size && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}
function pump() {
  clock = performance.now() / 1e3;
  for (const tick of ticks) tick();
  frame = ticks.size ? requestAnimationFrame(pump) : 0;
}
let reduceMotion = false;
let motionQuery;
const motionWatchers = /* @__PURE__ */ new Set();
function prefersReducedMotion() {
  if (!motionQuery) {
    motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion = motionQuery.matches;
    motionQuery.addEventListener("change", () => {
      reduceMotion = motionQuery?.matches ?? false;
      for (const watch2 of motionWatchers) watch2();
    });
  }
  return reduceMotion;
}
const ratioWatchers = /* @__PURE__ */ new Set();
let ratioQuery;
function armRatioQuery() {
  ratioQuery = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
  ratioQuery.addEventListener("change", onRatioChange, { once: true });
}
function onRatioChange() {
  armRatioQuery();
  for (const watch2 of ratioWatchers) watch2();
}
function watchPixelRatio(watch2) {
  if (!ratioWatchers.size) armRatioQuery();
  ratioWatchers.add(watch2);
  return () => {
    ratioWatchers.delete(watch2);
    if (!ratioWatchers.size) {
      ratioQuery?.removeEventListener("change", onRatioChange);
      ratioQuery = void 0;
    }
  };
}
function compile(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}
function link(gl, fragment, vertex) {
  const vs = compile(gl, gl.VERTEX_SHADER, vertex ? VERTEX_PRELUDE + vertex : VERTEX);
  const fs = compile(gl, gl.FRAGMENT_SHADER, PRELUDE + fragment);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  return { program, pending: true, locations: /* @__PURE__ */ new Map(), zeros: /* @__PURE__ */ new Map() };
}
function settle(r, key, p) {
  if (!p.pending) return p;
  const { gl, parallel } = r;
  if (parallel && !gl.getProgramParameter(p.program, parallel.COMPLETION_STATUS_KHR)) return p;
  if (gl.getProgramParameter(p.program, gl.LINK_STATUS)) {
    p.pending = false;
    return p;
  }
  for (const shader of gl.getAttachedShaders(p.program) ?? []) {
    const log = gl.getShaderInfoLog(shader);
    if (log) console.error(log);
  }
  console.error(gl.getProgramInfoLog(p.program));
  gl.deleteProgram(p.program);
  r.programs.set(key, null);
  return null;
}
function getRenderer() {
  if (renderer !== void 0) return renderer;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { antialias: false, premultipliedAlpha: true });
  renderer = gl ? {
    gl,
    canvas,
    programs: /* @__PURE__ */ new Map(),
    parallel: gl.getExtension("KHR_parallel_shader_compile"),
    floats: !!gl.getExtension("EXT_color_buffer_float"),
    rest: zeroTexture(gl)
  } : null;
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    renderer = void 0;
    queueMicrotask(() => {
      for (const redraw of surfaces) redraw();
    });
  });
  return renderer;
}
function getProgram(r, fragment, vertex) {
  const key = vertex ? `${vertex}
//
${fragment}` : fragment;
  if (!r.programs.has(key)) r.programs.set(key, link(r.gl, fragment, vertex));
  const program = r.programs.get(key);
  return program ? settle(r, key, program) : null;
}
function zeroTexture(gl) {
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  return texture;
}
function createState(gl, width, height) {
  const textures = [];
  const framebuffers = [];
  for (let i = 0; i < 2; i++) {
    const texture = gl.createTexture();
    const framebuffer = gl.createFramebuffer();
    if (!texture || !framebuffer) return null;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.HALF_FLOAT, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    textures.push(texture);
    framebuffers.push(framebuffer);
  }
  const complete = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  const targets = {
    width,
    height,
    textures,
    framebuffers,
    current: 0
  };
  if (!complete) {
    deleteState(gl, targets);
    return null;
  }
  return targets;
}
function deleteState(gl, targets) {
  for (const texture of targets.textures) gl.deleteTexture(texture);
  for (const framebuffer of targets.framebuffers) gl.deleteFramebuffer(framebuffer);
}
function step(r, program, texture, targets, values) {
  const { gl } = r;
  const next = targets.current === 0 ? 1 : 0;
  gl.bindFramebuffer(gl.FRAMEBUFFER, targets.framebuffers[next]);
  gl.viewport(0, 0, targets.width, targets.height);
  gl.useProgram(program.program);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, targets.textures[targets.current]);
  gl.uniform1i(locate(r, program, "uImage"), 0);
  gl.uniform1i(locate(r, program, "uState"), 1);
  uploadUniforms(r, program, values);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.activeTexture(gl.TEXTURE0);
  targets.current = next;
}
function locate(r, p, name) {
  if (!p.locations.has(name)) p.locations.set(name, r.gl.getUniformLocation(p.program, name));
  return p.locations.get(name) ?? null;
}
function setUniform(gl, location, value) {
  if (!location) return;
  if (typeof value === "number") gl.uniform1f(location, value);
  else if (value.length === 2) gl.uniform2fv(location, value);
  else if (value.length === 3) gl.uniform3fv(location, value);
  else gl.uniform4fv(location, value);
}
function uploadUniforms(r, p, values) {
  for (const [name, zero] of p.zeros) {
    if (!(name in values)) setUniform(r.gl, locate(r, p, name), zero);
  }
  for (const [name, value] of Object.entries(values)) {
    const location = locate(r, p, name);
    if (!location) continue;
    if (!p.zeros.has(name)) p.zeros.set(name, typeof value === "number" ? 0 : value.map(() => 0));
    setUniform(r.gl, location, value);
  }
}
function render(r, program, texture, output, values, points, samplers = []) {
  const { gl } = r;
  const { width, height } = output.canvas;
  if (r.canvas.width < width || r.canvas.height < height) {
    r.canvas.width = Math.max(r.canvas.width, width);
    r.canvas.height = Math.max(r.canvas.height, height);
  }
  gl.viewport(0, 0, width, height);
  gl.useProgram(program.program);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.uniform1i(locate(r, program, "uImage"), 0);
  uploadUniforms(r, program, values);
  samplers.forEach(([name, sampler], i) => {
    gl.activeTexture(gl.TEXTURE2 + i);
    gl.bindTexture(gl.TEXTURE_2D, sampler);
    gl.uniform1i(locate(r, program, name), 2 + i);
  });
  gl.activeTexture(gl.TEXTURE0);
  if (points) {
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, points.state ?? r.rest);
    gl.activeTexture(gl.TEXTURE0);
    gl.uniform1i(locate(r, program, "uState"), 1);
    const [red, green, blue, alpha] = points.paper;
    gl.clearColor(red, green, blue, alpha);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArraysInstanced(gl.POINTS, 0, 1, points.count);
    gl.disable(gl.BLEND);
  } else gl.drawArrays(gl.TRIANGLES, 0, 3);
  output.clearRect(0, 0, width, height);
  output.drawImage(r.canvas, 0, r.canvas.height - height, width, height, 0, 0, width, height);
}
function mediaSize(el) {
  if (el instanceof HTMLVideoElement) return [el.videoWidth, el.videoHeight];
  if (el instanceof HTMLCanvasElement) return [el.width, el.height];
  return [el.naturalWidth, el.naturalHeight];
}
function fitTexture(gl, el) {
  const [width, height] = mediaSize(el);
  if (!width || !height) return null;
  const limit = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  const scale = Math.min(1, limit / Math.max(width, height));
  if (scale === 1) return el;
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(width * scale));
  canvas.height = Math.max(1, Math.floor(height * scale));
  const context = canvas.getContext("2d");
  if (!context) return null;
  context.drawImage(el, 0, 0, canvas.width, canvas.height);
  return canvas;
}
function uploadTexture(gl, texture, el, mipmap, exact = false) {
  gl.getError();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, el instanceof HTMLCanvasElement);
  const limit = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  const [width, height] = mediaSize(el);
  if (exact && Math.max(width, height) > limit) return false;
  const source = exact ? el : fitTexture(gl, el);
  if (!source) return false;
  try {
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  } catch {
    return false;
  }
  if (gl.getError() !== gl.NO_ERROR) return false;
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    mipmap ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR
  );
  if (mipmap) gl.generateMipmap(gl.TEXTURE_2D);
  return gl.getError() === gl.NO_ERROR;
}
let probe = null;
function premultiplied(color) {
  probe ??= document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  if (!probe) return [0, 0, 0, 0];
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = color;
  probe.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
  const alpha = a / 255;
  return [r / 255 * alpha, g / 255 * alpha, b / 255 * alpha, alpha];
}
function resolveColors(root, colors) {
  const values = {};
  const names = Object.keys(colors);
  if (!names.length) return values;
  const rootStyle = getComputedStyle(root);
  const swatches = names.map((name) => {
    const swatch = document.createElement("span");
    swatch.style.display = "none";
    for (const [, property] of colors[name].matchAll(VAR_NAME))
      swatch.style.setProperty(property, rootStyle.getPropertyValue(property));
    swatch.style.color = colors[name];
    return swatch;
  });
  root.append(...swatches);
  names.forEach((name, i) => {
    const swatch = swatches[i];
    values[name] = swatch.style.color ? premultiplied(getComputedStyle(swatch).color) : [0, 0, 0, 0];
    swatch.remove();
  });
  return values;
}
const fontWatchers = /* @__PURE__ */ new Set();
function watchFonts(repaint) {
  if (!fontWatchers.size) document.fonts?.addEventListener("loadingdone", repaintAll);
  fontWatchers.add(repaint);
  return () => {
    fontWatchers.delete(repaint);
    if (!fontWatchers.size) document.fonts?.removeEventListener("loadingdone", repaintAll);
  };
}
function repaintAll() {
  for (const repaint of fontWatchers) repaint();
}
const resized = /* @__PURE__ */ new WeakMap();
const intersected = /* @__PURE__ */ new WeakMap();
const themed = /* @__PURE__ */ new Map();
let resizeObserver;
let intersectionObserver;
let themeObserver;
function watchSize(element, onResize) {
  resizeObserver ??= new ResizeObserver((entries) => {
    for (const entry of entries) resized.get(entry.target)?.();
  });
  resized.set(element, onResize);
  resizeObserver.observe(element);
  return () => {
    resizeObserver?.unobserve(element);
    resized.delete(element);
  };
}
function watch(element, onResize, onVisible, onTheme) {
  intersectionObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) intersected.get(entry.target)?.(entry.isIntersecting);
    },
    { rootMargin: "200px" }
  );
  themeObserver ??= new MutationObserver((records) => {
    const targets = new Set(records.map((record) => record.target));
    for (const [surface, update] of themed) {
      for (const target of targets) {
        if (target.contains(surface)) {
          update();
          break;
        }
      }
    }
  });
  const unwatchSize = watchSize(element, onResize);
  intersected.set(element, onVisible);
  themed.set(element, onTheme);
  intersectionObserver.observe(element);
  for (let node = element; node; node = node.parentElement) {
    themeObserver.observe(node, {
      attributes: true,
      attributeFilter: ["class", "style", "data-theme"]
    });
  }
  return () => {
    unwatchSize();
    intersectionObserver?.unobserve(element);
    themed.delete(element);
    if (!themed.size) themeObserver?.disconnect();
  };
}
const FADE = "transition-opacity duration-500 motion-reduce:transition-none";
function LoadingPulse({ active }) {
  return <div
    aria-hidden
    className={cn("pointer-events-none absolute inset-0", FADE, !active && "opacity-0")}
  >
      <div className="size-full bg-current/10 motion-safe:animate-pulse" />
    </div>;
}
function EffectCanvas({
  ref,
  shown,
  className
}) {
  return <canvas
    ref={ref}
    aria-hidden
    className={cn(
      "pointer-events-none absolute inset-0 size-full",
      FADE,
      !shown && "opacity-0",
      className
    )}
  />;
}
function useShaderDraw(rootRef, canvasRef, mediaRef, {
  fragment,
  uniforms,
  colors,
  intro,
  detail = 1,
  paint,
  paintKey = "",
  sourceRef,
  pointer = false,
  state,
  points,
  textures,
  texturesKey = ""
}) {
  const texturesRef = useRef(textures);
  const hasTextures = !!textures && Object.keys(textures).length > 0;
  const stateSizeRef = useRef(state?.size);
  const stateFragment = state?.fragment;
  const settleSeconds = state?.settle ?? 0;
  const pointsVertex = points?.vertex;
  const uniformsRef = useRef(uniforms);
  const colorsRef = useRef(colors);
  const paintRef = useRef(paint);
  const refreshRef = useRef(() => {
  });
  const [status, setStatus] = useState("loading");
  const uniformsKey = JSON.stringify(uniforms);
  const colorsKey = JSON.stringify(colors);
  useEffect(() => {
    paintRef.current = paint;
    stateSizeRef.current = state?.size;
    texturesRef.current = textures;
  });
  useEffect(() => {
    const root = rootRef.current;
    const el = mediaRef ? mediaRef.current : document.createElement("canvas");
    const canvas = canvasRef.current;
    const output = canvas?.getContext("2d");
    if (!root || !el || !canvas || !output) return;
    const video = el instanceof HTMLVideoElement ? el : null;
    const image = el instanceof HTMLImageElement ? el : null;
    const source = el instanceof HTMLCanvasElement ? el : null;
    const timed = USES_TIME.test(fragment);
    const mipmap = [fragment, pointsVertex, stateFragment].some(
      (source2) => source2 !== void 0 && USES_LOD.test(source2)
    );
    let owner = null;
    let texture = null;
    let decoded = false;
    let blocked = false;
    let visible = false;
    let dirty = true;
    let stale = true;
    let shown = "loading";
    let dpr = 1;
    let ink = [0, 0, 0, 1];
    let paper = [1, 1, 1, 1];
    let introStart = -1;
    let introDone = !(intro > 0);
    let custom = {};
    let stopFrame = null;
    let retry = 0;
    let pointerAt = [0, 0];
    let pointerPrev = [0, 0];
    let pointerInside = false;
    let pointerStrength = 0;
    let pointerVelocity = [0, 0];
    let lastMove = -Infinity;
    let lastStep = 0;
    let frameCount = 0;
    let targets = null;
    const dropState = () => {
      if (owner && targets) deleteState(owner.gl, targets);
      targets = null;
    };
    const stirring = () => !!stateFragment && visible && decoded && !blocked && !prefersReducedMotion() && performance.now() - lastMove < settleSeconds * 1e3;
    const show = (next) => {
      if (shown === next) return;
      shown = next;
      setStatus(next);
    };
    const readColors = () => {
      const style = getComputedStyle(root);
      ink = premultiplied(getComputedStyle(sourceRef?.current ?? root).color);
      paper = premultiplied(style.backgroundColor);
      custom = resolveColors(root, colorsRef.current);
    };
    const textureCanvases = /* @__PURE__ */ new Map();
    const uploaded = /* @__PURE__ */ new Map();
    let paintedUniforms = {};
    let paintedDpr = 0;
    let texturesStale = true;
    let textureTooLarge = false;
    const paintTextures = () => {
      paintedUniforms = {};
      paintedDpr = dpr;
      if (textureTooLarge) {
        textureTooLarge = false;
        blocked = false;
      }
      for (const [name, painter] of Object.entries(texturesRef.current ?? {})) {
        const target = textureCanvases.get(name) ?? document.createElement("canvas");
        textureCanvases.set(name, target);
        Object.assign(paintedUniforms, painter(target, root, dpr));
      }
      texturesStale = true;
    };
    const releaseTextures = () => {
      if (owner) for (const sampler of uploaded.values()) owner.gl.deleteTexture(sampler);
      uploaded.clear();
      texturesStale = true;
    };
    const release = () => {
      dropState();
      releaseTextures();
      if (owner && texture) owner.gl.deleteTexture(texture);
      owner = null;
      texture = null;
      stale = true;
    };
    const showPlain = () => {
      blocked = true;
      release();
      show("plain");
      syncPlayback();
    };
    const draw = () => {
      if (blocked || video && video.readyState < 2) return;
      const r2 = getRenderer();
      const program = r2 && getProgram(r2, fragment, pointsVertex);
      const stepper = r2 && stateFragment ? getProgram(r2, stateFragment) : null;
      if (!r2 || !program || stateFragment && !stepper) return showPlain();
      if (program.pending || stepper?.pending) {
        if (!stopFrame && !retry)
          retry = requestAnimationFrame(() => {
            retry = 0;
            if (!cancelled) request();
          });
        return;
      }
      if (owner !== r2) {
        release();
        owner = r2;
      }
      if (stale) {
        texture ??= r2.gl.createTexture();
        if (!texture || !uploadTexture(r2.gl, texture, el, mipmap)) return showPlain();
        stale = false;
      }
      if (texturesStale) {
        for (const [name, target] of textureCanvases) {
          const sampler = uploaded.get(name) ?? r2.gl.createTexture();
          if (!sampler || !uploadTexture(r2.gl, sampler, target, false, true)) {
            textureTooLarge = true;
            return showPlain();
          }
          uploaded.set(name, sampler);
        }
        texturesStale = false;
      }
      const still = prefersReducedMotion();
      const moving = timed && !still;
      const now = performance.now();
      if (introStart < 0) introStart = now;
      const progress = introDone || still ? 1 : Math.min(1, (now - introStart) / (intro * 1e3));
      const delta = Math.min(1 / 30, Math.max(0, clock - lastStep));
      lastStep = clock;
      pointerStrength += ((pointerInside ? 1 : 0) - pointerStrength) * (1 - Math.exp(-delta * 16));
      if (delta > 0) {
        const follow = 1 - Math.exp(-delta * 10);
        pointerVelocity = pointerVelocity.map(
          (v, i) => v + ((pointerAt[i] - pointerPrev[i]) / delta - v) * follow
        );
      }
      const values = {
        uRes: [canvas.width, canvas.height],
        uImageRes: mediaSize(el),
        uDpr: dpr,
        uTime: moving ? clock : 0,
        uMotion: moving ? 1 : 0,
        uIntro: progress,
        uInk: ink,
        uPaper: paper,
        uPointer: pointerAt,
        uPointerPrev: pointerPrev,
        uPointerVelocity: pointerVelocity,
        uPointerStrength: pointerStrength,
        uDelta: delta,
        uFrame: frameCount,
        ...uniformsRef.current,
        ...paintedUniforms,
        ...custom
      };
      const size = stateSizeRef.current?.(canvas.width, canvas.height, dpr) ?? [1, 1];
      if (targets && (targets.width !== size[0] || targets.height !== size[1])) dropState();
      if (stepper && r2.floats && stirring() && delta > 0) {
        targets ??= createState(r2.gl, size[0], size[1]);
        if (targets) {
          values.uStateRes = [targets.width, targets.height];
          values.uStateLive = 1;
          step(r2, stepper, texture, targets, values);
          frameCount++;
        }
      }
      pointerPrev = pointerAt;
      values.uStateRes = [size[0], size[1]];
      values.uStateLive = targets ? 1 : 0;
      render(
        r2,
        program,
        texture,
        output,
        values,
        pointsVertex ? {
          state: targets ? targets.textures[targets.current] : null,
          count: size[0] * size[1],
          paper
        } : void 0,
        [...uploaded]
      );
      dirty = false;
      show("ready");
      if (progress === 1 && !introDone) {
        introDone = true;
        syncPlayback();
      }
    };
    const syncPlayback = () => {
      const still = prefersReducedMotion();
      if (video) {
        if (visible && !still) void video.play().catch(() => {
        });
        else video.pause();
      }
      const loop = (timed || video || !introDone) && visible && decoded && !blocked && !still || stirring();
      const holding = pointerInside && visible && !prefersReducedMotion();
      if (!stirring() && !holding && targets) {
        dropState();
        dirty = true;
      }
      if (loop && !stopFrame) {
        lastStep = clock = performance.now() / 1e3;
        stopFrame = watchFrame(() => {
          if (video) stale = true;
          draw();
          if (stateFragment && !stirring()) syncPlayback();
        });
      } else if (!loop && stopFrame) {
        stopFrame();
        stopFrame = null;
        if (dirty && visible && decoded && !blocked) draw();
      }
    };
    const request = () => {
      dirty = true;
      syncPlayback();
      if (decoded && visible && !stopFrame) draw();
    };
    const resize = () => {
      const rect = root.getBoundingClientRect();
      const area = Math.max(1, rect.width * rect.height);
      const definition = Math.min(1, Math.max(0.25, detail));
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR, Math.sqrt(MAX_PIXELS / area)) * definition;
      const width = Math.max(1, Math.round(rect.width * dpr));
      const height = Math.max(1, Math.round(rect.height * dpr));
      if (hasTextures && dpr !== paintedDpr) {
        paintTextures();
        if (canvas.width === width && canvas.height === height) return request();
      }
      if (canvas.width === width && canvas.height === height) return;
      canvas.width = width;
      canvas.height = height;
      if (source) repaint();
      else request();
    };
    let painted = "";
    const sourceSize = () => {
      const rect = (sourceRef?.current ?? root).getBoundingClientRect();
      return `${rect.width}x${rect.height}`;
    };
    const repaint = () => {
      if (!source) return;
      painted = sourceSize();
      source.width = canvas.width;
      source.height = canvas.height;
      const context = source.getContext("2d");
      if (!context) return showPlain();
      context.clearRect(0, 0, source.width, source.height);
      paintRef.current?.(context, dpr);
      decoded = true;
      stale = true;
      request();
    };
    const onVisible = (next) => {
      visible = next;
      if (visible && dirty) request();
      else syncPlayback();
    };
    const onTheme = () => {
      readColors();
      if (hasTextures) paintTextures();
      if (source) repaint();
      else request();
    };
    const onFonts = () => {
      paintTextures();
      request();
    };
    refreshRef.current = (change) => {
      if (change === "colors") onTheme();
      else if (change === "source") onTheme();
      else if (change === "textures") onFonts();
      else request();
    };
    let cancelled = false;
    const onLoad = () => {
      decoded = false;
      blocked = false;
      release();
      const finish = () => {
        if (cancelled || !mediaSize(el)[0]) return;
        decoded = true;
        request();
      };
      if (image) {
        image.decode().catch(() => {
        }).then(finish);
      } else finish();
    };
    const onFail = () => {
      decoded = false;
      dirty = true;
      release();
      if (!el.crossOrigin) show("plain");
      syncPlayback();
    };
    const r = getRenderer();
    if (!r) show("plain");
    else if (r.parallel) {
      getProgram(r, fragment, pointsVertex);
      if (stateFragment) getProgram(r, stateFragment);
    }
    readColors();
    resize();
    if (hasTextures && !paintedDpr) paintTextures();
    const unwatchFonts = source ? watchFonts(repaint) : hasTextures ? watchFonts(onFonts) : () => {
    };
    if (source) repaint();
    else {
      el.addEventListener(video ? "loadeddata" : "load", onLoad);
      el.addEventListener("error", onFail);
      if (image?.complete && !image.naturalWidth || video?.error)
        el.dispatchEvent(new Event("error"));
      else if (image?.complete || video && video.readyState >= 2) onLoad();
    }
    const toDevice = (event) => {
      const rect = root.getBoundingClientRect();
      return [(event.clientX - rect.left) * dpr, (rect.bottom - event.clientY) * dpr];
    };
    const onPointerMove = (event) => {
      const at = toDevice(event);
      if (!pointerInside) pointerPrev = at;
      pointerInside = true;
      pointerAt = at;
      lastMove = performance.now();
      if (!stopFrame) syncPlayback();
    };
    const onPointerLeave = () => {
      if (!pointerInside) return;
      pointerInside = false;
      pointerPrev = pointerAt;
      lastMove = performance.now();
      if (!stopFrame) syncPlayback();
    };
    if (pointer) {
      root.addEventListener("pointermove", onPointerMove);
      root.addEventListener("pointerdown", onPointerMove);
      root.addEventListener("pointerleave", onPointerLeave);
      root.addEventListener("pointercancel", onPointerLeave);
    }
    surfaces.add(request);
    motionWatchers.add(request);
    const unwatchRatio = hasTextures ? watchPixelRatio(resize) : () => {
    };
    const unwatch = watch(root, resize, onVisible, onTheme);
    const sourceEl = source ? sourceRef?.current : null;
    const unwatchSource = sourceEl && sourceEl !== root ? watchSize(sourceEl, () => {
      if (sourceSize() !== painted) repaint();
    }) : () => {
    };
    return () => {
      cancelled = true;
      cancelAnimationFrame(retry);
      refreshRef.current = () => {
      };
      stopFrame?.();
      video?.pause();
      el.removeEventListener(video ? "loadeddata" : "load", onLoad);
      el.removeEventListener("error", onFail);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerdown", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
      root.removeEventListener("pointercancel", onPointerLeave);
      surfaces.delete(request);
      motionWatchers.delete(request);
      unwatchRatio();
      unwatchFonts();
      unwatch();
      unwatchSource();
      release();
      setStatus("loading");
    };
  }, [
    fragment,
    rootRef,
    canvasRef,
    mediaRef,
    intro,
    detail,
    sourceRef,
    pointer,
    stateFragment,
    settleSeconds,
    pointsVertex,
    hasTextures
  ]);
  useEffect(() => {
    uniformsRef.current = JSON.parse(uniformsKey);
    refreshRef.current("uniforms");
  }, [uniformsKey]);
  useEffect(() => {
    colorsRef.current = JSON.parse(colorsKey);
    refreshRef.current("colors");
  }, [colorsKey]);
  useEffect(() => {
    if (paintKey !== void 0) refreshRef.current("source");
  }, [paintKey]);
  const firstTexturesKey = useRef(texturesKey);
  useEffect(() => {
    if (texturesKey === firstTexturesKey.current) return;
    firstTexturesKey.current = texturesKey;
    refreshRef.current("textures");
  }, [texturesKey]);
  return status;
}
export default function ShaderSurface({
  src,
  fragment,
  uniforms = NO_UNIFORMS,
  colors = NO_COLORS,
  intro = 0,
  media = "image",
  pointer = false,
  state,
  points,
  textures,
  texturesKey,
  className,
  imgClassName,
  alt = "",
  loading = "lazy",
  decoding = "async",
  onError,
  ...imgProps
}) {
  const rootRef = useRef(null);
  const imgRef = useRef(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [plainSrc, setPlainSrc] = useState(null);
  const cors = plainSrc !== src;
  const isVideo = media === "video";
  const status = useShaderDraw(rootRef, canvasRef, isVideo ? videoRef : imgRef, {
    fragment,
    uniforms,
    colors,
    intro,
    pointer,
    state,
    points,
    textures,
    texturesKey
  });
  useEffect(() => {
    if (!cors) videoRef.current?.load();
  }, [cors]);
  const mediaClassName = cn(
    "block size-full object-cover",
    status !== "plain" && "opacity-0",
    imgClassName
  );
  const { srcSet, sizes, ...shared } = imgProps;
  const fallBack = (event) => {
    if (cors) setPlainSrc(src);
    onError?.(event);
  };
  return <div
    ref={rootRef}
    aria-busy={status === "loading" || void 0}
    className={cn("relative overflow-hidden", pointer && "touch-pan-y", className)}
  >
      {isVideo ? <video
    ref={videoRef}
    src={src}
    muted
    playsInline
    loop
    preload="auto"
    {...shared}
    aria-label={alt || void 0}
    className={mediaClassName}
    crossOrigin={cors ? "anonymous" : void 0}
    onError={fallBack}
  /> : (
    // biome-ignore lint/performance/noImgElement: the shader samples this element directly
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={mediaClassName}
      srcSet={srcSet}
      sizes={sizes}
      {...shared}
      crossOrigin={cors ? "anonymous" : void 0}
      onError={fallBack}
    />
  )}
      <LoadingPulse active={status === "loading"} />
      <EffectCanvas ref={canvasRef} shown={status === "ready"} />
    </div>;
}
export function ShaderCanvas({
  fragment,
  uniforms = NO_UNIFORMS,
  colors = NO_COLORS,
  intro = 0,
  detail = 1,
  paint,
  paintKey = "",
  sourceRef,
  className,
  children,
  ...props
}) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const status = useShaderDraw(rootRef, canvasRef, null, {
    fragment,
    uniforms,
    colors,
    intro,
    detail,
    paint,
    paintKey,
    sourceRef
  });
  return <div ref={rootRef} {...props} className={cn("relative isolate", className)}>
      <EffectCanvas ref={canvasRef} shown={status === "ready"} className="-z-10" />
      {children}
    </div>;
}
