import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..', '..')
const REGISTRY_DIR = path.join(ROOT, 'registry')
const OUT_FILE = path.join(ROOT, 'blood-ui', 'migration-manifest.json')

const TIER3_DEPS = new Set([
  'three',
  '@paper-design/shaders-react',
  '@dimforge/rapier3d-compat',
])

const TIER2_DEPS = new Set([
  'framer-motion',
  'gsap',
  'd3-geo',
  'd3-hierarchy',
  'd3-sankey',
  'd3-scale',
  'd3-shape',
  '@radix-ui/react-dialog',
  '@radix-ui/react-popover',
  '@radix-ui/react-select',
  '@radix-ui/react-tabs',
  'cmdk',
  'input-otp',
])

const TIER3_CODE_RE =
  /\b(webgl|webgl2|getContext\s*\(\s*['"]webgl|ShaderMaterial|createShader|gl_FragColor|feDisplacementMap|feTurbulence|THREE\.|from\s+['"]three['"]|@paper-design\/shaders-react|rapier3d)\b/i

const TIER2_CODE_RE =
  /\b(useState|useEffect|useReducer|useRef|useCallback|useMemo|requestAnimationFrame|getContext\s*\(\s*['"]2d['"]|framer-motion|gsap|onPointer|onMouse|onDrag|onClick|onChange|onKeyDown)\b/

const files = fs
  .readdirSync(REGISTRY_DIR)
  .filter((f) => f.endsWith('.json') && f !== 'index.json')
  .sort()

const components = []
const tierCounts = { 1: 0, 2: 0, 3: 0 }
const tierLabels = {
  1: 'static-css',
  2: 'interactive-react-svg',
  3: 'webgl-glass-shader',
}
const categoryCounts = {}
const missingSources = []

for (const file of files) {
  const fullPath = path.join(REGISTRY_DIR, file)
  const raw = JSON.parse(fs.readFileSync(fullPath, 'utf8'))
  const slug = raw.name || path.basename(file, '.json')
  if (slug === 'index' || raw.category === 'shared' || !raw.category) {
    continue
  }

  const npmDeps = Array.isArray(raw.npmDependencies) ? raw.npmDependencies : []
  const regFiles = Array.isArray(raw.files) ? raw.files : []
  const primarySource = regFiles[0]?.source || ''

  let combinedCode = ''
  let sourceExists = false
  for (const rf of regFiles) {
    if (!rf.source) continue
    const abs = path.join(ROOT, rf.source)
    if (fs.existsSync(abs)) {
      sourceExists = true
      combinedCode += '\n' + fs.readFileSync(abs, 'utf8')
    }
  }
  if (!sourceExists) {
    missingSources.push({ slug, primarySource })
  }

  let tier = 1
  if (
    raw.category === 'liquid-glass' ||
    npmDeps.some((d) => TIER3_DEPS.has(d)) ||
    TIER3_CODE_RE.test(combinedCode)
  ) {
    tier = 3
  } else if (
    npmDeps.some((d) => TIER2_DEPS.has(d)) ||
    TIER2_CODE_RE.test(combinedCode) ||
    combinedCode.includes('<svg')
  ) {
    tier = 2
  }

  tierCounts[tier]++
  categoryCounts[raw.category] = (categoryCounts[raw.category] || 0) + 1

  components.push({
    id: components.length + 1,
    slug,
    category: raw.category,
    sourcePath: primarySource,
    files: regFiles.map((rf) => rf.source).filter(Boolean),
    npmDependencies: npmDeps,
    registryDependencies: Array.isArray(raw.registryDependencies)
      ? raw.registryDependencies
      : [],
    tier,
    tierLabel: tierLabels[tier],
    bloodPath: `blood-ui/components/${raw.category}/${slug}.blood`,
    status: 'pending',
    sourceExists,
  })
}

const manifest = {
  generatedAt: new Date().toISOString(),
  target: 'anomalyco/blood (pkg/ui + ui.kit + ui.web)',
  totalComponents: components.length,
  tierCounts: {
    tier1StaticCss: tierCounts[1],
    tier2InteractiveReactSvg: tierCounts[2],
    tier3WebglGlassShader: tierCounts[3],
  },
  missingSourceCount: missingSources.length,
  categoryCounts,
  components,
}

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true })
fs.writeFileSync(OUT_FILE, JSON.stringify(manifest, null, 2) + '\n', 'utf8')

console.log(`Wrote ${OUT_FILE}`)
console.log(`Total components: ${components.length}`)
console.log(`  Tier 1 (static-css):             ${tierCounts[1]}`)
console.log(`  Tier 2 (interactive-react-svg):  ${tierCounts[2]}`)
console.log(`  Tier 3 (webgl-glass-shader):     ${tierCounts[3]}`)
console.log(`Missing source files: ${missingSources.length}`)
if (missingSources.length > 0) {
  console.log('Sample missing:', missingSources.slice(0, 5))
}
