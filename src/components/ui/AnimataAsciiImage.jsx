/**
 * AnimataAsciiImage — live ASCII / block / braille glyph dithering shader image.
 * Adapted from codse/animata (MIT).
 */
const cn = (...classes) => classes.filter(Boolean).join(" ");
import ShaderSurface from "./AnimataShaderSurface";
const CHARSETS = {
  ascii: " .:-=+*#%@",
  blocks: " \u2591\u2592\u2593\u2588",
  braille: "\u2800\u2801\u2803\u2807\u280F\u281F\u283F\u287F\u28FF"
};
const COLORS = {
  ink: 0,
  source: 1
};
const STEPS = 64;
const MAX_GLYPHS = 256;
function atlasPainter(characters, size) {
  return (canvas, root, dpr) => {
    const glyphs = [...new Set(characters)];
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context || !glyphs.length) return void 0;
    const family = getComputedStyle(root).fontFamily || "monospace";
    const height = Math.max(4, Math.round(size * dpr));
    context.font = `100px ${family}`;
    const probe = context.measureText("\u2588");
    const ascent = probe.actualBoundingBoxAscent || probe.fontBoundingBoxAscent || 96;
    const box = ascent + (probe.actualBoundingBoxDescent || probe.fontBoundingBoxDescent || 24);
    const fontSize = height / box * 100 * 1.04;
    context.font = `${fontSize}px ${family}`;
    const metrics = context.measureText("M");
    const width = Math.max(2, Math.round(metrics.width));
    const baseline = ascent * (fontSize / 100) - height * 0.02;
    const cell = document.createElement("canvas");
    cell.width = width;
    cell.height = height;
    const cellContext = cell.getContext("2d", { willReadFrequently: true });
    if (!cellContext) return void 0;
    cellContext.font = context.font;
    cellContext.fillStyle = "#fff";
    const measured = glyphs.map((glyph) => {
      cellContext.clearRect(0, 0, width, height);
      cellContext.fillText(glyph, 0, baseline);
      const { data } = cellContext.getImageData(0, 0, width, height);
      let ink = 0;
      for (let i = 3; i < data.length; i += 4) ink += data[i];
      return { glyph, cover: ink / 255 / (width * height) };
    });
    measured.sort((a, b) => a.cover - b.cover);
    if (measured.length > MAX_GLYPHS) {
      const kept = Array.from(
        { length: MAX_GLYPHS },
        (_, i) => measured[Math.round(i * (measured.length - 1) / (MAX_GLYPHS - 1))]
      );
      measured.splice(0, measured.length, ...kept);
    }
    const densest = measured[measured.length - 1].cover || 1;
    const covers = measured.map((entry) => entry.cover / densest);
    canvas.width = Math.max(measured.length * width, STEPS);
    canvas.height = height + 1;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.font = `${fontSize}px ${family}`;
    context.fillStyle = "#fff";
    measured.forEach(({ glyph }, i) => {
      context.save();
      context.beginPath();
      context.rect(i * width, 0, width, height);
      context.clip();
      context.fillText(glyph, i * width, baseline);
      context.restore();
    });
    for (let step = 0; step < STEPS; step++) {
      const target = step / (STEPS - 1);
      let low = 0;
      while (low < covers.length - 1 && covers[low + 1] <= target) low++;
      const high = Math.min(low + 1, covers.length - 1);
      const span = covers[high] - covers[low];
      const blend = span > 0 ? Math.min(1, Math.max(0, (target - covers[low]) / span)) : 0;
      context.fillStyle = `rgb(${low}, ${high}, ${Math.round(blend * 255)})`;
      context.fillRect(step, height, 1, 1);
    }
    const uniforms = { uCell: [width, height], uGlyphs: measured.length };
    return uniforms;
  };
}
const FRAGMENT = `
uniform sampler2D uAtlas;
uniform vec2 uCell;
uniform float uColor;
uniform float uContrast;

float bayer4(ivec2 p) {
  int x = p.x & 3;
  int y = p.y & 3;
  int v = 0;
  for (int i = 0; i < 2; i++) {
    int bx = (x >> i) & 1;
    int by = (y >> i) & 1;
    v += (2 * (bx ^ by) + by) << (2 * (1 - i));
  }
  return (float(v) + 0.5) / 16.0;
}

// Intro: the picture develops from the top down as uIntro runs from 0 to 1.
float develop(vec2 frag) {
  float y = 1.0 - frag.y / uRes.y;
  return smoothstep(y, y + 0.35, uIntro * 1.35);
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  // Rows run down from the top edge, like text.
  vec2 fromTop = vec2(frag.x, uRes.y - frag.y);
  ivec2 cell = ivec2(floor(fromTop / uCell));
  vec2 center = vec2((vec2(cell) + 0.5) * uCell);
  center.y = uRes.y - center.y;

  float surface = uRes.x / uRes.y;
  float image = uImageRes.x / uImageRes.y;
  vec2 scale = surface > image ? vec2(1.0, image / surface) : vec2(surface / image, 1.0);
  float texelsPerPx = max(uImageRes.x * scale.x / uRes.x, uImageRes.y * scale.y / uRes.y);
  float lod = max(0.0, log2(texelsPerPx * max(uCell.x, uCell.y)));
  vec3 source = textureLod(uImage, imageUv(center), lod).rgb;
  float cover = inkAmount(source, uContrast) * develop(center);

  vec4 entry = texelFetch(uAtlas, ivec2(int(round(cover * ${STEPS - 1}.0)), 0), 0);
  int low = int(round(entry.r * 255.0));
  int high = int(round(entry.g * 255.0));
  int glyph = entry.b > bayer4(cell) ? high : low;

  ivec2 local = ivec2(fromTop - vec2(cell) * uCell);
  int row = int(uCell.y) - 1 - local.y;
  float ink = texelFetch(uAtlas, ivec2(glyph * int(uCell.x) + local.x, 1 + row), 0).a;

  vec4 color = uColor > 0.5 ? vec4(source, 1.0) : uInk;
  outColor = mix(uPaper, color, ink);
}
`;
export default function AnimataAsciiImage({
  charset = "ascii",
  size = 12,
  color = "ink",
  contrast = 1,
  intro = 1.2,
  className,
  src = "/images/cats/moon-cat.jpg",
  alt = "Moonlit library cat",
  ...props
}) {
  const picked = Object.hasOwn(CHARSETS, charset) ? CHARSETS[charset] : charset;
  const characters = picked || CHARSETS.ascii;
  const cellSize = Math.max(4, size);
  return <ShaderSurface
      src={src}
      alt={alt}
      {...props}
    intro={intro}
    fragment={FRAGMENT}
    uniforms={{ uColor: COLORS[color], uContrast: Math.max(0, contrast) }}
    textures={{ uAtlas: atlasPainter(characters, cellSize) }}
    texturesKey={`${characters}|${cellSize}`}
    className={cn("bg-[var(--bg)]  text-[var(--text-primary)]", className)}
  />;
}
