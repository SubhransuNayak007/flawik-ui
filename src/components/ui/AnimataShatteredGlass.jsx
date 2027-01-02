/**
 * AnimataShatteredGlass — Voronoi-fractured glass refraction shader with interactive impact point.
 * Adapted from codse/animata (MIT).
 */
import { useState } from "react";
const GLASS_OPTICS = `
uniform float uDispersion;
uniform float uShine;
uniform float uTint;

const float IOR = 1.5;
const vec3 LIGHT = vec3(-0.447, 0.537, 0.716);
const vec3 HALFWAY = vec3(-0.241, 0.29, 0.926);

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

vec2 hash2(vec2 p) {
  return vec2(hash(p), hash(p + 19.19));
}

// Screen offset per unit of thickness for light passing straight down through
// a surface with normal n.
vec2 bend(vec3 n, float ior) {
  vec3 r = refract(vec3(0.0, 0.0, -1.0), n, 1.0 / ior);
  return r.xy / max(-r.z, 0.2);
}

// Mip level that softens the picture by about css CSS pixels.
float frostLevel(float css) {
  vec2 cover = uRes / uImageRes;
  float texels = 1.0 / max(cover.x, cover.y);
  return log2(max(texels * max(css * uDpr, 1.0), 1.0));
}

// Blurred mip levels average whole blocks of texels, so keep their footprint
// inside the visible crop.
vec3 tap(vec2 frag, float lod) {
  vec2 lo = imageUv(vec2(0.0));
  vec2 hi = imageUv(uRes);
  vec2 inset = min(exp2(ceil(lod) + 1.0) / uImageRes, (hi - lo) * 0.5);
  lo += inset;
  hi = max(hi - inset, lo);
  return textureLod(uImage, clamp(imageUv(frag), lo, hi), lod).rgb;
}

// The picture seen through glass of the given thickness in CSS pixels, with
// red, green, and blue bent by slightly different indices.
vec3 refracted(vec3 n, float thick, float lod) {
  vec2 frag = gl_FragCoord.xy;
  float spread = 0.05 * uDispersion;
  float scale = thick * uDpr;
  return vec3(
    tap(frag + bend(n, IOR - spread) * scale, lod).r,
    tap(frag + bend(n, IOR) * scale, lod).g,
    tap(frag + bend(n, IOR + spread) * scale, lod).b
  );
}

vec3 glassLight(vec3 color, vec3 n) {
  vec3 ink = uInk.a > 0.0 ? uInk.rgb / uInk.a : vec3(1.0);
  float peak = max(max(ink.r, ink.g), ink.b);
  vec3 hue = mix(vec3(1.0), ink / max(peak, 1e-4), smoothstep(0.02, 0.15, peak));
  color = mix(color, hue * luma(color) / max(luma(hue), 0.05), uTint);
  float fresnel = 0.96 * pow(1.0 - n.z, 5.0);
  color = mix(color, vec3(0.85 + 0.15 * n.y), fresnel);
  float shade = (dot(n, LIGHT) - LIGHT.z) * 0.25;
  float spec = pow(max(dot(n, HALFWAY), 0.0), 80.0) * uShine;
  return color * (1.0 + shade) + spec;
}
`;
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function pointerPosition(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  return [
    clamp((event.clientX - rect.left) / rect.width, 0, 1),
    clamp((event.clientY - rect.top) / rect.height, 0, 1)
  ];
}
function usePointerPoint(initial) {
  const key = initial.join();
  const [placed, setPlaced] = useState(null);
  const [x, y] = placed?.from === key ? placed.at : initial;
  const place = (event) => setPlaced({ from: key, at: pointerPosition(event) });
  return [[clamp(x, 0, 1), clamp(y, 0, 1)], place];
}

const cn = (...classes) => classes.filter(Boolean).join(" ");
import ShaderSurface from "./AnimataShaderSurface";
const DEFAULT_IMPACT = [0.55, 0.4];
const CRACK_SECONDS = 0.6;
const FRAGMENT = `${GLASS_OPTICS}
uniform float uSize;
uniform float uStrength;
uniform vec2 uImpact;

const float TAU = 6.28318531;

// Distance to the nearest cell border and the cell id, with cells repeating
// every period along x.
vec3 shards(vec2 x, float period) {
  vec2 ip = floor(x);
  vec2 fp = fract(x);
  vec2 nearest = vec2(0.0);
  vec2 cell = vec2(0.0);
  float best = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 id = vec2(mod(ip.x + g.x, period), ip.y + g.y);
      vec2 r = g + hash2(id) * 0.85 + 0.075 - fp;
      float d = dot(r, r);
      if (d < best) {
        best = d;
        nearest = r;
        cell = g;
      }
    }
  }
  float edge = 8.0;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = cell + vec2(float(i), float(j));
      vec2 id = vec2(mod(ip.x + g.x, period), ip.y + g.y);
      vec2 r = g + hash2(id) * 0.85 + 0.075 - fp;
      vec2 gap = r - nearest;
      if (dot(gap, gap) > 0.00001) edge = min(edge, dot(0.5 * (nearest + r), normalize(gap)));
    }
  }
  return vec3(edge, mod(ip.x + cell.x, period), ip.y + cell.y);
}

void main() {
  vec2 view = uRes / uDpr;
  vec2 p = gl_FragCoord.xy / uDpr;
  vec2 point = vec2(uImpact.x, 1.0 - uImpact.y) * view;
  vec2 d = p - point;
  float r = length(d);
  float spokes = max(6.0, floor(TAU * 64.0 / uSize + 0.5));
  float rings = spokes / TAU * 0.25;
  float core0 = uSize * 0.6;
  vec2 polar = vec2(atan(d.y, d.x) / TAU * spokes, log(max(r, core0) / core0) * rings);
  vec3 s = shards(polar, spokes);
  float crack = s.x / max(fwidth(s.x), 1e-4);
  float reach = length(max(point, view - point)) + 40.0;
  float grow = 1.0 - pow(1.0 - uIntro, 3.0);
  float broken = 1.0 - smoothstep(reach * grow - 40.0, reach * grow, r);

  vec3 n = normalize(vec3((hash2(s.yz + 5.0) * 2.0 - 1.0) * 0.4 * broken, 1.0));
  float gain = 1.0 + (hash(s.yz + 9.0) - 0.5) * 0.14 * broken;
  float line = (1.0 - smoothstep(0.6, 1.8, crack)) * broken;
  float core = (1.0 - smoothstep(0.0, 0.9, crack)) * 0.9 * broken;

  vec3 color = glassLight(refracted(n, uStrength * 5.0, 0.0) * gain, n);
  color = (color + line * uShine) * (1.0 - core);
  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;
export default function AnimataShatteredGlass({
  size = 24,
  strength = 12,
  dispersion = 0.4,
  impact = DEFAULT_IMPACT,
  pointer = false,
  tint = 0,
  className,
  onClick,
  src = "/images/cats/moon-cat.jpg",
  alt = "Moonlit library cat",
  ...props
}) {
  const [point, place] = usePointerPoint(impact);
  const handleClick = (event) => {
    onClick?.(event);
    if (pointer) place(event);
  };
  return <ShaderSurface
      src={src}
      alt={alt}
      {...props}
    onClick={pointer || onClick ? handleClick : void 0}
    fragment={FRAGMENT}
    intro={CRACK_SECONDS}
    uniforms={{
      uSize: Math.max(4, size),
      uStrength: Math.max(0, strength),
      uImpact: point,
      uShine: 0.5,
      uDispersion: clamp(dispersion, 0, 1),
      uTint: clamp(tint, 0, 1)
    }}
    className={cn(pointer && "cursor-crosshair", className)}
  />;
}
