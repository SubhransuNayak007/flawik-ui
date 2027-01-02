import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Play, RotateCcw } from 'lucide-react';
import { contrastRatio, wcagGrade } from '../styles/designTokens';

const EXPORT_FORMATS = [
  { id: 'dtcg', label: 'W3C DTCG JSON', ext: 'tokens.json' },
  { id: 'css', label: 'CSS / Tailwind v4', ext: 'tokens.css' },
  { id: 'swiftui', label: 'SwiftUI', ext: 'MobileTokens.swift' },
  { id: 'compose', label: 'Jetpack Compose', ext: 'MobileTokens.kt' },
  { id: 'rn', label: 'React Native', ext: 'tokens.ts' },
];

function toCamel(s) {
  return s.replace(/[-_.]([a-z0-9])/gi, (_, c) => c.toUpperCase());
}

function toPascal(s) {
  const c = toCamel(s);
  return c.charAt(0).toUpperCase() + c.slice(1);
}

function toSwiftHex(hex) {
  const clean = String(hex || '#000000').replace('#', '');
  if (clean.length === 6) return `Color(hex: 0x${clean.toUpperCase()})`;
  return `Color("${hex}")`;
}

function toComposeHex(hex) {
  const clean = String(hex || '#000000').replace('#', '');
  if (clean.length === 6) return `Color(0xFF${clean.toUpperCase()})`;
  return `Color(0xFF000000)`;
}

function parseSpringConfig(spec = '') {
  const resp = spec.match(/response:\s*([\d.]+)/);
  const damp = spec.match(/dampingFraction:\s*([\d.]+)/);
  if (resp && damp) {
    const r = Number(resp[1]);
    const d = Number(damp[1]);
    const stiffness = Math.round(Math.pow((2 * Math.PI) / Math.max(0.15, r), 2));
    const damping = Math.round(2 * d * Math.sqrt(stiffness));
    return { type: 'spring', stiffness, damping, mass: 1 };
  }
  const stiff = spec.match(/stiffness\s*[:=]\s*([\d.]+)/);
  const dr = spec.match(/dampingRatio\s*[:=]\s*([\d.]+)/);
  const dm = spec.match(/damping\s*[:=]\s*([\d.]+)/);
  if (stiff) {
    const s = Number(stiff[1]);
    const d = dr ? Math.round(2 * Number(dr[1]) * Math.sqrt(s)) : dm ? Number(dm[1]) : 30;
    return { type: 'spring', stiffness: s, damping: d, mass: 0.9 };
  }
  const bez = spec.match(/cubic-bezier\(([^)]+)\)/);
  if (bez) {
    const nums = bez[1].split(',').map((n) => Number(n.trim()));
    if (nums.length === 4 && nums.every((n) => !Number.isNaN(n))) {
      return { duration: 0.38, ease: nums };
    }
  }
  return { duration: 0.24, ease: [0.22, 1, 0.36, 1] };
}

function buildExport(tokenSet, format, dark) {
  const colors = dark ? tokenSet.colors.dark : tokenSet.colors.light;
  if (format === 'dtcg') {
    const out = {
      $schema: 'https://www.designtokens.org/tr/2025.10/',
      $description: `${tokenSet.name} — ${dark ? 'dark' : 'light'} mode`,
      color: {},
      radius: {},
      spacing: {},
      typography: {},
    };
    for (const [k, v] of Object.entries(colors)) {
      out.color[k] = { $value: v.hex, $type: 'color', $description: v.role };
    }
    for (const [k, v] of Object.entries(tokenSet.radii || {})) {
      out.radius[k] = { $value: v, $type: 'dimension' };
    }
    for (const [k, v] of Object.entries(tokenSet.spacing || {})) {
      out.spacing[k] = { $value: v, $type: 'dimension' };
    }
    for (const t of tokenSet.typography || []) {
      out.typography[t.role.toLowerCase().replace(/\s+/g, '-')] = {
        $type: 'typography',
        $value: { fontSize: t.size, lineHeight: t.lineHeight, fontWeight: t.weight, letterSpacing: t.tracking },
      };
    }
    return JSON.stringify(out, null, 2);
  }
  if (format === 'css') {
    const lines = [`/* ${tokenSet.name} (${dark ? 'Dark' : 'Light'}) */`, '@theme {'];
    for (const [k, v] of Object.entries(colors)) lines.push(`  --color-${tokenSet.id}-${k}: ${v.hex};`);
    for (const [k, v] of Object.entries(tokenSet.radii || {})) lines.push(`  --radius-${tokenSet.id}-${k}: ${v};`);
    for (const [k, v] of Object.entries(tokenSet.spacing || {})) lines.push(`  --spacing-${tokenSet.id}-${k}: ${v};`);
    lines.push('}');
    return lines.join('\n');
  }
  if (format === 'swiftui') {
    const lines = [
      'import SwiftUI',
      '',
      `// ${tokenSet.name} (${dark ? 'Dark' : 'Light'})`,
      `public enum ${toPascal(tokenSet.id)}Tokens {`,
    ];
    for (const [k, v] of Object.entries(colors)) {
      lines.push(`    public static let ${toCamel(k)} = ${toSwiftHex(v.hex)} // ${v.role}`);
    }
    lines.push('');
    for (const [k, v] of Object.entries(tokenSet.radii || {})) {
      const num = parseFloat(v);
      if (!Number.isNaN(num)) lines.push(`    public static let radius${toPascal(k)}: CGFloat = ${num}`);
    }
    lines.push('}');
    return lines.join('\n');
  }
  if (format === 'rn') {
    const lines = [
      `// ${tokenSet.name} (${dark ? 'Dark' : 'Light'})`,
      `export const ${toCamel(tokenSet.id)}Tokens = {`,
      '  colors: {',
    ];
    for (const [k, v] of Object.entries(colors)) {
      lines.push(`    '${k}': '${v.hex}', // ${v.role}`);
    }
    lines.push('  },', '  radii: {');
    for (const [k, v] of Object.entries(tokenSet.radii || {})) {
      const num = parseFloat(v);
      if (!Number.isNaN(num)) lines.push(`    '${k}': ${num},`);
    }
    lines.push('  },', '  spacing: {');
    for (const [k, v] of Object.entries(tokenSet.spacing || {})) {
      const num = parseFloat(v);
      if (!Number.isNaN(num)) lines.push(`    '${k}': ${num},`);
    }
    lines.push('  },', '} as const;');
    return lines.join('\n');
  }
  const lines = [
    'package ui.theme',
    '',
    'import androidx.compose.ui.graphics.Color',
    'import androidx.compose.ui.unit.dp',
    '',
    `// ${tokenSet.name} (${dark ? 'Dark' : 'Light'})`,
    `object ${toPascal(tokenSet.id)}Tokens {`,
  ];
  for (const [k, v] of Object.entries(colors)) {
    lines.push(`    val ${toCamel(k)} = ${toComposeHex(v.hex)} // ${v.role}`);
  }
  lines.push('');
  for (const [k, v] of Object.entries(tokenSet.radii || {})) {
    const num = parseFloat(v);
    if (!Number.isNaN(num)) lines.push(`    val radius${toPascal(k)} = ${num}.dp`);
  }
  lines.push('}');
  return lines.join('\n');
}

function buildContrastPairs(palette = {}) {
  const candidates = [
    { label: 'Primary text on canvas', fgKey: 'text-primary', bgKey: 'background' },
    { label: 'Secondary text on canvas', fgKey: 'text-secondary', bgKey: 'background' },
    { label: 'Subtle text on canvas', fgKey: 'text-subtle', bgKey: 'background' },
    { label: 'Label on primary fill', fgKey: 'on-primary', bgKey: 'primary' },
    { label: 'Primary accent on canvas', fgKey: 'primary', bgKey: 'background' },
  ];
  return candidates
    .map((c) => {
      const fg = palette[c.fgKey]?.hex;
      const bg = palette[c.bgKey]?.hex;
      if (!fg || !bg) return null;
      const ratio = contrastRatio(fg, bg);
      return { ...c, fg, bg, ratio, grade: wcagGrade(ratio) };
    })
    .filter(Boolean);
}

export default function MobileTokenExplorer({ tokenSets = [], dark = false }) {
  const [selectedId, setSelectedId] = useState(tokenSets[0]?.id || '');
  const [previewDark, setPreviewDark] = useState(dark);
  const [exportFmt, setExportFmt] = useState('dtcg');
  const [copied, setCopied] = useState('');
  const [sampleText, setSampleText] = useState('Quiet cat library');
  const [motionTick, setMotionTick] = useState(0);
  const [motionActive, setMotionActive] = useState(true);
  const [compareMode, setCompareMode] = useState(false);

  useEffect(() => {
    setPreviewDark(dark);
  }, [dark]);

  const tokenSet = useMemo(
    () => tokenSets.find((t) => t.id === selectedId) || tokenSets[0],
    [tokenSets, selectedId],
  );

  const code = useMemo(
    () => (tokenSet ? buildExport(tokenSet, exportFmt, previewDark) : ''),
    [tokenSet, exportFmt, previewDark],
  );

  if (!tokenSet) return null;

  const palette = previewDark ? tokenSet.colors.dark : tokenSet.colors.light;
  const pairs = buildContrastPairs(palette);
  const spacingMax = Math.max(
    ...Object.values(tokenSet.spacing || {}).map((v) => parseFloat(v) || 0),
    32,
  );

  const copyText = (text, key) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied((prev) => (prev === key ? '' : prev)), 1300);
    }).catch(() => {});
  };

  const downloadExport = () => {
    const fmt = EXPORT_FORMATS.find((f) => f.id === exportFmt) || EXPORT_FORMATS[0];
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tokenSet.id}-${previewDark ? 'dark' : 'light'}.${fmt.ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const replayMotion = () => {
    setMotionActive((a) => !a);
    setMotionTick((t) => t + 1);
  };

  return (
    <div className="flex flex-col gap-7 pb-12">
      {/* Selector & mode bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
          {tokenSets.map((set) => {
            const active = !compareMode && set.id === tokenSet.id;
            return (
              <button
                key={set.id}
                type="button"
                onClick={() => { setCompareMode(false); setSelectedId(set.id); }}
                aria-pressed={active}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                  active
                    ? 'border border-[var(--border)] bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {set.name}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setCompareMode((c) => !c)}
            aria-pressed={compareMode}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              compareMode
                ? 'border border-[var(--component-accent,#007aff)] bg-[var(--surface)] font-semibold text-[var(--component-accent,#007aff)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Compare systems
          </button>
        </div>

        <div className="inline-flex items-center gap-0.5 rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1">
          {[{ v: false, l: 'Light' }, { v: true, l: 'Dark' }].map(({ v, l }) => (
            <button
              key={l}
              type="button"
              onClick={() => setPreviewDark(v)}
              aria-pressed={previewDark === v}
              className={`cursor-pointer rounded-full px-3 py-1 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                previewDark === v
                  ? 'border border-[var(--border)] bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {compareMode ? (
        <section className="overflow-x-auto rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
          <table className="w-full min-w-[680px] border-collapse text-left text-[12.5px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--elevated)]">
                <th className="px-4 py-3 text-[11.5px] font-semibold text-[var(--text-subtle)]">Token role</th>
                {tokenSets.map((s) => (
                  <th key={s.id} className="px-4 py-3 text-[12.5px] font-semibold text-[var(--text-primary)]">
                    {s.name}
                    <span className="block text-[11px] font-normal text-[var(--text-subtle)]">{s.platform}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {[
                { label: 'Canvas', render: (s) => { const hex = (previewDark ? s.colors.dark : s.colors.light).background?.hex; return <span className="inline-flex items-center gap-2 font-mono text-[11.5px]"><span className="h-4 w-4 rounded border border-[var(--border-strong)]" style={{ backgroundColor: hex }} />{hex}</span>; } },
                { label: 'Surface', render: (s) => { const hex = (previewDark ? s.colors.dark : s.colors.light).surface?.hex; return <span className="inline-flex items-center gap-2 font-mono text-[11.5px]"><span className="h-4 w-4 rounded border border-[var(--border-strong)]" style={{ backgroundColor: hex }} />{hex}</span>; } },
                { label: 'Primary accent', render: (s) => { const hex = (previewDark ? s.colors.dark : s.colors.light).primary?.hex; return <span className="inline-flex items-center gap-2 font-mono text-[11.5px]"><span className="h-4 w-4 rounded border border-[var(--border-strong)]" style={{ backgroundColor: hex }} />{hex}</span>; } },
                { label: 'On-primary WCAG', render: (s) => { const pal = previewDark ? s.colors.dark : s.colors.light; const r = contrastRatio(pal['on-primary']?.hex, pal.primary?.hex); const g = wcagGrade(r); return <span className="font-mono text-[11.5px] tabular-nums">{r ? `${r.toFixed(2)}:1 ${g.label}` : '—'}</span>; } },
                { label: 'Card radius', render: (s) => <span className="font-mono text-[11.5px] tabular-nums">{s.radii?.card || s.radii?.large || s.radii?.lg || '—'}</span> },
                { label: 'Sheet / XL radius', render: (s) => <span className="font-mono text-[11.5px] tabular-nums">{s.radii?.sheet || s.radii?.extraLarge || s.radii?.xl || '—'}</span> },
                { label: 'Top heading scale', render: (s) => <span className="font-mono text-[11.5px] tabular-nums">{s.typography?.[0] ? `${s.typography[0].size} / ${s.typography[0].lineHeight}` : '—'}</span> },
                { label: 'Primary motion', render: (s) => <span className="font-mono text-[11px] text-[var(--text-secondary)]">{Object.values(s.motion || {})[0] || '—'}</span> },
              ].map((row) => (
                <tr key={row.label} className="hover:bg-[var(--elevated)]/60">
                  <td className="px-4 py-3 font-semibold text-[var(--text-primary)]">{row.label}</td>
                  {tokenSets.map((s) => (
                    <td key={s.id} className="px-4 py-3 text-[var(--text-secondary)]">{row.render(s)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : (
        <>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="max-w-2xl text-[14px] leading-relaxed text-[var(--text-secondary)]">
              {tokenSet.description}
            </p>
            <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-2.5 py-1 text-[11.5px] font-semibold text-[var(--text-secondary)]">
              {tokenSet.platform}
            </span>
          </div>

          {/* 1. WCAG 2.1 Text-on-Surface Contrast Matrix (ONLY valid text pairs!) */}
          <section aria-labelledby="contrast-heading" className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 id="contrast-heading" className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                Accessible contrast pairs
              </h3>
              <span className="text-[12px] text-[var(--text-subtle)]">
                Measured with WCAG 2.1 relative luminance math
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {pairs.map((pair) => (
                <div
                  key={pair.label}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border)] p-4"
                  style={{ backgroundColor: pair.bg, color: pair.fg }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[28px] font-semibold leading-none tracking-tight">Aa</span>
                    <span
                      className="rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] font-semibold tabular-nums"
                      style={{
                        borderColor: 'currentColor',
                        opacity: 0.9,
                      }}
                    >
                      {pair.grade.label}
                    </span>
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold leading-tight">{pair.label}</p>
                    <p className="mt-1 font-mono text-[11px] tabular-nums opacity-80">
                      {pair.ratio ? `${pair.ratio.toFixed(2)}:1` : '—'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 2. Semantic Color Tokens (Clean copyable swatches — zero bogus surface contrast badges!) */}
          <section aria-labelledby="colors-heading" className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 id="colors-heading" className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                Semantic color roles
              </h3>
              <span className="text-[12px] text-[var(--text-subtle)]">
                Click any token to copy its hex value
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {Object.entries(palette).map(([key, tok]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => copyText(tok.hex, `hex-${key}`)}
                  className="group flex cursor-pointer items-center gap-3.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 text-left transition-[border-color] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-12 w-12 shrink-0 rounded-xl border border-[var(--border-strong)]/60"
                    style={{ backgroundColor: tok.hex }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-[13px] font-semibold text-[var(--text-primary)]">{key}</span>
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">
                        {copied === `hex-${key}` ? 'Copied' : tok.hex}
                      </span>
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] text-[var(--text-secondary)]">
                      {tok.role}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* 3. Typography scale with live editable specimen */}
          <section className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                  Typography scale
                </h3>
                <p className="text-[12px] text-[var(--text-subtle)]">
                  Type a sample phrase to inspect size, line-height, weight, and tracking
                </p>
              </div>
              <input
                type="text"
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                aria-label="Typography sample text"
                placeholder="Quiet cat library"
                className="h-9 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 text-[13px] text-[var(--text-primary)] sm:w-[240px] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              />
            </div>

            <div className="divide-y divide-[var(--border)]">
              {(tokenSet.typography || []).map((row) => (
                <div key={row.role} className="grid grid-cols-1 gap-2 py-3 md:grid-cols-[150px_minmax(0,1fr)_auto] md:items-baseline md:gap-4">
                  <span className="text-[12px] font-semibold text-[var(--text-secondary)]">
                    {row.role}
                  </span>
                  <span
                    className="truncate text-[var(--text-primary)]"
                    style={{
                      fontSize: row.size,
                      fontWeight: row.weight,
                      letterSpacing: row.tracking,
                      lineHeight: 1.18,
                    }}
                  >
                    {sampleText || row.role}
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">
                    <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5">{row.size}</span>
                    <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5">lh {row.lineHeight}</span>
                    <span className="rounded-md border border-[var(--border)] bg-[var(--sunken)] px-1.5 py-0.5">w{row.weight}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Corner Radii (Large proportional cards!) + Spacing Ruler */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                Corner radii
              </h3>
              <p className="mb-4 text-[12px] text-[var(--text-subtle)]">
                Scaled architectural surfaces so every radius reads distinctly
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {Object.entries(tokenSet.radii || {}).map(([k, v]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => copyText(v, `rad-${k}`)}
                    className="group flex cursor-pointer flex-col items-start gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--sunken)] p-3 text-left transition-[border-color] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                  >
                    <div
                      aria-hidden="true"
                      className="h-14 w-full border-2 border-[var(--component-accent,#007aff)] bg-[var(--surface)]"
                      style={{ borderRadius: v }}
                    />
                    <div className="flex w-full items-baseline justify-between gap-2">
                      <span className="truncate text-[12px] font-semibold text-[var(--text-primary)]">{k}</span>
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">
                        {copied === `rad-${k}` ? 'Copied' : v}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            <div className="flex flex-col gap-5">
              <section className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5">
                <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                  Spacing scale
                </h3>
                <p className="mb-4 text-[12px] text-[var(--text-subtle)]">
                  Proportional rhythm ruler across padding and layout gaps
                </p>
                <div className="flex flex-col gap-2.5">
                  {Object.entries(tokenSet.spacing || {}).map(([k, v]) => {
                    const num = parseFloat(v) || 0;
                    const pct = Math.max(4, Math.min(100, Math.round((num / spacingMax) * 100)));
                    return (
                      <div key={k} className="grid grid-cols-[44px_minmax(0,1fr)_48px] items-center gap-3 text-[12px]">
                        <span className="font-mono font-semibold text-[var(--text-primary)]">{k}</span>
                        <div className="h-3 overflow-hidden rounded-full bg-[var(--sunken)]">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${pct}%`, backgroundColor: 'var(--component-accent-fill, #0071EB)' }}
                          />
                        </div>
                        <span className="text-right font-mono text-[11.5px] tabular-nums text-[var(--text-subtle)]">{v}</span>
                      </div>
                    );
                  })}
                </div>
              </section>

              {tokenSet.motion ? (
                <section className="rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--text-primary)]">
                        Spring & easing lab
                      </h3>
                      <p className="text-[12px] text-[var(--text-subtle)]">
                        Preview settling feel across native physics presets
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={replayMotion}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                    >
                      {motionTick % 2 === 0 ? <Play className="h-3 w-3" aria-hidden="true" /> : <RotateCcw className="h-3 w-3" aria-hidden="true" />}
                      Replay
                    </button>
                  </div>
                  <div className="flex flex-col gap-3">
                    {Object.entries(tokenSet.motion).map(([k, v]) => {
                      const transition = parseSpringConfig(v);
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={replayMotion}
                          className="flex cursor-pointer flex-col gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3 text-left transition-[border-color] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">{k}</span>
                            <span className="font-mono text-[10.5px] text-[var(--text-subtle)]">{v}</span>
                          </div>
                          <div className="relative h-7 w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] px-1.5 py-1">
                            <motion.div
                              animate={{ x: motionActive ? 'calc(100% - 20px)' : '0%' }}
                              transition={transition}
                              className="h-4 w-full"
                            >
                              <span
                                className="block h-4 w-4 rounded-full"
                                style={{ backgroundColor: 'var(--component-accent-fill, #0071EB)' }}
                              />
                            </motion.div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ) : null}
            </div>
          </div>
        </>
      )}

      {/* Multi-format Exporter */}
      <section className="overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-3.5 py-2.5">
          <div className="flex flex-wrap gap-1">
            {EXPORT_FORMATS.map((fmt) => (
              <button
                key={fmt.id}
                type="button"
                onClick={() => setExportFmt(fmt.id)}
                aria-pressed={exportFmt === fmt.id}
                className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                  exportFmt === fmt.id
                    ? 'bg-[var(--sunken)] font-semibold text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {fmt.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => copyText(code, 'export')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
            >
              {copied === 'export' ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              {copied === 'export' ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={downloadExport}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-semibold text-[#FFFFFF] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
              style={{ backgroundColor: 'var(--component-accent-fill, #0071EB)' }}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download
            </button>
          </div>
        </div>
        <pre className="max-h-[360px] overflow-auto bg-[var(--sunken)] p-4 font-mono text-[12px] leading-[1.6] text-[var(--text-primary)]">
          <code>{code}</code>
        </pre>
      </section>
    </div>
  );
}
