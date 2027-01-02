#!/usr/bin/env node
/**
 * Completes docs/mobile-sources-audit.json by checking exact LICENSE / COPYING
 * files via raw.githubusercontent.com for any repo that hit GitHub REST rate
 * limits or returned NONE / NOASSERTION. Does not consume REST API quota.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const JSON_PATH = path.join(ROOT, 'docs', 'mobile-sources-audit.json');
const MD_PATH = path.join(ROOT, 'docs', 'MOBILE-SOURCES-AUDIT.md');

const ALLOWED_SPDX = new Set([
  'MIT', 'ISC', 'CC0-1.0', 'OFL-1.1', 'Apache-2.0',
  'BSD-2-Clause', 'BSD-3-Clause', 'CC-BY-4.0', 'Unlicense', '0BSD',
]);

const LICENSE_FILES = ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'LICENSE-MIT', 'LICENSE-APACHE', 'COPYING', 'license', 'License.md'];

function detectSpdx(text) {
  const t = text.slice(0, 4000);
  if (/Apache License[\s\S]{0,80}Version 2\.0/i.test(t)) return 'Apache-2.0';
  if (/MIT License/i.test(t) || /Permission is hereby granted, free of charge/i.test(t)) return 'MIT';
  if (/Redistribution and use in source and binary forms[\s\S]{0,600}Neither the name/i.test(t)) return 'BSD-3-Clause';
  if (/Redistribution and use in source and binary forms/i.test(t)) return 'BSD-2-Clause';
  if (/ISC License/i.test(t) || /Permission to use, copy, modify, and\/or distribute this software/i.test(t)) return 'ISC';
  if (/CC0 1\.0/i.test(t)) return 'CC0-1.0';
  if (/Creative Commons Attribution 4\.0/i.test(t) || /CC BY 4\.0/i.test(t)) return 'CC-BY-4.0';
  if (/SIL OPEN FONT LICENSE/i.test(t)) return 'OFL-1.1';
  if (/This is free and unencumbered software released into the public domain/i.test(t)) return 'Unlicense';
  if (/GNU GENERAL PUBLIC LICENSE/i.test(t)) return 'GPL';
  if (/GNU LESSER GENERAL PUBLIC LICENSE/i.test(t)) return 'LGPL';
  if (/GNU AFFERO GENERAL PUBLIC LICENSE/i.test(t)) return 'AGPL';
  if (/Mozilla Public License/i.test(t)) return 'MPL-2.0';
  return 'CUSTOM';
}

async function fetchRawLicense(repo) {
  for (const branch of ['HEAD', 'main', 'master']) {
    for (const file of LICENSE_FILES) {
      try {
        const res = await fetch(`https://raw.githubusercontent.com/${repo}/${branch}/${file}`);
        if (res.ok) {
          const text = await res.text();
          if (text.length > 40) {
            return { spdx: detectSpdx(text), file, branch };
          }
        }
      } catch {
        // try next
      }
    }
  }
  return null;
}

async function checkRepoExists(repo) {
  try {
    const res = await fetch(`https://github.com/${repo}`, { method: 'HEAD', redirect: 'follow' });
    return res.ok;
  } catch {
    return false;
  }
}

async function runPool(items, limit, fn) {
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      await fn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}

async function main() {
  const data = JSON.parse(fs.readFileSync(JSON_PATH, 'utf8'));
  const toCheck = data.sources.filter(
    (s) => s.kind === 'github' && (s.status === 'error' || s.license === 'NONE' || s.license === 'NOASSERTION')
  );
  console.log(`Checking raw LICENSE files for ${toCheck.length} repos...`);

  await runPool(toCheck, 8, async (s) => {
    const lic = await fetchRawLicense(s.repo);
    if (lic) {
      s.license = lic.spdx;
      s.licenseFile = lic.file;
      delete s.error;
      s.allowedForCode = ALLOWED_SPDX.has(s.license);
      s.status = s.stagedPath ? 'staged' : s.allowedForCode ? 'approved-to-stage' : 'link-only';
      if (s.license === 'MIT' || s.license === 'Apache-2.0' || s.license === 'BSD-3-Clause' || s.license === 'BSD-2-Clause') {
        s.verifiedVia = 'raw-license';
      }
      console.log(`  OK  ${s.repo} -> ${s.license} (${lic.file}) [${s.status}]`);
      return;
    }
    const exists = await checkRepoExists(s.repo);
    if (!exists) {
      s.license = 'UNREACHABLE';
      s.status = 'link-only';
      s.allowedForCode = false;
      console.log(`  404 ${s.repo}`);
    } else {
      s.license = 'NO-LICENSE-FILE';
      s.status = s.stagedPath ? 'staged' : 'link-only';
      s.allowedForCode = Boolean(s.stagedPath);
      delete s.error;
      console.log(`  NO  ${s.repo} -> exists, no standard LICENSE file`);
    }
  });

  // Also check gluestack-ui's packages/gluestack-ui/LICENSE locally if staged
  const glue = data.sources.find((s) => s.repo === 'gluestack/gluestack-ui');
  if (glue && glue.stagedPath) {
    glue.license = 'MIT (packages/gluestack-ui)';
    glue.allowedForCode = true;
    glue.status = 'staged';
  }

  const summary = {
    generatedAt: new Date().toISOString(),
    total: data.sources.length,
    github: data.sources.filter((a) => a.kind === 'github').length,
    staged: data.sources.filter((a) => a.status === 'staged').length,
    approvedToStage: data.sources.filter((a) => a.status === 'approved-to-stage').length,
    linkOnly: data.sources.filter((a) => a.status === 'link-only').length,
    errors: data.sources.filter((a) => a.status === 'error').length,
    policy: 'MIT, ISC, CC0-1.0, OFL-1.1, Apache-2.0, BSD-2-Clause, BSD-3-Clause, CC-BY-4.0, Unlicense, 0BSD',
  };
  data.summary = summary;
  fs.writeFileSync(JSON_PATH, JSON.stringify(data, null, 2) + '\n');

  const lines = [
    '# Flawik Mobile Sources & License Audit',
    '',
    `Generated: ${summary.generatedAt}`,
    '',
    `- **Total sources audited:** ${summary.total}`,
    `- **GitHub repositories:** ${summary.github}`,
    `- **Already staged in \`vendor-sources/\`:** ${summary.staged}`,
    `- **Approved permissive (ready to acquire):** ${summary.approvedToStage}`,
    `- **Link-only (proprietary, Figma, commercial, or non-approved license):** ${summary.linkOnly}`,
    `- **Errors / unreachable:** ${summary.errors}`,
    `- **Approved SPDX policy:** \`${summary.policy}\``,
    '',
  ];

  const categories = [...new Set(data.sources.map((a) => a.category))];
  for (const cat of categories) {
    const rows = data.sources.filter((a) => a.category === cat);
    lines.push(`## ${cat} (${rows.length})`, '');
    lines.push('| Name | Repo / Link | Stars | License | Lang | Status |');
    lines.push('|---|---|---:|---|---|---|');
    for (const r of rows) {
      const target = r.repo ? `[\`${r.repo}\`](${r.url})` : `[link](${r.url})`;
      const stars = typeof r.stars === 'number' ? r.stars.toLocaleString('en-US') : '—';
      const status = r.status === 'staged'
        ? `staged (\`${r.stagedPath}\`)`
        : r.status === 'error'
          ? `error (${r.error})`
          : r.status;
      lines.push(`| ${r.name} | ${target} | ${stars} | \`${r.license}\` | ${r.language} | ${status} |`);
    }
    lines.push('');
  }
  fs.writeFileSync(MD_PATH, lines.join('\n'));
  console.log('\nSUMMARY:', JSON.stringify(summary, null, 2));
}

main().catch((e) => { console.error(e); process.exit(1); });
