#!/usr/bin/env node
/**
 * Synchronizes `THIRD-PARTY-NOTICES.md` (mobile section) and
 * `docs/MOBILE-SOURCES-AUDIT.md` directly from `public/mobile-data/manifest.json`
 * so license disclosures and staged counts can never drift.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/mobile-data/manifest.json'), 'utf8'));

// 1. Collect all excerpted repos from disk
const excerptRepos = new Map();
for (const p of m.patterns) {
  const pd = JSON.parse(fs.readFileSync(path.join(ROOT, 'public/mobile-data/patterns', `${p.slug}.json`), 'utf8'));
  for (const s of pd.snippets) {
    excerptRepos.set(s.repo, { license: s.license, url: `https://github.com/${s.repo}` });
  }
}
excerptRepos.set('radix-ui/colors', { license: 'MIT', url: 'https://github.com/radix-ui/colors' });
excerptRepos.set('meliwat/awesome-ios-design-md', { license: 'MIT', url: 'https://github.com/meliwat/awesome-ios-design-md' });

const excerptLines = [...excerptRepos.entries()]
  .sort((a, b) => a[0].localeCompare(b[0]))
  .map(([repo, v]) => `- \`${repo}\` — \`${v.license}\` (${v.url})`);

const stagedOnly = m.sources
  .filter((s) => s.status === 'staged' && s.repo && !excerptRepos.has(s.repo))
  .map((s) => `\`${s.repo}\` (${s.license})`);

const linkOnly = m.sources
  .filter((s) => s.status === 'link-only')
  .map((s) => (s.repo ? `\`${s.repo}\` (${s.license})` : s.name));

// 2. Update THIRD-PARTY-NOTICES.md
const noticesPath = path.join(ROOT, 'THIRD-PARTY-NOTICES.md');
const notices = fs.readFileSync(noticesPath, 'utf8');
const marker = '## Mobile Design Systems Hub (`/mobile`) — Approved 2027-01-01';
const idx = notices.indexOf(marker);
const base = (idx >= 0 ? notices.slice(0, idx) : notices).trimEnd();
const nextNotices = [
  base,
  '',
  marker,
  '',
  'Owner-approved policy for `/mobile` excerpts and staged references: `MIT`, `ISC`, `CC0-1.0`, `OFL-1.1`, `Apache-2.0`, `BSD-2-Clause`, `BSD-3-Clause`, `CC-BY-4.0`, `Unlicense`, `0BSD`.',
  'Full 106-source audit: `docs/MOBILE-SOURCES-AUDIT.md`. Integrity verifier: `node scripts/verify-mobile-data.mjs`.',
  '',
  `### Excerpted Upstream Sources in \`public/mobile-data/\` (${excerptRepos.size} repositories)`,
  ...excerptLines,
  '',
  `### Additional Staged Permissive Repositories in \`vendor-sources/\` (${stagedOnly.length} repositories)`,
  `- ${stagedOnly.join(', ')}`,
  '',
  `### Link-Only References (${linkOnly.length} sources — never copied or scraped)`,
  `- ${linkOnly.join(', ')}`,
  '',
].join('\n');
fs.writeFileSync(noticesPath, nextNotices);

// 3. Rewrite docs/MOBILE-SOURCES-AUDIT.md with live staged + excerpt counts
const lines = [
  '# Flawik Mobile Sources & License Audit',
  '',
  `Generated: ${m.generatedAt}`,
  '',
  `- **Total sources audited:** ${m.counts.totalSources}`,
  `- **GitHub repositories:** ${m.counts.githubRepos}`,
  `- **Approved permissive:** ${m.counts.approvedPermissive}`,
  `- **Staged locally in \`vendor-sources/\`:** ${m.counts.stagedLocally}`,
  `- **Unique repos with live excerpts/tokens/specs:** ${m.counts.uniqueExcerptRepos}`,
  `- **Link-only references:** ${m.counts.linkOnly}`,
  `- **Interactive phone-frame patterns:** ${m.counts.patterns} (${m.counts.snippets} verbatim excerpts)`,
  `- **Mobile DESIGN.md guides:** ${m.counts.guides} apps (${m.counts.guideFiles} files)`,
  `- **W3C DTCG token sets:** ${m.counts.tokenSets}`,
  '',
];

for (const cat of m.sourceCategories) {
  const rows = m.sources.filter((s) => s.category === cat);
  lines.push(`## ${cat} (${rows.length})`, '');
  lines.push('| Name | Repo / Link | Stars | License | Lang | Excerpts | Status |');
  lines.push('|---|---|---:|---|---|---:|---|');
  for (const r of rows) {
    const target = r.repo ? `[\`${r.repo}\`](${r.url})` : `[link](${r.url})`;
    const stars = typeof r.stars === 'number' ? r.stars.toLocaleString('en-US') : '—';
    const ex = r.excerptCount ? String(r.excerptCount) : '—';
    lines.push(`| ${r.name} | ${target} | ${stars} | \`${r.license}\` | ${r.language} | ${ex} | ${r.status} |`);
  }
  lines.push('');
}
fs.writeFileSync(path.join(ROOT, 'docs/MOBILE-SOURCES-AUDIT.md'), lines.join('\n'));
console.log(`Synced docs: ${excerptRepos.size} excerpted, ${stagedOnly.length} additional staged, ${linkOnly.length} link-only`);
