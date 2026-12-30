/**
 * Pure utility engine for Flawik's `/styles` DESIGN.md showcase:
 * - Accurate WCAG 2.1 relative luminance & contrast ratio math
 * - Reference resolution for `{typography.*}` / `{rounded.*}` in brand.components
 * - Export generators: Tailwind v4 `@theme`, W3C Design Tokens JSON, AI Agent Prompt
 * - Safe structured section parser for DESIGN.md markdown (zero HTML injection)
 */

export function parseHex(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const clean = raw.trim().replace(/^#/, '');
  if (!/^[0-9a-f]{3,8}$/i.test(clean)) return null;
  if (clean.length === 3 || clean.length === 4) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return { r, g, b, a: clean.length === 4 ? parseInt(clean[3] + clean[3], 16) / 255 : 1 };
  }
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const a = clean.length === 8 ? parseInt(clean.slice(6, 8), 16) / 255 : 1;
  return { r, g, b, a };
}

export function relativeLuminance(hex) {
  const rgb = parseHex(hex);
  if (!rgb) return null;
  const chan = (c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * chan(rgb.r) + 0.7152 * chan(rgb.g) + 0.0722 * chan(rgb.b);
}

export function contrastRatio(hexA, hexB) {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  if (l1 === null || l2 === null) return null;
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function wcagGrade(ratio) {
  if (ratio === null || Number.isNaN(ratio)) return { label: 'N/A', pass: false };
  if (ratio >= 7) return { label: 'AAA', pass: true };
  if (ratio >= 4.5) return { label: 'AA', pass: true };
  if (ratio >= 3) return { label: 'AA Large', pass: true };
  return { label: 'Low', pass: false };
}

export function isLightColor(hex) {
  const lum = relativeLuminance(hex);
  return lum !== null ? lum > 0.45 : true;
}

export function resolveTokenRef(val, brand) {
  if (typeof val !== 'string') return val;
  const m = val.match(/^\{([a-z0-9-]+)\.([a-z0-9-]+)\}$/i);
  if (!m) return val;
  const [, group, key] = m;
  const source = brand?.[group]?.[key];
  return source ?? val;
}

export function buildContrastPairs(brand) {
  const c = brand?.colors || {};
  const p = brand?.preview || {};
  const bg = c.background || p.bg;
  const surface = c.surface || p.surface || bg;
  const onBg = c['on-background'] || c['on-surface'] || p.text;
  const onSurface = c['on-surface'] || p.text;
  const muted = c['on-surface-variant'] || c['on-surface-muted'] || p.muted;
  const primary = c.primary || p.accent;
  const onPrimary = c['on-primary'] || p.onAccent;

  const candidates = [
    { role: 'Body on background', fg: onBg, bg },
    { role: 'Text on surface', fg: onSurface, bg: surface },
    { role: 'Muted on surface', fg: muted, bg: surface },
    { role: 'Primary on background', fg: primary, bg },
    { role: 'Label on primary', fg: onPrimary, bg: primary },
  ];

  return candidates
    .filter((pair) => pair.fg && pair.bg)
    .map((pair) => {
      const ratio = contrastRatio(pair.fg, pair.bg);
      return { ...pair, ratio, grade: wcagGrade(ratio) };
    });
}

export function groupColorTokens(colors = {}) {
  const entries = Object.entries(colors);
  const groups = {
    Surfaces: [],
    Text: [],
    Accents: [],
    Borders: [],
    Other: [],
  };
  for (const [name, hex] of entries) {
    const k = name.toLowerCase();
    if (/background|surface|overlay/.test(k) && !/^on-/.test(k)) groups.Surfaces.push([name, hex]);
    else if (/^on-|text|ink|muted|subtle/.test(k)) groups.Text.push([name, hex]);
    else if (/primary|secondary|tertiary|accent|brand|link/.test(k)) groups.Accents.push([name, hex]);
    else if (/outline|border|divider|line/.test(k)) groups.Borders.push([name, hex]);
    else groups.Other.push([name, hex]);
  }
  return Object.entries(groups).filter(([, list]) => list.length > 0);
}

export function buildTailwindV4Theme(brand) {
  const slug = (brand?.host || 'brand').replace(/[^a-z0-9]/gi, '-').toLowerCase();
  const lines = [`/* Tailwind v4 @theme generated from ${brand?.name || slug} (${brand?.host || ''}) */`, '@theme inline {'];
  for (const [k, v] of Object.entries(brand?.colors || {})) {
    lines.push(`  --color-${slug}-${k}: ${v};`);
  }
  for (const [k, v] of Object.entries(brand?.rounded || {})) {
    lines.push(`  --radius-${slug}-${k}: ${v};`);
  }
  for (const [k, v] of Object.entries(brand?.spacing || {})) {
    lines.push(`  --spacing-${slug}-${k}: ${v};`);
  }
  if (brand?.fonts?.length) {
    lines.push(`  --font-${slug}-sans: "${brand.fonts[0]}", ui-sans-serif, system-ui, sans-serif;`);
  }
  lines.push('}');
  return lines.join('\n');
}

export function buildW3CTokensJson(brand) {
  const color = {};
  for (const [k, v] of Object.entries(brand?.colors || {})) {
    color[k] = { $type: 'color', $value: v };
  }
  const radius = {};
  for (const [k, v] of Object.entries(brand?.rounded || {})) {
    radius[k] = { $type: 'dimension', $value: v };
  }
  const spacing = {};
  for (const [k, v] of Object.entries(brand?.spacing || {})) {
    spacing[k] = { $type: 'dimension', $value: v };
  }
  const typography = {};
  for (const [k, spec] of Object.entries(brand?.typography || {})) {
    typography[k] = { $type: 'typography', $value: spec };
  }
  return JSON.stringify(
    {
      $schema: 'https://tr.designtokens.org/format/',
      $description: `${brand?.name} (${brand?.host}) — measured by Sitepeel (CC BY 4.0)`,
      color,
      radius,
      spacing,
      typography,
    },
    null,
    2,
  );
}

export function buildAgentPrompt(brand) {
  const p = brand?.preview || {};
  const fonts = brand?.fonts?.length ? brand.fonts.join(', ') : 'system sans-serif';
  return [
    `Apply the ${brand?.name} (${brand?.host}) visual design system to this UI.`,
    '',
    'Core tokens:',
    `- Theme: ${brand?.theme || 'light'}`,
    `- Typeface: ${fonts}`,
    `- Background: ${p.bg || 'auto'}`,
    `- Surface: ${p.surface || 'auto'}`,
    `- Primary text: ${p.text || 'auto'}`,
    `- Muted text: ${p.muted || 'auto'}`,
    `- Border: ${p.border || 'auto'}`,
    `- Primary accent: ${p.accent || 'auto'} (label: ${p.onAccent || 'auto'})`,
    `- Default radius: ${p.radius || '8px'}`,
    '',
    `Fetch the full measured DESIGN.md spec:`,
    `curl -o DESIGN.md ${brand?.rawUrl || ''}`,
    '',
    'Rules:',
    '1. Source every color, border radius, and spacing step from these tokens via CSS custom properties.',
    '2. Preserve contrast ratios >= 4.5:1 for body text and button labels.',
    '3. Match the corner radius and surface elevation language across cards, inputs, and buttons.',
    '4. Respect prefers-reduced-motion and ensure crisp :focus-visible outlines on interactive controls.',
  ].join('\n');
}

export function parseMarkdownSections(md = '') {
  const withoutFrontmatter = String(md)
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, '')
    .trimStart();
  const lines = withoutFrontmatter.split(/\r?\n/);
  const sections = [];
  let current = null;

  for (const line of lines) {
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      if (current) sections.push(current);
      const title = h2[1].trim();
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      current = { id, title, lines: [] };
      continue;
    }
    if (/^#\s+/.test(line) && (!current || current.lines.every((l) => !l.trim()))) {
      continue;
    }
    if (!current) {
      if (!line.trim()) continue;
      current = { id: 'intro', title: 'Summary', lines: [] };
    }
    current.lines.push(line);
  }
  if (current) sections.push(current);
  return sections.filter((s) => s.lines.some((l) => l.trim().length > 0));
}
