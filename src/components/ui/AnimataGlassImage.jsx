/**
 * AnimataGlassImage — fluted / frosted architectural glass refraction shader.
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

import ShaderSurface from "./AnimataShaderSurface";
const PATTERNS = {
  tiles: { id: 0, angle: 45, shine: 0.06, dispersion: 0.4, frost: 1.6 },
  reeds: { id: 1, angle: 0, shine: 0.3, dispersion: 0.6, frost: 1.2 },
  slices: { id: 2, angle: -4, shine: 0.4, dispersion: 1, frost: 0.6 }
};
const FRAGMENT = `${GLASS_OPTICS}
uniform float uPattern;
uniform float uSize;
uniform float uStrength;
uniform float uAngle;
uniform float uFrost;

mat2 rotation(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c);
}

// Signed slope of a facet in -0.5..0.5 that eases to zero within one device
// pixel of its crease and its border, so edges never alias.
float facet(float v, float px) {
  return sign(v) * min(1.0, abs(v) / px) * clamp((0.5 - abs(v)) / px, 0.0, 1.0);
}

void main() {
  vec2 p = gl_FragCoord.xy / uDpr;
  float px = 1.0 / (uSize * uDpr);
  int pattern = int(uPattern + 0.5);
  vec3 n;
  float line = 0.0;
  float core = 0.0;

  if (pattern == 0) {
    mat2 m = rotation(uAngle);
    vec2 f = fract(m * p / uSize) - 0.5;
    float w = smoothstep(-px, px, abs(f.x) - abs(f.y));
    vec2 slope = mix(vec2(0.0, facet(f.y, px)), vec2(facet(f.x, px), 0.0), w) * m;
    n = normalize(vec3(slope * 0.32, 1.0));
  } else if (pattern == 1) {
    float f = fract(p.x / uSize) - 0.5;
    float seam = clamp((0.5 - abs(f)) / px, 0.0, 1.0);
    float s = 1.8 * f * seam;
    n = vec3(s, 0.0, sqrt(1.0 - s * s));
    core = (1.0 - seam) * 0.35;
  } else {
    mat2 m = rotation(uAngle);
    float y = (m * p).y / uSize;
    float band = floor(y);
    float f = fract(y);
    float tilt = mix(hash(vec2(band - 1.0, 3.1)), hash(vec2(band, 3.1)), min(1.0, f / px));
    n = normalize(vec3(vec2(tilt * 2.0 - 1.0, 0.0) * m * 0.45, 1.0));
    line = smoothstep(1.0 - 2.5 * px, 1.0 - 0.5 * px, f);
  }

  vec3 color = glassLight(refracted(n, uStrength * 5.0, frostLevel(uFrost)), n);
  color = (color + line * uShine) * (1.0 - core);
  outColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;
export default function AnimataGlassImage({
  pattern = "tiles",
  size = 24,
  strength = 12,
  dispersion,
  angle,
  tint = 0,
  src = "/images/cats/moon-cat.jpg",
  alt = "Moonlit library cat",
  ...props
}) {
  const look = PATTERNS[pattern];
  return <ShaderSurface
      src={src}
      alt={alt}
      {...props}
    fragment={FRAGMENT}
    uniforms={{
      uPattern: look.id,
      uSize: Math.max(4, size),
      uStrength: Math.max(0, strength),
      uAngle: (angle ?? look.angle) * Math.PI / 180,
      uShine: look.shine,
      uDispersion: clamp(dispersion ?? look.dispersion, 0, 1),
      uFrost: look.frost,
      uTint: clamp(tint, 0, 1)
    }}
  />;
}
