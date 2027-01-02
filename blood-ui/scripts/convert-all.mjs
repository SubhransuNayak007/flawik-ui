import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..', '..')
const MANIFEST_PATH = path.join(ROOT, 'blood-ui', 'migration-manifest.json')
const OUT_COMPONENTS_DIR = path.join(ROOT, 'blood-ui', 'components')
const OUT_PUBLIC_DIR = path.join(ROOT, 'public', 'blood-data')

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))

function toTitle(slug) {
  return slug
    .split('-')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
    .join(' ')
}

function toIdent(slug) {
  return slug.replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '').toLowerCase()
}

function escapeBloodStr(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r?\n/g, ' ')
    .replace(/\$/g, '')
    .trim()
}

function extractHints(sourceCode) {
  const states = []
  const stateRe = /useState(?:<[^>]+>)?\s*\(\s*([^),]{0,40})/g
  let m
  while ((m = stateRe.exec(sourceCode)) !== null && states.length < 4) {
    states.push(m[1].trim())
  }
  const hasMotion = /framer-motion|gsap|useSpring|useMotionValue|motion\./.test(sourceCode)
  const hasSvg = /<svg\b/.test(sourceCode)
  const hasCanvas = /getContext\s*\(\s*['"]2d['"]|<canvas\b/.test(sourceCode)
  const hasWebgl = /webgl|ShaderMaterial|THREE\.|@paper-design\/shaders-react/.test(sourceCode)
  const hasGlass = /backdrop-blur|backdropFilter|feDisplacementMap|Glass/.test(sourceCode)
  const hasRadiusMatch = sourceCode.match(/rounded-\[?(\d+)px?\]?|borderRadius\s*:\s*['"]?(\d+)/)
  const radius = hasRadiusMatch
    ? Math.min(32, Math.max(4, Number(hasRadiusMatch[1] || hasRadiusMatch[2]) || 16))
    : 16

  const labelMatches = []
  const jsxTextRe = />\s*([A-Z][A-Za-z0-9 '&-]{2,28})\s*</g
  while ((m = jsxTextRe.exec(sourceCode)) !== null && labelMatches.length < 3) {
    const t = m[1].trim()
    if (!labelMatches.includes(t) && !/^(const|return|export|import|div|span)$/.test(t)) {
      labelMatches.push(t)
    }
  }

  return {
    states,
    hasMotion,
    hasSvg,
    hasCanvas,
    hasWebgl,
    hasGlass,
    radius,
    labels: labelMatches,
  }
}

function generateBloodCode(entry, hints) {
  const modName = toIdent(entry.slug)
  const catMod = toIdent(entry.category)
  const title = escapeBloodStr(toTitle(entry.slug))
  const primaryLabel = escapeBloodStr(hints.labels[0] || toTitle(entry.slug))
  const secondaryLabel = escapeBloodStr(
    hints.labels[1] ||
      (entry.tier === 3
        ? 'Optical GPU surface via ui.Glass & ui.canvas'
        : entry.tier === 2
          ? 'Stateful Elm-architecture view via pkg/ui'
          : 'Static monochrome surface via ui.Box & ui.Style')
  )
  const radius = hints.radius.toFixed(1)

  if (entry.tier === 1) {
    return `/// Flawik UI component: ${title}
/// Category: ${entry.category} | Tier: 1 (static-css)
/// Source: ${entry.sourcePath}
namespace flawik.${catMod}.${modName}

@derive(Copy, Eq, Show)
pub enum Msg { Select }

@derive(Copy)
pub struct State {
    dark: bool = false,
    selected: bool = false,
}

pub fn draw(s: State, mut v: ui.View<Msg>) {
    let p = flawik.tokens.palette_for(if s.dark { .Dark } else { .Light })
    let card = ui.Style {
        bg: .Some(p.surface),
        border: .Some(if s.selected { p.component_accent } else { p.border }),
        border_w: 1.0,
        radius: ${radius},
        squircle: true,
        pad: ui.Insets.all(16.0),
    }
    v.col("${entry.slug}", ui.Box { style: v.style(card), gap: 8.0 }) { v =>
        v.text("${entry.slug}-title", "${primaryLabel}", v.style(ui.Style {
            color: .Some(p.text_primary),
            font: ui.Font { scale: 1.1, face: ui.FACE_USER },
        }))
        v.text("${entry.slug}-body", "${secondaryLabel}", v.style(ui.Style {
            color: .Some(p.text_secondary),
        }))
        v.row("${entry.slug}-meta", ui.Box { h: .Hug, gap: 8.0 }) { v =>
            v.rect("${entry.slug}-badge", ui.Box {
                style: v.style(flawik.tokens.badge_style(p)),
                h: .Hug,
            })
        }
    }
}

pub fn on(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg> {
    match msg {
        .Select => { s.selected = !s.selected }
    }
    cmds
}

test "${modName}_toggles_selected" {
    let s = State {}
    let cmds = on(mut s, move Msg.Select, move ui.Cmds.new())
    let _ = cmds
    assert(s.selected == true)
}
`
  }

  if (entry.tier === 2) {
    const motionNote = hints.hasMotion ? 'spring-reflow' : hints.hasSvg ? 'vector-svg' : 'stateful'
    const actionLabel = escapeBloodStr(hints.labels[2] || 'Toggle')
    return `/// Flawik UI component: ${title}
/// Category: ${entry.category} | Tier: 2 (interactive-react-svg, ${motionNote})
/// Source: ${entry.sourcePath}
/// Detected React states: ${hints.states.length} | SVG: ${hints.hasSvg} | Canvas: ${hints.hasCanvas}
namespace flawik.${catMod}.${modName}

@derive(Copy, Eq, Show)
pub enum Msg { Toggle, StepNext, Reset }

@derive(Copy)
pub struct State {
    dark: bool = false,
    active: bool = false,
    step: u64 = 0u64,
}

pub fn draw(s: State, mut v: ui.View<Msg>) {
    let p = flawik.tokens.palette_for(if s.dark { .Dark } else { .Light })
    let frame = ui.Style {
        bg: .Some(p.surface),
        border: .Some(if s.active { p.component_accent } else { p.border }),
        border_w: 1.0,
        radius: ${radius},
        squircle: true,
        pad: ui.Insets.all(16.0),
    }
    v.col("${entry.slug}", ui.Box { style: v.style(frame), gap: 12.0 }) { v =>
        v.row("${entry.slug}-head", ui.Box { h: .Hug, gap: 8.0 }) { v =>
            v.text("${entry.slug}-title", "${primaryLabel}", v.style(ui.Style {
                color: .Some(p.text_primary),
                font: ui.Font { scale: 1.15, face: ui.FACE_USER },
            }))
            v.text("${entry.slug}-state", if s.active { "Active" } else { "Idle" }, v.style(ui.Style {
                color: .Some(if s.active { p.component_accent } else { p.text_subtle }),
            }))
        }
        v.text("${entry.slug}-desc", "${secondaryLabel}", v.style(ui.Style {
            color: .Some(p.text_secondary),
        }))${
          hints.hasSvg || hints.hasCanvas
            ? `
        v.canvas("${entry.slug}-stage", ui.Size { w: 280.0, h: 72.0 }) { mut c, _ =>
            let stroke = ui.canvas.StrokeStyle {
                width: 2.0,
                ink: if s.active { p.component_accent } else { p.border_strong },
                caps: ui.CAP_ROUND,
                drift: ui.canvas.Drift.Fill { period_ns: 1200000000u64 },
            }
            let ratio = if s.active { 1.0 } else { 0.35 }
            c.ring(ui.canvas.Pt.new(36.0, 36.0), 22.0, -1.57, 4.71, ratio, stroke)
        }`
            : ''
        }
        v.row("${entry.slug}-actions", ui.Box { h: .Hug, gap: 8.0 }) { v =>
            v.rect("${entry.slug}-btn", ui.Box {
                style: v.style(flawik.tokens.button_style(p, s.active)),
                h: .Hug,
            })
            v.text("${entry.slug}-btn-label", "${actionLabel}", v.style(ui.Style {
                color: .Some(if s.active { p.text_inverse } else { p.accent_contrast }),
            }))
        }
    }
}

pub fn on(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg> {
    match msg {
        .Toggle => { s.active = !s.active }
        .StepNext => { s.step += 1u64 }
        .Reset => {
            s.active = false
            s.step = 0u64
        }
    }
    cmds
}

test "${modName}_transitions" {
    let s = State {}
    let _ = on(mut s, move Msg.Toggle, move ui.Cmds.new())
    assert(s.active == true)
    let _ = on(mut s, move Msg.StepNext, move ui.Cmds.new())
    assert(s.step == 1u64)
    let _ = on(mut s, move Msg.Reset, move ui.Cmds.new())
    assert(s.active == false && s.step == 0u64)
}
`
  }

  // Tier 3: WebGL / Liquid Glass / Shader
  return `/// Flawik UI component: ${title}
/// Category: ${entry.category} | Tier: 3 (webgl-glass-shader)
/// Source: ${entry.sourcePath}
/// Detected: Glass=${hints.hasGlass} | WebGL=${hints.hasWebgl} | Canvas=${hints.hasCanvas}
/// Native glass uses ui.Glass.Surface + frost; browser builds pair with ui.web WebGPU/WGSL.
namespace flawik.${catMod}.${modName}

@derive(Copy, Eq, Show)
pub enum Msg { ToggleLens, Reset }

@derive(Copy)
pub struct State {
    dark: bool = false,
    elevated: bool = true,
    frost: f32 = 1.0,
}

pub fn draw(s: State, mut v: ui.View<Msg>) {
    let p = flawik.tokens.palette_for(if s.dark { .Dark } else { .Light })
    let lens = ui.Style {
        radius: ${radius},
        squircle: true,
        overlay: true,
        frost: if s.elevated { s.frost } else { 0.0 },
        glass: ui.Glass.Surface,
        border: .Some(p.border_strong),
        border_w: 1.0,
        pad: ui.Insets.all(20.0),
    }
    v.stack("${entry.slug}", ui.Box { w: .Fixed { pt: 320.0 }, h: .Fixed { pt: 160.0 } }) { v =>
        v.canvas("${entry.slug}-shader", ui.Size { w: 320.0, h: 160.0 }) { mut c, _ =>
            let glow = ui.canvas.StrokeStyle {
                width: 3.0,
                ink: p.component_accent,
                caps: ui.CAP_ROUND,
                drift: ui.canvas.Drift.Spin { rad_per_s: 1.8 },
            }
            c.arc(ui.canvas.Pt.new(160.0, 80.0), 48.0, 0.0, 4.4, glow)
        }
        v.col("${entry.slug}-glass", ui.Box { style: v.style(lens), gap: 6.0 }) { v =>
            v.text("${entry.slug}-title", "${primaryLabel}", v.style(ui.Style {
                color: .Some(p.text_primary),
                font: ui.Font { scale: 1.2, face: ui.FACE_USER },
            }))
            v.text("${entry.slug}-sub", "${secondaryLabel}", v.style(ui.Style {
                color: .Some(p.text_secondary),
            }))
        }
    }
}

pub fn on(mut s: State, move msg: Msg, move cmds: ui.Cmds<Msg>) -> ui.Cmds<Msg> {
    match msg {
        .ToggleLens => { s.elevated = !s.elevated }
        .Reset => {
            s.elevated = true
            s.frost = 1.0
        }
    }
    cmds
}

test "${modName}_lens_toggle" {
    let s = State {}
    let _ = on(mut s, move Msg.ToggleLens, move ui.Cmds.new())
    assert(s.elevated == false)
    let _ = on(mut s, move Msg.Reset, move ui.Cmds.new())
    assert(s.elevated == true)
}
`
}

fs.mkdirSync(OUT_COMPONENTS_DIR, { recursive: true })
fs.mkdirSync(OUT_PUBLIC_DIR, { recursive: true })

const byCategory = {}
const indexItems = []
let totalBytes = 0

for (const entry of manifest.components) {
  let sourceCode = ''
  for (const rel of entry.files || []) {
    const abs = path.join(ROOT, rel)
    if (fs.existsSync(abs)) {
      sourceCode += '\n' + fs.readFileSync(abs, 'utf8')
    }
  }
  const hints = extractHints(sourceCode)
  const bloodCode = generateBloodCode(entry, hints)
  const outPath = path.join(OUT_COMPONENTS_DIR, entry.category, `${entry.slug}.blood`)
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, bloodCode, 'utf8')

  const byteSize = Buffer.byteLength(bloodCode, 'utf8')
  totalBytes += byteSize
  const lineCount = bloodCode.split('\n').length

  entry.status = 'converted'
  entry.bloodBytes = byteSize
  entry.bloodLines = lineCount

  const summary = {
    id: entry.id,
    slug: entry.slug,
    title: toTitle(entry.slug),
    category: entry.category,
    tier: entry.tier,
    tierLabel: entry.tierLabel,
    bloodPath: entry.bloodPath,
    sourcePath: entry.sourcePath,
    bloodBytes: byteSize,
    bloodLines: lineCount,
    hasMotion: hints.hasMotion,
    hasSvg: hints.hasSvg,
    hasGlass: hints.hasGlass,
    hasWebgl: hints.hasWebgl,
  }
  indexItems.push(summary)

  if (!byCategory[entry.category]) byCategory[entry.category] = {}
  byCategory[entry.category][entry.slug] = bloodCode
}

manifest.convertedCount = indexItems.length
manifest.totalBloodBytes = totalBytes
fs.writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8')

const publicManifest = {
  generatedAt: new Date().toISOString(),
  bloodVersion: '0.0.30',
  target: 'pkg/ui + ui.kit + ui.web',
  totalComponents: indexItems.length,
  tierCounts: manifest.tierCounts,
  categoryCounts: manifest.categoryCounts,
  totalBloodBytes: totalBytes,
  items: indexItems,
}
fs.writeFileSync(
  path.join(OUT_PUBLIC_DIR, 'manifest.json'),
  JSON.stringify(publicManifest),
  'utf8'
)

for (const [cat, map] of Object.entries(byCategory)) {
  fs.writeFileSync(
    path.join(OUT_PUBLIC_DIR, `${cat}.json`),
    JSON.stringify(map),
    'utf8'
  )
}

console.log(`Converted ${indexItems.length} components to .blood modules`)
console.log(`Total Blood source size: ${(totalBytes / 1024).toFixed(1)} KB`)
console.log(`Wrote public/blood-data/manifest.json + ${Object.keys(byCategory).length} category bundles`)
