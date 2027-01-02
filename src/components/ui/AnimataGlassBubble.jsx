/**
 * AnimataGlassBubble — interactive refractive glass lens bubble over an image.
 * Adapted from codse/animata (MIT).
 */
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

import { useState } from "react";
import ShaderSurface from "./AnimataShaderSurface";
const CENTER = [0.5, 0.5];
const FOLLOW = 10;
const TRAIL = 5;
const MAX_RIPPLES = 3;
const NO_RIPPLE = [0, 0, -100];
const FRAGMENT = `${GLASS_OPTICS}
uniform vec2 uTo;
uniform vec2 uLead;
uniform vec2 uTail;
uniform float uSince;
uniform vec3 uRipple0;
uniform vec3 uRipple1;
uniform vec3 uRipple2;
uniform float uRadius;
uniform float uThickness;
uniform float uWobble;

const float FOLLOW = ${FOLLOW.toFixed(1)};
const float TRAIL = ${TRAIL.toFixed(1)};

vec2 gCenter;
float gRadius;
vec2 gHeading;
float gStretch;
float gTime;

vec2 toView(vec2 point) {
  return vec2(point.x, 1.0 - point.y) * uRes / uDpr;
}

// A ring of waves running out from a click, fading over about two seconds.
float wave(vec3 ripple, vec2 p, out float jiggle) {
  float age = gTime - ripple.z;
  jiggle = 0.0;
  if (uMotion < 0.5 || age < 0.0 || age > 2.5) return 0.0;
  float fade = exp(-age * 2.2);
  float d = length(p - toView(ripple.xy)) - age * 240.0;
  jiggle = fade * exp(-age * 1.5);
  return sin(d * 0.09) * exp(-d * d / 1800.0) * fade * 0.14;
}

// Height of the bubble from 0 at its outline to about 1 at its top, and the
// distance from its center relative to the outline.
vec2 dome(vec2 p) {
  float j0;
  float j1;
  float j2;
  float rings = wave(uRipple0, p, j0) + wave(uRipple1, p, j1) + wave(uRipple2, p, j2);
  float jiggle = j0 + j1 + j2;

  // The outline is measured in screen space, so it never turns to face the way
  // the bubble moves. Stretching only scales it along and across that line.
  vec2 d = (p - gCenter) / gRadius;
  float a = atan(d.y, d.x);
  float along = dot(d, gHeading);
  vec2 across = d - along * gHeading;
  d = gHeading * along / (1.0 + gStretch) + across * (1.0 + gStretch * 0.45);
  float t = gTime;
  float outline = 1.0 + uWobble * (
    0.07 * sin(3.0 * a + t * 1.3) +
    0.05 * sin(2.0 * a - t * 0.9 + 1.7) +
    0.03 * sin(5.0 * a + t * 2.1 + 0.6)
  ) + 0.06 * jiggle * sin(4.0 * a - t * 14.0);
  float r = length(d) / outline;
  float h = sqrt(max(1.0 - r * r, 0.0));
  return vec2(h + rings * smoothstep(0.0, 0.3, h), r);
}

void main() {
  vec2 view = uRes / uDpr;
  vec2 p = gl_FragCoord.xy / uDpr;
  gTime = uTime * uMotion;
  // The bubble eases toward uTo, and a trailing point eases toward the bubble.
  // The gap between them sets the stretch, so it turns smoothly with the pointer.
  float age = max(uTime - uSince, 0.0);
  float lead = uMotion > 0.5 ? exp(-age * FOLLOW) : 0.0;
  float tail = uMotion > 0.5 ? exp(-age * TRAIL) : 0.0;
  vec2 pull = uLead * TRAIL / (TRAIL - FOLLOW);
  gCenter = toView(uTo + uLead * lead);
  gRadius = uRadius * min(view.x, view.y);
  vec2 gap = gCenter - toView(uTo + pull * lead + (uTail - pull) * tail);
  float spread = length(gap);
  gHeading = spread > 0.01 ? gap / spread : vec2(1.0, 0.0);
  gStretch = 0.35 * (1.0 - exp(-spread / gRadius * 0.6));

  vec2 here = dome(p);
  float dx = dome(p + vec2(1.0, 0.0)).x - dome(p - vec2(1.0, 0.0)).x;
  float dy = dome(p + vec2(0.0, 1.0)).x - dome(p - vec2(0.0, 1.0)).x;
  float inside = clamp((1.0 - here.y) * gRadius * uDpr, 0.0, 1.0);
  vec3 n = normalize(vec3(-vec2(dx, dy) * 0.5 * gRadius * inside, 1.0));

  float covered = clamp((1.0 - here.y) * gRadius * uDpr + 0.5, 0.0, 1.0);
  vec3 color = mix(tap(gl_FragCoord.xy, 0.0), glassLight(refracted(n, gRadius * 1.1 * uThickness, 0.0), n), covered);
  float rim = abs(1.0 - here.y) * gRadius * uDpr;
  color *= 1.0 - (1.0 - smoothstep(0.0, 1.5, rim)) * 0.35;
  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;
const rest = (key, at) => ({
  key,
  to: at,
  lead: [0, 0],
  tail: [0, 0],
  since: -100
});
const now = () => performance.now() / 1e3;
export default function AnimataGlassBubble({
  size = 0.5,
  thickness = 1,
  dispersion = 0.35,
  wobble = 1,
  position = CENTER,
  pointer = true,
  tint = 0,
  onClick,
  onPointerMove,
  src = "/images/cats/moon-cat.jpg",
  alt = "Moonlit library cat",
  ...props
}) {
  const key = position.join();
  const [glide, setGlide] = useState(() => rest(key, position));
  const [ripples, setRipples] = useState([]);
  if (glide.key !== key) setGlide(rest(key, position));
  const shown = glide.key === key ? glide : rest(key, position);
  const glideTo = (to) => {
    setGlide((previous) => {
      const base = previous.key === key ? previous : rest(key, position);
      const time = now();
      const age = Math.max(0, time - base.since);
      const lead = Math.exp(-age * FOLLOW);
      const tail = Math.exp(-age * TRAIL);
      const at = (i) => {
        const pull = base.lead[i] * TRAIL / (TRAIL - FOLLOW);
        return [
          base.to[i] + base.lead[i] * lead - to[i],
          base.to[i] + pull * lead + (base.tail[i] - pull) * tail - to[i]
        ];
      };
      const [x, y] = [at(0), at(1)];
      return { key, to, lead: [x[0], y[0]], tail: [x[1], y[1]], since: time };
    });
  };
  const handleClick = (event) => {
    onClick?.(event);
    if (!pointer) return;
    const at = pointerPosition(event);
    glideTo(at);
    setRipples((previous) => [...previous.slice(1 - MAX_RIPPLES), [at[0], at[1], now()]]);
  };
  const handlePointerMove = (event) => {
    onPointerMove?.(event);
    if (pointer && event.pointerType === "mouse") glideTo(pointerPosition(event));
  };
  return <ShaderSurface
      src={src}
      alt={alt}
      {...props}
    onClick={pointer || onClick ? handleClick : void 0}
    onPointerMove={pointer || onPointerMove ? handlePointerMove : void 0}
    fragment={FRAGMENT}
    uniforms={{
      uTo: shown.to,
      uLead: shown.lead,
      uTail: shown.tail,
      uSince: shown.since,
      uRipple0: ripples[0] ?? NO_RIPPLE,
      uRipple1: ripples[1] ?? NO_RIPPLE,
      uRipple2: ripples[2] ?? NO_RIPPLE,
      uRadius: clamp(size, 0.1, 1) / 2,
      uThickness: Math.max(0, thickness),
      uWobble: clamp(wobble, 0, 1),
      uShine: 0.6,
      uDispersion: clamp(dispersion, 0, 1),
      uTint: clamp(tint, 0, 1)
    }}
  />;
}
