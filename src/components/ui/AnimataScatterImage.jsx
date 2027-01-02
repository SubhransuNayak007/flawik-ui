/**
 * AnimataScatterImage — pointer-reactive particle scatter image shader.
 * Adapted from codse/animata (MIT).
 */
const cn = (...classes) => classes.filter(Boolean).join(" ");
import ShaderSurface from "./AnimataShaderSurface";
const SHAPES = {
  square: 0,
  round: 1
};
const MAX_PARTICLES = 12e4;
const DAMPING_RATIO = 0.55;
function cellSize(width, height, gap, dpr) {
  return Math.max(gap * dpr, Math.sqrt(width * height / MAX_PARTICLES));
}
const GRID = `
uniform float uGap;
float cellSize() {
  return max(uGap * uDpr, sqrt(uRes.x * uRes.y / ${MAX_PARTICLES.toFixed(1)}));
}
vec2 home(ivec2 cell) {
  return (vec2(cell) + 0.5) * cellSize();
}
`;
const STEP = `${GRID}
uniform float uRadius;
uniform float uForce;
uniform float uSpring;

void main() {
  ivec2 cell = ivec2(gl_FragCoord.xy);
  vec4 s = texelFetch(uState, cell, 0);
  vec2 offset = s.xy;
  vec2 velocity = s.zw;
  vec2 position = home(cell) + offset;

  // A spring home, damped to ${DAMPING_RATIO} of critical so particles overshoot once and settle.
  float omega = sqrt(uSpring) * 60.0;
  vec2 acceleration = -omega * omega * offset - 2.0 * ${DAMPING_RATIO} * omega * velocity;

  // Every grain responds a little differently, so neighbors part ways
  // instead of moving as one sheet.
  uint h = uint(cell.x) * 1973u + uint(cell.y) * 9277u + 26699u;
  h = (h ^ (h >> 16)) * 0x7feb352du;
  h = (h ^ (h >> 15)) * 0x846ca68bu;
  h ^= h >> 16;
  vec2 grain = vec2(float(h & 0xffffu), float(h >> 16)) / 65535.0;
  float turn = (grain.x - 0.5) * 0.9;
  mat2 scatter = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
  float weight = mix(0.6, 1.4, grain.y) * uForce * uPointerStrength;
  float reach = uRadius * uDpr;
  // Pushes are scaled by the spring's stiffness, so how far grains part
  // depends on radius and force, not on spring.
  float push = omega * omega * reach * weight;

  // Only motion disturbs the sand. The pointer's path since the last step
  // leaves a wake: grains in it are blown outward and along the stroke.
  // Strength grows with the square root of speed, so a slow, careful stroke
  // still moves grains and a fast one throws them.
  vec2 sweep = uPointer - uPointerPrev;
  float along = clamp(dot(position - uPointerPrev, sweep) / max(dot(sweep, sweep), 1e-6), 0.0, 1.0);
  vec2 away = position - (uPointerPrev + sweep * along);
  float wake = exp(-dot(away, away) / (reach * reach));
  float speed = length(uPointerVelocity);
  // A small dead zone keeps hand tremor and one-pixel steps from shimmering.
  float gust = sqrt(clamp((speed - 40.0 * uDpr) / (900.0 * uDpr), 0.0, 2.5));
  vec2 drift = speed > 1.0 ? uPointerVelocity / speed : vec2(0.0);
  vec2 blow = normalize(away + vec2(1e-3, 0.0)) * 0.8 + drift * 0.7;
  acceleration += scatter * blow * wake * gust * push * 1.8;

  velocity += acceleration * uDelta;
  offset += velocity * uDelta;
  // Particles never stray more than three radii, which bounds the time to settle.
  float limit = 3.0 * reach;
  float stray = length(offset);
  if (stray > limit) offset *= limit / stray;
  outColor = vec4(offset, velocity);
}
`;
const VERTEX = `${GRID}
out vec3 vColor;
out float vSize;
out vec2 vCenter;

void main() {
  int columns = int(uStateRes.x + 0.5);
  ivec2 cell = ivec2(gl_InstanceID % columns, gl_InstanceID / columns);
  vec2 rest = home(cell);
  vec2 offset = uStateLive > 0.5 ? texelFetch(uState, cell, 0).xy : vec2(0.0);
  vec2 position = rest + offset;
  gl_Position = vec4(position / uRes * 2.0 - 1.0, 0.0, 1.0);
  vSize = cellSize() * 0.9;
  vCenter = position;
  // A pixel of margin on each side for the antialiased edge.
  gl_PointSize = vSize + 2.0;

  // Each particle carries the picture's average color over its own block.
  float surface = uRes.x / uRes.y;
  float image = uImageRes.x / uImageRes.y;
  vec2 scale = surface > image ? vec2(1.0, image / surface) : vec2(surface / image, 1.0);
  float texelsPerPx = max(uImageRes.x * scale.x / uRes.x, uImageRes.y * scale.y / uRes.y);
  float lod = max(0.0, log2(texelsPerPx * cellSize()));
  vColor = textureLod(uImage, imageUv(rest), lod).rgb;
}
`;
const FRAGMENT = `
uniform float uShape;
in vec3 vColor;
in float vSize;
in vec2 vCenter;

// Coverage of this pixel by the particle, from its exact position rather than
// the pixel grid, so grains slide smoothly instead of popping a pixel at a time.
void main() {
  vec2 d = gl_FragCoord.xy - vCenter;
  float extent = vSize * 0.5;
  float cover;
  if (uShape > 0.5) {
    cover = clamp(extent + 0.5 - length(d), 0.0, 1.0);
  } else {
    vec2 edge = clamp(extent + 0.5 - abs(d), 0.0, 1.0);
    cover = edge.x * edge.y;
  }
  if (cover <= 0.0) discard;
  outColor = vec4(vColor * cover, cover);
}
`;
const POINTS = { vertex: VERTEX };
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function settleTime(radius, spring) {
  const decay = DAMPING_RATIO * Math.sqrt(spring) * 60;
  const farthest = 3 * radius * 2;
  return Math.max(0.5, Math.log(farthest / 0.1) / decay * 1.3);
}
export default function AnimataScatterImage({
  gap = 4,
  radius = 80,
  force = 1,
  spring = 0.08,
  shape = "square",
  className,
  src = "/images/cats/moon-cat.jpg",
  alt = "Moonlit library cat",
  ...props
}) {
  const safeGap = Math.max(1, gap);
  const safeRadius = Math.max(1, radius);
  const safeSpring = clamp(spring, 0.01, 0.5);
  return <ShaderSurface
      src={src}
      alt={alt}
      {...props}
    fragment={FRAGMENT}
    points={POINTS}
    pointer
    state={{
      fragment: STEP,
      size: (width, height, dpr) => {
        const cell = cellSize(width, height, safeGap, dpr);
        return [Math.ceil(width / cell), Math.ceil(height / cell)];
      },
      settle: settleTime(safeRadius, safeSpring)
    }}
    uniforms={{
      uGap: safeGap,
      uRadius: safeRadius,
      uForce: Math.max(0, force),
      uSpring: safeSpring,
      uShape: SHAPES[shape]
    }}
    className={cn("bg-[var(--bg)]", className)}
  />;
}
