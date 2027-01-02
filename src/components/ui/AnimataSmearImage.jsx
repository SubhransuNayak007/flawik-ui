/**
 * AnimataSmearImage — pointer-driven fluid velocity smear image shader.
 * Adapted from codse/animata (MIT).
 */
const cn = (...classes) => classes.filter(Boolean).join(" ");
import ShaderSurface from "./AnimataShaderSurface";
const DIRECTIONS = {
  horizontal: 0,
  vertical: 1
};
const PRESETS = {
  storm: {
    direction: "vertical",
    length: 0.3,
    bands: 90,
    grain: 0.45,
    speed: 0.6,
    echo: 0,
    crush: 0,
    mid: "hsl(0 0% 56%)"
  },
  drift: {
    direction: "horizontal",
    length: 0.4,
    bands: 14,
    grain: 0.08,
    speed: 0.12,
    echo: 0,
    crush: 0,
    mid: "hsl(0 0% 58%)"
  },
  ghost: {
    direction: "horizontal",
    length: 0.25,
    bands: 40,
    grain: 0.25,
    speed: 0.08,
    echo: 0.05,
    crush: 0.12,
    mid: "hsl(0 0% 54%)"
  }
};
const FRAGMENT = `
uniform float uDir;
uniform float uLength;
uniform float uBands;
uniform float uGrain;
uniform float uSpeed;
uniform float uEcho;
uniform float uCrush;
uniform vec4 uShadow;
uniform vec4 uMid;
uniform vec4 uHighlight;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float bandNoise(float band, float t) {
  float i = floor(t);
  float f = fract(t);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash(vec2(band, i)), hash(vec2(band, i + 1.0)), f);
}

vec3 straight(vec4 c, vec3 fallback) {
  return c.a > 0.0 ? c.rgb / c.a : fallback;
}

vec3 tap(vec2 frag) {
  return texture(uImage, imageUv(frag)).rgb;
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  float t = uTime * uMotion;
  bool vertical = uDir > 0.5;
  vec2 dir = vertical ? vec2(0.0, -1.0) : vec2(1.0, 0.0);
  float extent = vertical ? uRes.y : uRes.x;
  float across = vertical ? frag.x / uRes.x : frag.y / uRes.y;
  float band = floor(across * uBands);
  float n = bandNoise(band, t * uSpeed + hash(vec2(band, 7.0)) * 8.0);
  float len = uLength * n * n * extent;

  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 24; i++) {
    float s = float(i) / 23.0;
    float w = exp(-3.0 * s);
    sum += tap(frag - dir * len * s) * w;
    total += w;
  }
  vec3 rgb = sum / total;

  if (uEcho > 0.0) {
    float gap = uEcho * extent;
    rgb = (rgb + 0.4 * tap(frag - dir * gap) + 0.2 * tap(frag - dir * gap * 2.0)) / 1.6;
  }

  float tone = luma(rgb);
  if (uCrush > 0.0) tone *= smoothstep(0.0, 2.0 * uCrush, tone);
  tone += (hash(frag + floor(t * 24.0)) - 0.5) * uGrain * 0.35;
  tone = clamp(tone, 0.0, 1.0);

  vec3 ink = straight(uInk, vec3(0.0));
  vec3 paper = straight(uPaper, vec3(1.0));
  bool inkDark = luma(ink) <= luma(paper);
  vec3 shadow = straight(uShadow, inkDark ? ink : paper);
  vec3 highlight = straight(uHighlight, inkDark ? paper : ink);
  vec3 mid = straight(uMid, mix(shadow, highlight, 0.5));
  vec3 color = tone < 0.5 ? mix(shadow, mid, tone * 2.0) : mix(mid, highlight, tone * 2.0 - 1.0);
  outColor = vec4(color, 1.0);
}
`;
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
export default function AnimataSmearImage({
  preset = "drift",
  direction,
  length,
  bands,
  grain,
  colors,
  className,
  src = "/images/cats/moon-cat.jpg",
  alt = "Moonlit library cat",
  ...props
}) {
  const look = PRESETS[preset];
  return <ShaderSurface
      src={src}
      alt={alt}
      {...props}
    fragment={FRAGMENT}
    uniforms={{
      uDir: DIRECTIONS[direction ?? look.direction],
      uLength: clamp(length ?? look.length, 0, 1),
      uBands: Math.max(1, Math.round(bands ?? look.bands)),
      uGrain: clamp(grain ?? look.grain, 0, 1),
      uSpeed: look.speed,
      uEcho: look.echo,
      uCrush: look.crush
    }}
    colors={{
      uShadow: colors?.[0] ?? "",
      uMid: colors?.[1] ?? look.mid,
      uHighlight: colors?.[2] ?? ""
    }}
    className={cn("bg-[var(--bg)] text-[var(--text-primary)]", className)}
  />;
}
