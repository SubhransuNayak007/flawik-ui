#!/usr/bin/env node
/**
 * Extracts 100% of EmergeTools/Pow into Flawik `/mobile`:
 *  - 14 individual Pow Effects patterns (`category: 'Pow Effects'`)
 *  - 19 individual Pow MovingParts Transition patterns (`category: 'Pow Transitions'`)
 *  - Total: 33 individual Pow patterns, each with its verbatim untruncated
 *    Swift implementation PLUS its exact supporting Infrastructure/Extension files
 *  - Also indexes all remaining Infrastructure (20) and Extensions (10) Swift files
 *    into `public/mobile-data/library-items/` so all 61/61 Pow Swift files live verbatim on disk.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO_DIR = path.join(ROOT, 'vendor-sources', 'ios', 'EmergeTools__Pow');
const DATA = path.join(ROOT, 'public', 'mobile-data');
const PATTERNS_DIR = path.join(DATA, 'patterns');
const ITEMS_DIR = path.join(DATA, 'library-items');
const MANIFEST_PATH = path.join(DATA, 'manifest.json');
const LIB_INDEX_PATH = path.join(DATA, 'library-index.json');

const REPO = 'EmergeTools/Pow';
const LICENSE = 'MIT';

function detectBranch() {
  try {
    return execFileSync('git', ['-C', REPO_DIR, 'symbolic-ref', '--short', 'HEAD'], { encoding: 'utf8' }).trim() || 'main';
  } catch {
    return 'main';
  }
}

const BRANCH = detectBranch();

function readFull(rel) {
  const full = path.join(REPO_DIR, rel);
  if (!fs.existsSync(full)) return null;
  return fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
}

function makeSnippet(label, rel) {
  const code = readFull(rel);
  if (!code) {
    throw new Error(`Missing Pow source file: ${rel}`);
  }
  const encoded = rel.split('/').map(encodeURIComponent).join('/');
  return {
    platform: label,
    repo: REPO,
    license: LICENSE,
    filePath: rel,
    url: `https://github.com/${REPO}/blob/${BRANCH}/${encoded}`,
    code,
  };
}

function parseParamsBlock(block) {
  const args = [];
  if (!block) return args;
  let depth = 0;
  let cur = '';
  const parts = [];
  for (const ch of block) {
    if ('<([{\''.includes(ch)) depth++;
    if ('>)]}'.includes(ch)) depth = Math.max(0, depth - 1);
    if (ch === ',' && depth === 0) { parts.push(cur); cur = ''; } else { cur += ch; }
  }
  if (cur.trim()) parts.push(cur);
  for (const raw of parts.slice(0, 28)) {
    const line = raw.replace(/\/\/[^\n]*/g, '').replace(/\s+/g, ' ').trim();
    if (!line || (line.startsWith('@') && !line.includes(':'))) continue;
    const m = line.match(/^(?:(?:public|internal|private|override|required|var|let|val|final|const)\s+)*([a-zA-Z_][a-zA-Z0-9_]*)\??\s*:\s*([^=]+?)(?:\s*=\s*(.+))?$/);
    if (m) {
      args.push({ name: m[1], type: m[2].trim().slice(0, 80), defaultValue: m[3] ? m[3].trim().slice(0, 60) : null });
    }
  }
  return args;
}

function extractSwiftApi(code) {
  const args = [];
  const symbols = [];
  for (const m of code.matchAll(/(?:public\s+)?(?:struct|class|enum|protocol)\s+([A-Z][A-Za-z0-9_]*)/g)) {
    if (!symbols.includes(m[1])) symbols.push(m[1]);
  }
  const initMatch = code.match(/(?:public\s+)?init\s*\(([\s\S]{0,1400}?)\)\s*(?:\{|where)/);
  if (initMatch) args.push(...parseParamsBlock(initMatch[1]));
  return { symbols: symbols.slice(0, 6), args: args.slice(0, 24) };
}

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 96);
}

const POW_PATTERNS = [
  // 14 Effects
  {
    slug: 'pow-glow',
    title: 'Pow Glow',
    category: 'Pow Effects',
    summary: 'Ambient bloom glow for SwiftUI changeEffect and conditionalEffect states from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Effect'],
    files: [
      ['GlowEffect.swift', 'Sources/Pow/Effects/GlowEffect.swift'],
      ['WhileEffect.swift', 'Sources/Pow/Infrastructure/WhileEffect.swift'],
      ['AnyChangeEffect.swift', 'Sources/Pow/Infrastructure/AnyChangeEffect.swift'],
    ],
  },
  {
    slug: 'pow-haptic-feedback',
    title: 'Pow Haptic Feedback',
    category: 'Pow Effects',
    summary: 'Triggers iOS notification, impact, and selection haptic feedback on value changes from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Haptics'],
    files: [
      ['HapticFeedbackEffect.swift', 'Sources/Pow/Effects/HapticFeedbackEffect.swift'],
      ['Haptics.swift', 'Sources/Pow/Infrastructure/Haptics.swift'],
      ['AnyChangeEffect.swift', 'Sources/Pow/Infrastructure/AnyChangeEffect.swift'],
    ],
  },
  {
    slug: 'pow-jump',
    title: 'Pow Jump',
    category: 'Pow Effects',
    summary: 'Physics-simulated jump impulse with settling spring bounces from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Spring'],
    files: [
      ['JumpEffect.swift', 'Sources/Pow/Effects/JumpEffect.swift'],
      ['Spring.swift', 'Sources/Pow/Infrastructure/Spring.swift'],
      ['Simulative.swift', 'Sources/Pow/Infrastructure/Simulative.swift'],
    ],
  },
  {
    slug: 'pow-ping',
    title: 'Pow Ping',
    category: 'Pow Effects',
    summary: 'Emits one or more growing, fading stroked shapes behind any SwiftUI view from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Effect'],
    files: [
      ['PingEffect.swift', 'Sources/Pow/Effects/PingEffect.swift'],
      ['PulseEffect.swift', 'Sources/Pow/Effects/PulseEffect.swift'],
      ['AnyChangeEffect.swift', 'Sources/Pow/Infrastructure/AnyChangeEffect.swift'],
    ],
  },
  {
    slug: 'pow-pulse',
    title: 'Pow Pulse',
    category: 'Pow Effects',
    summary: 'Shape-matched fill or stroke pulse waves with configurable particle layer from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Effect'],
    files: [
      ['PulseEffect.swift', 'Sources/Pow/Effects/PulseEffect.swift'],
      ['ParticleLayer.swift', 'Sources/Pow/Infrastructure/ParticleLayer.swift'],
      ['AnyChangeEffect.swift', 'Sources/Pow/Infrastructure/AnyChangeEffect.swift'],
    ],
  },
  {
    slug: 'pow-push-down',
    title: 'Pow Push Down',
    category: 'Pow Effects',
    summary: 'Conditional tactile press-in scale modifier for active controls from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Effect'],
    files: [
      ['PushDownEffect.swift', 'Sources/Pow/Effects/PushDownEffect.swift'],
      ['WhileEffect.swift', 'Sources/Pow/Infrastructure/WhileEffect.swift'],
      ['AnyContinuousEffect.swift', 'Sources/Pow/Infrastructure/AnyContinuousEffect.swift'],
    ],
  },
  {
    slug: 'pow-rise',
    title: 'Pow Rise',
    category: 'Pow Effects',
    summary: 'Emits drifting particles floating gently upward with side-to-side sway from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Particles'],
    files: [
      ['RisingParticleEffect.swift', 'Sources/Pow/Effects/RisingParticleEffect.swift'],
      ['ParticleLayer.swift', 'Sources/Pow/Infrastructure/ParticleLayer.swift'],
      ['SeededRandomNumberGenerator.swift', 'Sources/Pow/Infrastructure/SeededRandomNumberGenerator.swift'],
    ],
  },
  {
    slug: 'pow-shake',
    title: 'Pow Shake',
    category: 'Pow Effects',
    summary: 'Damped horizontal rejection shake with selectable rate from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Spring'],
    files: [
      ['ShakeEffect.swift', 'Sources/Pow/Effects/ShakeEffect.swift'],
      ['Spring.swift', 'Sources/Pow/Infrastructure/Spring.swift'],
      ['AnyChangeEffect.swift', 'Sources/Pow/Infrastructure/AnyChangeEffect.swift'],
    ],
  },
  {
    slug: 'pow-shine',
    title: 'Pow Shine',
    category: 'Pow Effects',
    summary: 'Sweeping specular light sheen across any SwiftUI view with angle and duration controls from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Effect'],
    files: [
      ['ShineEffect.swift', 'Sources/Pow/Effects/ShineEffect.swift'],
      ['Animation+TimingCurves.swift', 'Sources/Pow/Extensions/Animation+TimingCurves.swift'],
      ['AnyChangeEffect.swift', 'Sources/Pow/Infrastructure/AnyChangeEffect.swift'],
    ],
  },
  {
    slug: 'pow-smoke',
    title: 'Pow Smoke',
    category: 'Pow Effects',
    summary: 'Continuous ambient smoke puff emitter driven by conditional state from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Particles'],
    files: [
      ['SmokeEffect.swift', 'Sources/Pow/Effects/SmokeEffect.swift'],
      ['ParticleLayer.swift', 'Sources/Pow/Infrastructure/ParticleLayer.swift'],
      ['WhileEffect.swift', 'Sources/Pow/Infrastructure/WhileEffect.swift'],
    ],
  },
  {
    slug: 'pow-sound-effect',
    title: 'Pow Sound Effect',
    category: 'Pow Effects',
    summary: 'Non-interrupting audio feedback cue modifier paired with value changes from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Audio'],
    files: [
      ['SoundEffect.swift', 'Sources/Pow/Effects/SoundEffect.swift'],
      ['AnyChangeEffect.swift', 'Sources/Pow/Infrastructure/AnyChangeEffect.swift'],
    ],
  },
  {
    slug: 'pow-spin',
    title: 'Pow Spin',
    category: 'Pow Effects',
    summary: '3D spring-driven axis spin with configurable anchor, perspective, and speed boost from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', '3D'],
    files: [
      ['SpinEffect.swift', 'Sources/Pow/Effects/SpinEffect.swift'],
      ['Transform3DEffect.swift', 'Sources/Pow/Infrastructure/Transform3DEffect.swift'],
      ['Spring.swift', 'Sources/Pow/Infrastructure/Spring.swift'],
    ],
  },
  {
    slug: 'pow-spray',
    title: 'Pow Spray',
    category: 'Pow Effects',
    summary: 'Upward shaded particle spray burst rendered in a local or named ParticleLayer from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Particles'],
    files: [
      ['SprayEffect.swift', 'Sources/Pow/Effects/SprayEffect.swift'],
      ['ParticleLayer.swift', 'Sources/Pow/Infrastructure/ParticleLayer.swift'],
      ['SeededRandomNumberGenerator.swift', 'Sources/Pow/Infrastructure/SeededRandomNumberGenerator.swift'],
    ],
  },
  {
    slug: 'pow-wiggle',
    title: 'Pow Wiggle',
    category: 'Pow Effects',
    summary: 'Playful rotational spring wiggle with selectable cadence from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Spring'],
    files: [
      ['WiggleEffect.swift', 'Sources/Pow/Effects/WiggleEffect.swift'],
      ['Spring.swift', 'Sources/Pow/Infrastructure/Spring.swift'],
      ['AnyChangeEffect.swift', 'Sources/Pow/Infrastructure/AnyChangeEffect.swift'],
    ],
  },

  // 19 MovingParts Transitions (from 17 Transition Swift files)
  {
    slug: 'pow-anvil',
    title: 'Pow Anvil',
    category: 'Pow Transitions',
    summary: 'Heavy insertion drop from top with squash deformation, dust clouds, and haptic thud from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Anvil.swift', 'Sources/Pow/Transitions/Anvil.swift'],
      ['Haptics.swift', 'Sources/Pow/Infrastructure/Haptics.swift'],
      ['Animation+TimingCurves.swift', 'Sources/Pow/Extensions/Animation+TimingCurves.swift'],
    ],
  },
  {
    slug: 'pow-blinds',
    title: 'Pow Blinds',
    category: 'Pow Transitions',
    summary: 'Venetian or vertical window-blinds slat reveal with optional stagger from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Blinds.swift', 'Sources/Pow/Transitions/Blinds.swift'],
      ['ProgressableAnimation.swift', 'Sources/Pow/Infrastructure/ProgressableAnimation.swift'],
    ],
  },
  {
    slug: 'pow-blur',
    title: 'Pow Blur',
    category: 'Pow Transitions',
    summary: 'Gaussian blur insertion and removal transition with configurable radius from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Blur.swift', 'Sources/Pow/Transitions/Blur.swift'],
      ['ProgressableAnimation.swift', 'Sources/Pow/Infrastructure/ProgressableAnimation.swift'],
    ],
  },
  {
    slug: 'pow-boing',
    title: 'Pow Boing',
    category: 'Pow Transitions',
    summary: 'Edge slide transition with elastic deformation on overshoot from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Boing.swift', 'Sources/Pow/Transitions/Boing.swift'],
      ['Scaled.swift', 'Sources/Pow/Infrastructure/Scaled.swift'],
      ['SecondOrderDynamics.swift', 'Sources/Pow/Infrastructure/SecondOrderDynamics.swift'],
    ],
  },
  {
    slug: 'pow-clock',
    title: 'Pow Clock',
    category: 'Pow Transitions',
    summary: 'Clockwise conic radial sweep mask with optional soft edge blur from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Clock.swift', 'Sources/Pow/Transitions/Clock.swift'],
      ['AngleControl.swift', 'Sources/Pow/Infrastructure/AngleControl.swift'],
      ['UnitPoint+CircularCoordinates.swift', 'Sources/Pow/Extensions/UnitPoint+CircularCoordinates.swift'],
    ],
  },
  {
    slug: 'pow-film-exposure',
    title: 'Pow Film Exposure',
    category: 'Pow Transitions',
    summary: 'Emerges from completely dark exposure on insert and fades dark on removal from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['FilmExposure.swift', 'Sources/Pow/Transitions/FilmExposure.swift'],
      ['ProgressableAnimation.swift', 'Sources/Pow/Infrastructure/ProgressableAnimation.swift'],
    ],
  },
  {
    slug: 'pow-snapshot',
    title: 'Pow Snapshot',
    category: 'Pow Transitions',
    summary: 'Bright overexposed camera flash settling to full visibility on insert from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['FilmExposure.swift', 'Sources/Pow/Transitions/FilmExposure.swift'],
      ['ProgressableAnimation.swift', 'Sources/Pow/Infrastructure/ProgressableAnimation.swift'],
    ],
  },
  {
    slug: 'pow-flicker',
    title: 'Pow Flicker',
    category: 'Pow Transitions',
    summary: 'Stepped visibility toggle flickering N times before settling from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Flicker.swift', 'Sources/Pow/Transitions/Flicker.swift'],
      ['ProgressableAnimation.swift', 'Sources/Pow/Infrastructure/ProgressableAnimation.swift'],
    ],
  },
  {
    slug: 'pow-flip',
    title: 'Pow Flip',
    category: 'Pow Transitions',
    summary: '3D perspective flip rotating toward and away from the viewer with overshoot from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Flip.swift', 'Sources/Pow/Transitions/Flip.swift'],
      ['Transform3DEffect.swift', 'Sources/Pow/Infrastructure/Transform3DEffect.swift'],
      ['Spring.swift', 'Sources/Pow/Infrastructure/Spring.swift'],
    ],
  },
  {
    slug: 'pow-rotate-3d',
    title: 'Pow Rotate3D',
    category: 'Pow Transitions',
    summary: 'Configurable 3D axis rotation transition anchored to any UnitPoint hinge from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', '3D'],
    files: [
      ['Flip.swift', 'Sources/Pow/Transitions/Flip.swift'],
      ['Transform3DEffect.swift', 'Sources/Pow/Infrastructure/Transform3DEffect.swift'],
      ['TRS.swift', 'Sources/Pow/Infrastructure/TRS.swift'],
    ],
  },
  {
    slug: 'pow-glare',
    title: 'Pow Glare',
    category: 'Pow Transitions',
    summary: 'Diagonal wipe combined with a bright colored glare streak from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Glare.swift', 'Sources/Pow/Transitions/Glare.swift'],
      ['AngleControl.swift', 'Sources/Pow/Infrastructure/AngleControl.swift'],
    ],
  },
  {
    slug: 'pow-iris',
    title: 'Pow Iris',
    category: 'Pow Transitions',
    summary: 'Growing and shrinking circular iris aperture mask anchored at any point from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Iris.swift', 'Sources/Pow/Transitions/Iris.swift'],
      ['UnitPoint+CircularCoordinates.swift', 'Sources/Pow/Extensions/UnitPoint+CircularCoordinates.swift'],
    ],
  },
  {
    slug: 'pow-move',
    title: 'Pow Move',
    category: 'Pow Transitions',
    summary: 'Directional insertion and removal slide by Edge or arbitrary Angle from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Move.swift', 'Sources/Pow/Transitions/Move.swift'],
      ['AngleControl.swift', 'Sources/Pow/Infrastructure/AngleControl.swift'],
    ],
  },
  {
    slug: 'pow-poof',
    title: 'Pow Poof',
    category: 'Pow Transitions',
    summary: 'Removal transition dissolving the view into cartoon-style cloud puffs from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Poof.swift', 'Sources/Pow/Transitions/Poof.swift'],
      ['SeededRandomNumberGenerator.swift', 'Sources/Pow/Infrastructure/SeededRandomNumberGenerator.swift'],
    ],
  },
  {
    slug: 'pow-pop',
    title: 'Pow Pop',
    category: 'Pow Transitions',
    summary: 'Insertion ripple wave paired with a flurry of colored particles from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Pop.swift', 'Sources/Pow/Transitions/Pop.swift'],
      ['ParticleLayer.swift', 'Sources/Pow/Infrastructure/ParticleLayer.swift'],
      ['SeededRandomNumberGenerator.swift', 'Sources/Pow/Infrastructure/SeededRandomNumberGenerator.swift'],
    ],
  },
  {
    slug: 'pow-skid',
    title: 'Pow Skid',
    category: 'Pow Transitions',
    summary: 'Braking edge slide with elastic shear skew on overshoot from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Skid.swift', 'Sources/Pow/Transitions/Skid.swift'],
      ['CGAffineTransform+Shear.swift', 'Sources/Pow/Extensions/CGAffineTransform+Shear.swift'],
      ['SecondOrderDynamics.swift', 'Sources/Pow/Infrastructure/SecondOrderDynamics.swift'],
    ],
  },
  {
    slug: 'pow-swoosh',
    title: 'Pow Swoosh',
    category: 'Pow Transitions',
    summary: '3D depth zoom bringing views forward from back-space on insertion from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', '3D'],
    files: [
      ['Swoosh.swift', 'Sources/Pow/Transitions/Swoosh.swift'],
      ['Transform3DEffect.swift', 'Sources/Pow/Infrastructure/Transform3DEffect.swift'],
    ],
  },
  {
    slug: 'pow-vanish',
    title: 'Pow Vanish',
    category: 'Pow Transitions',
    summary: 'Dissolves any SwiftUI view into drifting small particles on removal from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Particles'],
    files: [
      ['Vanish.swift', 'Sources/Pow/Transitions/Vanish.swift'],
      ['ParticleLayer.swift', 'Sources/Pow/Infrastructure/ParticleLayer.swift'],
      ['SeededRandomNumberGenerator.swift', 'Sources/Pow/Infrastructure/SeededRandomNumberGenerator.swift'],
    ],
  },
  {
    slug: 'pow-wipe',
    title: 'Pow Wipe',
    category: 'Pow Transitions',
    summary: 'Masked edge or angled sweep wipe with optional Gaussian blur softness from EmergeTools/Pow.',
    tags: ['iOS', 'SwiftUI', 'Pow', 'Transition'],
    files: [
      ['Wipe.swift', 'Sources/Pow/Transitions/Wipe.swift'],
      ['AngleControl.swift', 'Sources/Pow/Infrastructure/AngleControl.swift'],
    ],
  },
];

function walkSwift(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walkSwift(full, out);
    else if (entry.endsWith('.swift')) out.push(full);
  }
  return out;
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
  const libIndex = JSON.parse(fs.readFileSync(LIB_INDEX_PATH, 'utf8'));

  // 1. Write all 33 individual Pow pattern files (untruncated!)
  const newSummaries = [];
  for (const def of POW_PATTERNS) {
    const snippets = def.files.map(([label, rel]) => makeSnippet(label, rel));
    const payload = {
      slug: def.slug,
      twinId: def.slug,
      title: def.title,
      category: def.category,
      defaultPlatform: 'ios',
      summary: def.summary,
      tags: def.tags,
      snippets,
    };
    fs.writeFileSync(path.join(PATTERNS_DIR, `${def.slug}.json`), JSON.stringify(payload));
    newSummaries.push({
      slug: def.slug,
      twinId: def.slug,
      title: def.title,
      category: def.category,
      defaultPlatform: 'ios',
      summary: def.summary,
      tags: def.tags,
      snippetCount: snippets.length,
      platforms: snippets.map((s) => s.platform),
    });
  }

  // Merge idempotently: place pow-spring-effects first, then all 33 Pow patterns, then everything else
  const powSlugs = new Set(newSummaries.map((p) => p.slug));
  const others = manifest.patterns.filter((p) => !powSlugs.has(p.slug));
  const hubIdx = others.findIndex((p) => p.slug === 'pow-spring-effects');
  if (hubIdx >= 0) {
    const [hub] = others.splice(hubIdx, 1);
    manifest.patterns = [hub, ...newSummaries, ...others];
  } else {
    manifest.patterns = [...newSummaries, ...others];
  }

  // 2. Index ALL remaining Pow Swift files (Infrastructure + Extensions) into library-items
  const existingPaths = new Set();
  for (const item of libIndex.items) {
    if (item.repo === REPO) {
      const fp = path.join(ITEMS_DIR, `${item.id}.json`);
      if (fs.existsSync(fp)) {
        const d = JSON.parse(fs.readFileSync(fp, 'utf8'));
        existingPaths.add(d.filePath);
      }
    }
  }
  const existingIds = new Set(libIndex.items.map((i) => i.id));
  const allPowSwift = walkSwift(path.join(REPO_DIR, 'Sources', 'Pow')).sort();
  let addedLib = 0;

  for (const full of allPowSwift) {
    const rel = path.relative(REPO_DIR, full).replaceAll('\\', '/');
    if (existingPaths.has(rel)) continue;
    const code = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
    const lineCount = code.split('\n').length;
    if (lineCount < 2) continue;
    const { symbols, args } = extractSwiftApi(code);
    const base = path.basename(full, '.swift');
    const rawName = base.replace(/\+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim();
    const title = symbols[0] && symbols[0].length >= 3 && symbols[0].length <= 42 ? symbols[0] : rawName;
    const isExt = rel.includes('/Extensions/');
    const category = isExt ? 'Pow Extensions' : 'Pow Infrastructure';

    let id = slugify(`pow-${base}`);
    let n = 2;
    while (existingIds.has(id)) id = slugify(`pow-${base}-${n++}`);
    existingIds.add(id);

    const encoded = rel.split('/').map(encodeURIComponent).join('/');
    const detail = {
      id,
      title,
      repo: REPO,
      platform: 'iOS SwiftUI',
      category,
      twinId: 'pow-spring-effects',
      license: LICENSE,
      filePath: rel,
      ext: 'swift',
      url: `https://github.com/${REPO}/blob/${BRANCH}/${encoded}`,
      lineCount,
      symbols,
      args,
      code,
    };
    fs.writeFileSync(path.join(ITEMS_DIR, `${id}.json`), JSON.stringify(detail));
    libIndex.items.push({
      id,
      title,
      repo: REPO,
      platform: 'iOS SwiftUI',
      category,
      twinId: 'pow-spring-effects',
      license: LICENSE,
      ext: 'swift',
      lineCount,
      argCount: args.length,
      fileName: path.basename(full),
    });
    addedLib++;
  }

  libIndex.totalItems = libIndex.items.length;
  libIndex.totalRepos = new Set(libIndex.items.map((i) => i.repo)).size;
  libIndex.totalLines = libIndex.items.reduce((s, i) => s + i.lineCount, 0);
  libIndex.totalArgs = libIndex.items.reduce((s, i) => s + i.argCount, 0);
  libIndex.categories = [...new Set(libIndex.items.map((i) => i.category))].sort();
  libIndex.generatedAt = new Date().toISOString();
  fs.writeFileSync(LIB_INDEX_PATH, JSON.stringify(libIndex));

  // 3. Recompute manifest counts accurately from disk
  let totalSnippets = 0;
  const excerptRepos = new Set(['radix-ui/colors', 'meliwat/awesome-ios-design-md']);
  const excerptCountByRepo = new Map();
  for (const p of manifest.patterns) {
    const pd = JSON.parse(fs.readFileSync(path.join(PATTERNS_DIR, `${p.slug}.json`), 'utf8'));
    totalSnippets += pd.snippets.length;
    for (const s of pd.snippets) {
      excerptRepos.add(s.repo);
      excerptCountByRepo.set(s.repo, (excerptCountByRepo.get(s.repo) || 0) + 1);
    }
  }
  for (const s of manifest.sources) {
    if (s.repo && excerptCountByRepo.has(s.repo)) {
      s.excerptCount = excerptCountByRepo.get(s.repo);
    }
  }

  manifest.counts.patterns = manifest.patterns.length;
  manifest.counts.snippets = totalSnippets;
  manifest.counts.uniqueExcerptRepos = excerptRepos.size;
  manifest.generatedAt = new Date().toISOString();
  fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest));

  const powLibTotal = libIndex.items.filter((i) => i.repo === REPO).length;
  console.log(`POW COMPLETE: ${newSummaries.length} individual Pow patterns written.`);
  console.log(`Pow library files on disk: ${powLibTotal} / ${allPowSwift.length} Swift files (added ${addedLib} Infrastructure/Extensions).`);
  console.log(`Total patterns: ${manifest.counts.patterns} (${manifest.counts.snippets} full untruncated excerpts).`);
  console.log(`Total library items: ${libIndex.totalItems} (${libIndex.totalLines} lines).`);
}

main();
