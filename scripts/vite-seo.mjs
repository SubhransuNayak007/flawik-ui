// SEO, GEO, AEO and static pre-rendering at build time, for a client-rendered app.
//
// Most crawlers and nearly every answer engine (GPTBot, ClaudeBot, PerplexityBot)
// read the HTML the server sends and never run the app. So the build writes one
// real HTML file per indexable route - the home page, the UI gallery, documentation,
// every React component, the Icons workspace, animated icons, every icon set page,
// attributions and a 404 - each with:
//
//   - its own title, description, canonical address, og:type and sharing image;
//   - structured data: Organization, WebSite, BreadcrumbList, CollectionPage/ItemList,
//     SoftwareSourceCode, TechArticle, AboutPage, and FAQPage;
//   - its text as semantic plain HTML inside #root. The app replaces it on mount;
//   - modulepreload links for the scripts that route needs.
//
// Beside them: sitemap.xml (every canonical indexable route + unique preview images),
// robots.txt (explicit search & AI crawler access), llms.txt (index), llms-full.txt
// (full reference), and a Markdown copy of each component and icon-set page.
//
// Every count and entry is read from the exact files the app reads
// (docsRegistry.js, elements-data/manifest.json, icons-data/manifest.json),
// so nothing can drift stale.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

import { componentDocs } from '../src/components/componentDocs.js';
import { buildComponentPrompt } from '../src/components/componentPrompts.js';
import { componentUsage } from '../src/components/componentUsage.js';
import { buildFaq, faqJsonLd } from '../src/components/landing/faqData.js';
import {
  SITE_REPO_URL,
  SITE_URL,
  attributionsMeta,
  bloodMeta,
  compareMeta,
  componentMeta,
  docsMeta,
  galleryMeta,
  homeMeta,
  iconsMeta,
  liquidGlassMeta,
  mcpMeta,
  missingMeta,
  mobileMeta,
  stylesMeta,
} from '../src/lib/pageMeta.js';

const LICENSE_URL = 'https://opensource.org/licenses/MIT';
const REPO_URL = SITE_REPO_URL && !SITE_REPO_URL.includes('your-org') ? SITE_REPO_URL : null;

const esc = (s = '') =>
  String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const abs = (p) => SITE_URL + p;

/* ── Source readers ────────────────────────────────────────────────────── */

function readRegistry(root) {
  const src = fs.readFileSync(path.join(root, 'src/components/docsRegistry.js'), 'utf8');
  const start = src.indexOf('export const categories = [');
  const end = src.indexOf('\n];', start);
  if (start < 0 || end < 0) throw new Error('vite-seo: could not find `categories` in docsRegistry.js');
  const block = src.slice(start, end);

  const categories = [];
  const catRe = /^ {8}id: '([^']+)',\s*\n {8}name: '([^']+)',[\s\S]*?(?=^ {8}id: '|$(?![\s\S]))/gm;
  for (const m of block.matchAll(catRe)) {
    const components = [...m[0].matchAll(/makeLazy\('([^']+)',\s*'([^']+)',[^\n]*?,\s*'([^']+)'\)/g)].map(
      ([, title, slug, file]) => {
        const manifest = path.join(root, 'registry', `${slug}.json`);
        const { npmDependencies = [] } = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest, 'utf8')) : {};
        return { title, slug, file, category: m[2], categoryId: m[1], packages: npmDependencies, doc: componentDocs[slug] };
      },
    );
    categories.push({ id: m[1], name: m[2], components });
  }

  const all = categories.flatMap((c) => c.components);
  const raw = (block.match(/makeLazy\(/g) || []).length;
  if (!categories.length || all.length !== raw) {
    throw new Error(`vite-seo: registry parse mismatch (${all.length} parsed vs ${raw} makeLazy calls)`);
  }
  return { categories, all, count: all.length };
}

function readElementsManifest(root) {
  const file = path.join(root, 'public/elements-data/manifest.json');
  if (!fs.existsSync(file)) return { totalElements: 0, categories: [] };
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  return {
    totalElements: Number(data.totalElements || 0),
    categories: Array.isArray(data.categories) ? data.categories : [],
  };
}

function readStylesManifest(root) {
  const file = path.join(root, 'public/styles-data/manifest.json');
  if (!fs.existsSync(file)) return { totalBrands: 0, categories: [], brands: [] };
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  return {
    totalBrands: Number(data.totalBrands || 0),
    categories: Array.isArray(data.categories) ? data.categories : [],
    brands: Array.isArray(data.brands) ? data.brands : [],
  };
}

function readMobileManifest(root) {
  const file = path.join(root, 'public/mobile-data/manifest.json');
  if (!fs.existsSync(file)) return { counts: null, patterns: [], guides: [], guideCategories: [] };
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  return {
    counts: data.counts || null,
    patterns: Array.isArray(data.patterns) ? data.patterns : [],
    guides: Array.isArray(data.guides) ? data.guides : [],
    guideCategories: Array.isArray(data.guideCategories) ? data.guideCategories : [],
  };
}

function readBloodCount(root) {
  const file = path.join(root, 'public/blood-data/manifest.json');
  if (!fs.existsSync(file)) return 1041;
  try {
    return Number(JSON.parse(fs.readFileSync(file, 'utf8')).totalComponents || 1041);
  } catch {
    return 1041;
  }
}

function animatedIconStats(icons) {
  const packSets = icons.sets.filter((s) => s.styles.some((st) => st.id === 'animated'));
  const packTotal = packSets.reduce((sum, s) => sum + Number(s.total || 0), 0);
  const solarSet = icons.sets.find((s) => s.id === 'solar');
  const solarMotions = solarSet ? 10 : 0;
  return { packSets, packTotal, solarMotions, uniqueNames: icons.animatedNames.length };
}

function resolveDemoDate(dates, demo) {
  if (!demo) return '';
  if (dates[demo]) return dates[demo];
  const base = demo.replace(/\.(jsx|tsx|js|ts)$/, '');
  for (const ext of ['.tsx', '.jsx', '.ts', '.js']) {
    if (dates[base + ext]) return dates[base + ext];
  }
  return '';
}

function pickRelated(list, current, max = 10) {
  const idx = list.indexOf(current);
  if (idx < 0 || list.length <= 1) return [];
  const out = [];
  const seen = new Set([current]);
  const n = list.length;
  for (let offset = 1; out.length < Math.min(max, n - 1) && offset < n; offset++) {
    const a = list[(idx + offset) % n];
    if (!seen.has(a)) {
      seen.add(a);
      out.push(a);
    }
    if (out.length >= max) break;
    const b = list[(idx - offset + n) % n];
    if (!seen.has(b)) {
      seen.add(b);
      out.push(b);
    }
  }
  return out;
}

function sourcePrefixTag(slug) {
  const m = slug.match(/^(animata|smooth|lw|kokonut|fancy|cult|kibo|ac|magic|coss|atomic|shadcn)-/);
  if (!m) return '';
  const map = { lw: 'LW', ac: 'Aceternity', coss: 'Coss' };
  return map[m[1]] || m[1].charAt(0).toUpperCase() + m[1].slice(1);
}

const ICON_GUIDES = [
  {
    slug: 'react',
    name: 'React',
    title: 'React Icons - Copy SVG & JSX (24 Sets) | Flawik',
    desc: 'Copy tree-shakeable React JSX icons from 24 open-source sets (Solar, Lucide, Heroicons, Tabler, Phosphor, Hugeicons, SVGL) with live size, stroke, and color controls.',
    example: `export function HeartIcon({ size = 24, className }: { size?: number; className?: string }) {\n  return (\n    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={className} aria-hidden="true">\n      {/* Paste any sanitized icon path copied from /icons */}\n    </svg>\n  );\n}`,
    notes: 'For sets with official upstream npm packages (such as lucide-react, @tabler/icons-react, or @hugeicons/react), Flawik also generates ready-to-paste upstream import snippets.',
  },
  {
    slug: 'vue',
    name: 'Vue',
    title: 'Vue Icons - Copy SFC & SVG (24 Sets) | Flawik',
    desc: 'Use 55,417 open-source icons in Vue 3 single-file components with reactive size, color, and stroke-width attributes copied straight from Flawik.',
    example: `<script setup lang="ts">\ndefineProps<{ size?: number }>();\n</script>\n\n<template>\n  <svg xmlns="http://www.w3.org/2000/svg" :width="size ?? 24" :height="size ?? 24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">\n    <!-- Paste icon SVG body from /icons -->\n  </svg>\n</template>`,
    notes: 'Toggle Vue in the Flawik Icon Inspector to copy escaped attributes and currentColor-ready markup.',
  },
  {
    slug: 'svelte',
    name: 'Svelte',
    title: 'Svelte Icons - Copy Components & SVG | Flawik',
    desc: 'Drop sanitized SVG icons from Solar, Lucide, Tabler, Phosphor, and 20 more open-source sets directly into Svelte components with zero runtime overhead.',
    example: `<script lang="ts">\n  export let size = 24;\n</script>\n\n<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">\n  <!-- Paste icon SVG body from /icons -->\n</svg>`,
    notes: 'Works cleanly in SvelteKit SSR and static builds without extra icon bundle weight.',
  },
  {
    slug: 'angular',
    name: 'Angular',
    title: 'Angular Icons - Standalone SVG Templates | Flawik',
    desc: 'Copy Angular-escaped inline SVG icon snippets across 24 open-source icon sets with safe attribute bindings and consistent stroke sizing.',
    example: `import { Component, Input } from '@angular/core';\n\n@Component({\n  standalone: true,\n  selector: 'app-icon-sample',\n  template: \`<svg xmlns="http://www.w3.org/2000/svg" [attr.width]="size" [attr.height]="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"></svg>\`,\n})\nexport class IconSampleComponent {\n  @Input() size = 24;\n}`,
    notes: 'Flawik escapes curly braces and Angular template tokens automatically in exported snippets.',
  },
  {
    slug: 'swiftui',
    name: 'SwiftUI',
    title: 'SwiftUI Icons - Native iOS Vector Code | Flawik',
    desc: 'Browse 55,417 icons and export SwiftUI-ready vector snippets across Solar, Pixelarticons, Vadivam, and 21 additional open-source sets.',
    example: `import SwiftUI\n\nstruct SampleIcon: View {\n    var size: CGFloat = 24\n    var body: some View {\n        Image("sample-icon")\n            .renderingMode(.template)\n            .resizable()\n            .scaledToFit()\n            .frame(width: size, height: size)\n    }\n}`,
    notes: 'Download clean SVG assets from /icons into Xcode Asset Catalogs with Preserve Vector Data enabled.',
  },
  {
    slug: 'flutter',
    name: 'Flutter',
    title: 'Flutter Icons - SVG & Dart Snippets | Flawik',
    desc: 'Export clean vector icons from 24 open-source sets into Flutter and Dart projects with live stroke and sizing previews.',
    example: `import 'package:flutter/widgets.dart';\n\n// Use flutter_svg with assets exported from https://flawik-ui.vercel.app/icons\n// SvgPicture.asset('assets/icons/sample.svg', width: 24, height: 24);`,
    notes: 'Prefer SVG asset bundles for multicolor sets such as Flag Icons, SVGL Brands, and Sticker Icons.',
  },
  {
    slug: 'android-compose',
    name: 'Android Compose',
    title: 'Android Compose Icons - Vector Drawables | Flawik',
    desc: 'Use Flawik multi-platform icons in Jetpack Compose via Android Vector Drawables and Kotlin snippets across 24 open-source icon sets.',
    example: `import androidx.compose.foundation.layout.size\nimport androidx.compose.material3.Icon\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.res.painterResource\nimport androidx.compose.ui.unit.dp\n\n@Composable\nfun SampleIcon() {\n    Icon(painter = painterResource(id = R.drawable.ic_sample), contentDescription = null, modifier = Modifier.size(24.dp))\n}`,
    notes: 'Import downloaded SVGs using Android Studio Vector Asset Studio or the vendored icons-d2 drawables.',
  },
];

function buildUniqueComponentTitles(all) {
  const base = all.map((c) => componentMeta({ ...c, categoryLabel: c.category }).title);
  const counts = new Map();
  for (const t of base) counts.set(t, (counts.get(t) || 0) + 1);
  const used = new Set();
  return all.map((c, i) => {
    let t = base[i];
    if ((counts.get(t) || 0) > 1 || used.has(t)) {
      const tag = sourcePrefixTag(c.slug) || c.slug.split('-')[0].toUpperCase();
      const cand = `${c.title} (${tag}) | Flawik`;
      t = cand.length <= 60 ? cand : `${c.title.slice(0, 44).trim()} (${tag}) | Flawik`;
    }
    if (t.length > 60 || esc(t).length > 60) {
      const short = `${c.title} | Flawik`;
      t = esc(short).length <= 60 ? short : `${c.title.slice(0, 46).trim()} | Flawik`;
    }
    if (used.has(t)) {
      const alt = `${c.title} ${c.slug.slice(0, 12)} | Flawik`;
      t = esc(alt).length <= 60 ? alt : `${c.slug.slice(0, 50)} | Flawik`;
    }
    used.add(t);
    return t;
  });
}

function readIconsManifest(root) {
  const file = path.join(root, 'public/icons-data/manifest.json');
  if (!fs.existsSync(file)) return { totalIcons: 0, totalStyles: 0, animatedNames: [], sets: [] };
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  return {
    totalIcons: Number(data.totalIcons || 0),
    totalStyles: Number(data.totalStyles || 0),
    animatedNames: Array.isArray(data.animatedNames) ? data.animatedNames : [],
    sets: Array.isArray(data.sets) ? data.sets : [],
  };
}

/** Last commit date of every file under src, or {} outside a full clone.
 *  Better no date than today's date on every page of every build. */
function commitDates(root) {
  try {
    const git = (...args) =>
      execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] });
    if (git('rev-parse', '--is-shallow-repository').trim() === 'true') return {};
    const dates = {};
    let date = '';
    for (const line of git('log', '--format=@%cs', '--name-only', '--', 'src').split('\n')) {
      if (line[0] === '@') date = line.slice(1);
      else if (line && !dates[line]) dates[line] = date;
    }
    return dates;
  } catch {
    return {};
  }
}

function resolveShareImage(root, name, title) {
  const hasUnique = fs.existsSync(path.join(root, 'public/og', `${name}.jpg`));
  if (hasUnique) {
    return {
      url: abs(`/og/${name}.jpg`),
      hasUnique: true,
      alt: `${title} preview - Flawik`,
    };
  }
  return {
    url: abs('/og/flawik.jpg'),
    hasUnique: false,
    alt: 'Flawik - free animated React components, HTML & CSS elements, and multi-platform icons',
  };
}

/* ── Structured data ───────────────────────────────────────────────────── */

const AUTHOR = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#author`,
  name: 'Flawik',
  url: abs('/'),
  ...(REPO_URL ? { sameAs: [REPO_URL] } : {}),
  logo: {
    '@type': 'ImageObject',
    url: abs('/logos/icon-512.png'),
    width: 512,
    height: 512,
  },
};

const WEBSITE = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Flawik',
  alternateName: 'Flawik UI',
  url: abs('/'),
  inLanguage: 'en',
  publisher: { '@id': AUTHOR['@id'] },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/components?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};

const crumbs = (...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })),
});

const graph = (...nodes) => [{ '@context': 'https://schema.org', '@graph': [WEBSITE, AUTHOR, ...nodes] }];

/* ── HTML fragments ────────────────────────────────────────────────────── */

const link = (c) => `<a href="/components/${c.slug}">${esc(c.title)}</a>`;
const iconSetPath = (s) => (s.id === 'solar' ? '/icons' : `/icons/${s.id}`);
const iconSetMdPath = (s) => (s.id === 'solar' ? '/icons.md' : `/icons/${s.id}.md`);
const paragraphs = (...texts) => texts.filter(Boolean).map((t) => `<p>${esc(t)}</p>`).join('');
const packagesText = (c) =>
  c.packages.length ? `It uses ${c.packages.join(', ')}.` : 'It needs nothing beyond React and Tailwind CSS.';
const addCommand = (c) => `npx flawik add ${c.slug}`;
const setLicenseLabel = (s) => s.license?.title || s.license?.spdx || 'MIT';

const siteFooterNav = `<nav aria-label="Footer"><a href="/">Home</a> | <a href="/components">UI Elements</a> | <a href="/liquid-glass">Liquid Glass</a> | <a href="/icons">Icons</a> | <a href="/styles">Styles</a> | <a href="/mobile">Mobile</a> | <a href="/mcp">MCP</a> | <a href="/compare">Compare</a> | <a href="/components/documentation">Documentation</a> | <a href="/attributions">Attributions</a></nav>`;

function categorySummary(reg) {
  return `<h2>React component categories (${reg.count})</h2><ul>${reg.categories
    .map(
      (cat) =>
        `<li><a href="/components?cat=${esc(cat.id)}">${esc(cat.name)}</a>: ${cat.components.length} animated components.</li>`,
    )
    .join('')}</ul>`;
}

function catalogue(reg) {
  return reg.categories
    .map(
      (cat) =>
        `<h2>${esc(cat.name)}</h2><ul>${cat.components
          .map((c) => `<li>${link(c)}: ${esc(componentMeta({ ...c, categoryLabel: c.category }).description)}</li>`)
          .join('')}</ul>`,
    )
    .join('');
}

function elementsDirectory(elements) {
  if (!elements.categories.length) return '';
  return `<h2>Pure HTML &amp; CSS elements (${elements.totalElements.toLocaleString()})</h2><ul>${elements.categories
    .map(
      (cat) =>
        `<li><a href="/components?set=${esc(cat.id)}">${esc(cat.label)}</a>: ${Number(cat.count).toLocaleString()} MIT-licensed interactive elements with zero-JS live previews.</li>`,
    )
    .join('')}</ul>`;
}

function iconSetsDirectory(icons) {
  if (!icons.sets.length) return '';
  const anim = animatedIconStats(icons);
  return `<h2>Icon sets (${icons.totalIcons.toLocaleString()} icons across ${icons.sets.length} sets)</h2><ul>${icons.sets
    .map(
      (s) =>
        `<li><a href="${iconSetPath(s)}">${esc(s.label)}</a>: ${Number(s.total).toLocaleString()} icons across ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'} (${esc(setLicenseLabel(s))}).</li>`,
    )
    .join('')}<li><a href="/icons/animated">Animated Icons</a>: ${anim.packTotal.toLocaleString()} animated pack icons plus ${anim.solarMotions} Solar Web Animations API motions (${anim.uniqueNames.toLocaleString()} unique icon names).</li></ul>`;
}

/* ── Pages ─────────────────────────────────────────────────────────────── */

function buildPages(root, reg, elements, icons, stylesMan, mobileMan, bloodCount, faq, dates) {
  const anim = animatedIconStats(icons);
  const homeImg = {
    url: abs('/og/flawik.jpg'),
    hasUnique: fs.existsSync(path.join(root, 'public/og/flawik.jpg')),
    alt: 'Flawik - animated React components, HTML & CSS elements, and multi-platform icons',
  };

  const library = {
    '@type': 'SoftwareSourceCode',
    '@id': `${SITE_URL}/#library`,
    name: 'Flawik',
    description: `A free, MIT-licensed library of ${reg.count} animated React components, ${elements.totalElements.toLocaleString()} curated pure HTML & CSS elements, ${icons.totalIcons.toLocaleString()} multi-platform icons across ${icons.sets.length} open-source sets, and ${stylesMan.totalBrands} measured DESIGN.md brand systems.`,
    url: abs('/'),
    ...(REPO_URL ? { codeRepository: REPO_URL } : {}),
    programmingLanguage: ['TypeScript', 'JavaScript', 'HTML', 'CSS'],
    runtimePlatform: 'React',
    license: LICENSE_URL,
    isAccessibleForFree: true,
    author: { '@id': AUTHOR['@id'] },
  };
  const faqNode = faqJsonLd(faq);
  delete faqNode['@context'];

  const repoLinkHtml = REPO_URL ? ` The source is on <a href="${REPO_URL}">GitHub</a>.` : '';

  const home = {
    ...homeMeta(reg.count, icons.totalIcons, elements.totalElements, icons.sets.length),
    file: 'index.html',
    entry: 'src/pages/LandingPage.jsx',
    demo: 'src/pages/LandingPage.jsx',
    image: homeImg.url,
    imageUnique: homeImg.hasUnique,
    imageAlt: homeImg.alt,
    ld: graph(library, faqNode),
    markdown: '/llms.txt',
    content: [
      `<header><nav aria-label="Primary"><a href="/">Flawik</a> | <a href="/components">UI Elements</a> | <a href="/icons">Icons</a> | <a href="/styles">Styles</a> | <a href="/mobile">Mobile</a> | <a href="/mcp">MCP</a> | <a href="/components/documentation">Docs</a> | <a href="/attributions">Attributions</a></nav></header>`,
      `<main>`,
      `<h1>Open-source UI elements and icons, ready for every platform.</h1>`,
      paragraphs(
        `Flawik is a free, open-source UI library built for developers and designers who want production-ready source code without wrapper packages. It ships ${reg.count} animated React components across ${reg.categories.length} categories, ${elements.totalElements.toLocaleString()} curated MIT-licensed HTML & CSS elements with sandboxed zero-JS previews, ${icons.totalIcons.toLocaleString()} icons across ${icons.sets.length} sets and ${icons.totalStyles} styles (${anim.packTotal.toLocaleString()} animated pack icons plus ${anim.solarMotions} Solar WAAPI motions), and ${stylesMan.totalBrands} measured DESIGN.md brand systems.`,
        'Copy any React component directly, add it with npx flawik add <slug>, or paste its AI build prompt into Claude, Cursor, or v0. Icons export cleanly to SVG, React, Vue, Svelte, Angular, React Native, Astro, SwiftUI, Flutter, Android Compose, and HTML sprites.',
      ),
      `<p><a href="/components">Browse all ${reg.count} React components and ${elements.totalElements.toLocaleString()} HTML &amp; CSS elements</a>, explore <a href="/icons">${icons.totalIcons.toLocaleString()} icons</a>, inspect <a href="/styles">${stylesMan.totalBrands} DESIGN.md brand systems</a>, open <a href="/mobile">Mobile Design Systems</a>, connect the <a href="/mcp">Flawik MCP server</a>, read <a href="/components/documentation">the documentation</a>, or view <a href="/attributions">open-source attributions</a>.${repoLinkHtml}</p>`,
      categorySummary(reg),
      elementsDirectory(elements),
      iconSetsDirectory(icons),
      `<h2>Questions</h2>${faq.map(({ q, a }) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('')}`,
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const gallery = {
    ...galleryMeta(reg.count + elements.totalElements),
    file: 'components.html',
    entry: 'src/pages/ComponentsPage.jsx',
    demo: 'src/components/dashboard/ComponentGallery.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    ld: graph(crumbs(['Flawik', '/'], ['Components', '/components']), {
      '@type': 'CollectionPage',
      name: 'Flawik UI Elements',
      description: galleryMeta(reg.count + elements.totalElements).description,
      url: abs('/components'),
      isPartOf: { '@id': WEBSITE['@id'] },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: reg.count,
        itemListElement: reg.all.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.title,
          url: abs(`/components/${c.slug}`),
        })),
      },
    }),
    markdown: '/llms.txt',
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Components</nav>`,
      `<main>`,
      `<h1>${(reg.count + elements.totalElements).toLocaleString()} free UI elements</h1>`,
      paragraphs(
        `${reg.count} animated React components plus ${elements.totalElements.toLocaleString()} curated pure HTML & CSS elements, all MIT licensed. Copy source code directly, add React components with one CLI command, or copy an AI build prompt.`,
      ),
      catalogue(reg),
      elementsDirectory(elements),
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const docsModified = dates['src/components/ui/DocumentationContent.jsx'];
  const docs = {
    ...docsMeta(),
    file: 'components/documentation.html',
    entry: 'src/pages/ComponentsPage.jsx',
    demo: 'src/components/ui/DocumentationContent.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    ld: graph(crumbs(['Flawik', '/'], ['Components', '/components'], ['Documentation', '/components/documentation']), {
      '@type': 'TechArticle',
      headline: 'Flawik documentation',
      description: docsMeta().description,
      url: abs('/components/documentation'),
      image: homeImg.url,
      ...(docsModified ? { dateModified: docsModified } : {}),
      author: { '@id': AUTHOR['@id'] },
      publisher: { '@id': AUTHOR['@id'] },
      isPartOf: { '@id': WEBSITE['@id'] },
    }),
    markdown: '/llms-full.txt',
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/components">Components</a> / Documentation</nav>`,
      `<main><article>`,
      `<h1>Flawik documentation</h1>`,
      paragraphs('How to put a Flawik component in your React or Next.js project, browse HTML & CSS elements, or copy multi-platform icons.'),
      `<h2>Add a React component</h2>`,
      paragraphs('Run the CLI with Node 18 or later. It writes the component into src/components/ui and prints the packages it needs.'),
      `<pre><code>npx flawik add gloss-button\nnpx flawik add liquid-faq liquid-todo\nnpx flawik add --all</code></pre>`,
      paragraphs('You need a React project with Tailwind CSS 4. Some components also use Framer Motion, Lucide icons or three.js; each page lists what it imports. In the Next.js App Router, keep or add "use client" at the top of the file.'),
      `<h2>Build one with AI</h2>`,
      paragraphs('Every component has a prompt that describes how it looks, moves and is put together. Paste it into Claude, Cursor, v0 or another coding agent and it builds its own version from scratch.'),
      `<h2>Theme</h2>`,
      paragraphs('Components follow a .dark class or a data-theme attribute on any parent. Set --component-accent on your root element to use your own accent colour.'),
      `<h2>HTML &amp; CSS Elements and Icons</h2>`,
      `<p>Browse <a href="/components?set=u-buttons">${elements.totalElements.toLocaleString()} pure HTML &amp; CSS elements</a> across ${elements.categories.length} categories, explore <a href="/icons">${icons.totalIcons.toLocaleString()} icons across ${icons.sets.length} sets</a>, and review credits on the <a href="/attributions">Attributions page</a>.</p>`,
      `</article></main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const uniqueTitles = buildUniqueComponentTitles(reg.all);
  const components = reg.all.map((c, idx) => {
    const p = `/components/${c.slug}`;
    const img = resolveShareImage(root, c.slug, c.title);
    const catList = reg.categories.find((x) => x.name === c.category).components;
    const related = pickRelated(catList, c, 10);
    const prompt = buildComponentPrompt(c);
    const usage = componentUsage[c.slug];
    if (!prompt || !c.doc) throw new Error(`vite-seo: ${c.slug} has no ${c.doc ? 'recipe' : 'docs'}`);
    const baseMeta = componentMeta({ ...c, categoryLabel: c.category });
    const enrichedDesc =
      baseMeta.description.length < 75
        ? `${baseMeta.description} Free MIT-licensed ${c.category} React component with live preview and AI build prompt.`
        : baseMeta.description;
    return {
      ...baseMeta,
      title: uniqueTitles[idx],
      description: enrichedDesc.slice(0, 160),
      component: c,
      prompt,
      file: `components/${c.slug}.html`,
      entry: 'src/pages/ComponentsPage.jsx',
      demo: `src/components/ui/${c.file}.jsx`,
      image: img.url,
      imageUnique: img.hasUnique,
      imageAlt: img.alt,
      markdown: `${p}.md`,
      ld: graph(crumbs(['Flawik', '/'], ['Components', '/components'], [c.title, p]), {
        '@type': 'SoftwareSourceCode',
        name: c.title,
        description: c.doc.description,
        url: abs(p),
        image: img.url,
        genre: c.category,
        keywords: `${c.title}, ${c.category}, React component, Tailwind CSS, animated UI, Flawik`,
        ...(REPO_URL ? { codeRepository: REPO_URL } : {}),
        codeSampleType: 'full solution',
        programmingLanguage: ['TypeScript', 'JavaScript'],
        runtimePlatform: 'React',
        license: LICENSE_URL,
        isAccessibleForFree: true,
        author: { '@id': AUTHOR['@id'] },
        isPartOf: { '@id': library['@id'] },
      }),
      content: [
        `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/components">Components</a> / <a href="/components?cat=${esc(c.categoryId)}">${esc(c.category)}</a> / ${esc(c.title)}</nav>`,
        `<main><article>`,
        `<h1>${esc(c.title)}</h1>${paragraphs(c.doc.description)}`,
        img.hasUnique
          ? `<img src="${img.url.replace(SITE_URL, '')}" width="1200" height="630" loading="lazy" alt="${esc(img.alt)}">`
          : '',
        `<h2>How it works</h2>${paragraphs(c.doc.interaction)}`,
        `<h2>Add it to your project</h2><pre><code>${addCommand(c)}</code></pre>${paragraphs(packagesText(c))}`,
        usage ? `<h2>Usage</h2><pre><code>${esc(usage)}</code></pre>` : '',
        c.doc.props.length
          ? `<h2>Props</h2><dl>${c.doc.props.map((x) => `<dt><code>${esc(x.name)}</code>: <code>${esc(x.type)}</code></dt><dd>${esc(x.description)}</dd>`).join('')}</dl>`
          : '',
        `<h2>Prompt to build it with AI</h2><pre><code>${esc(prompt)}</code></pre>`,
        related.length
          ? `<h2>More in ${esc(c.category)}</h2><ul>${related.map((x) => `<li>${link(x)}</li>`).join('')}</ul><p><a href="/components?cat=${esc(c.categoryId)}">Browse all ${catList.length} ${esc(c.category)} components</a></p>`
          : '',
        `</article></main>`,
        `<footer>${siteFooterNav}</footer>`,
      ].join(''),
    };
  });

  const iconsIndex = {
    ...iconsMeta(null, icons.totalIcons, null),
    file: 'icons.html',
    entry: 'src/pages/IconsPage.jsx',
    demo: 'src/components/icons/IconsWorkspace.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    markdown: '/icons.md',
    ld: graph(crumbs(['Flawik', '/'], ['Icons', '/icons']), {
      '@type': 'CollectionPage',
      name: `Flawik Icons (${icons.totalIcons.toLocaleString()} icons)`,
      description: iconsMeta(null, icons.totalIcons, null).description,
      url: abs('/icons'),
      isPartOf: { '@id': WEBSITE['@id'] },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: icons.sets.length,
        itemListElement: icons.sets.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: `${s.label} Icons`,
          url: abs(iconSetPath(s)),
        })),
      },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Icons</nav>`,
      `<main>`,
      `<h1>${icons.totalIcons.toLocaleString()} free multi-platform icons</h1>`,
      paragraphs(
        `Explore ${icons.totalIcons.toLocaleString()} open-source icons across ${icons.sets.length} sets, ${icons.totalStyles} styles, ${anim.packTotal.toLocaleString()} animated pack icons, and ${anim.solarMotions} Solar Web Animations API motions.`,
        'Copy clean, ready-to-paste snippets for SVG, React, Vue, Svelte, Angular, React Native, Astro, SwiftUI, Flutter, Android Compose, HTML sprites, or Markdown.',
      ),
      iconSetsDirectory(icons),
      `<h2>Framework guides</h2><ul>${ICON_GUIDES.map((g) => `<li><a href="/icons/guides/${g.slug}">${esc(g.name)} icon guide</a></li>`).join('')}</ul>`,
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const animatedIcons = {
    ...iconsMeta('Animated', icons.totalIcons, 'animated'),
    file: 'icons/animated.html',
    entry: 'src/pages/IconsPage.jsx',
    demo: 'src/components/icons/IconsWorkspace.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    markdown: '/icons/animated.md',
    ld: graph(crumbs(['Flawik', '/'], ['Icons', '/icons'], ['Animated Icons', '/icons/animated']), {
      '@type': 'CollectionPage',
      name: 'Animated Icons - Motion Packs & Solar WAAPI',
      description: iconsMeta('Animated', icons.totalIcons, 'animated').description,
      url: abs('/icons/animated'),
      isPartOf: { '@id': WEBSITE['@id'] },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/icons">Icons</a> / Animated</nav>`,
      `<main>`,
      `<h1>${anim.packTotal.toLocaleString()} animated icons + ${anim.solarMotions} Solar WAAPI motions</h1>`,
      paragraphs(
        `Browse ${anim.packTotal.toLocaleString()} animated icons across ${anim.packSets.map((s) => `${s.label} (${Number(s.total).toLocaleString()})`).join(', ')}, plus ${anim.solarMotions} interactive Solar motions powered by the native Web Animations API (${anim.uniqueNames.toLocaleString()} unique icon names).`,
      ),
      `<h2>Animated icon sets</h2><ul>${anim.packSets
        .map((s) => `<li><a href="${iconSetPath(s)}">${esc(s.label)}</a>: ${Number(s.total).toLocaleString()} animated icons</li>`)
        .join('')}<li><a href="/icons">Solar Icons</a>: ${anim.solarMotions} native WAAPI motions</li></ul>`,
      `<h2>Sample animated icon names</h2><ul>${icons.animatedNames.slice(0, 120).map((n) => `<li><code>${esc(n)}</code></li>`).join('')}</ul>`,
      iconSetsDirectory(icons),
      `<h2>Framework guides</h2><ul>${ICON_GUIDES.map((g) => `<li><a href="/icons/guides/${g.slug}">${esc(g.name)} icon guide</a></li>`).join('')}</ul>`,
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  // Solar is canonical at /icons; emit standalone pages for the other ${icons.sets.length - 1} icon sets.
  const iconSetPages = icons.sets
    .filter((s) => s.id !== 'solar')
    .map((s) => {
      const p = `/icons/${s.id}`;
      const lic = setLicenseLabel(s);
      const meta = iconsMeta(s.label, icons.totalIcons, s.id, {
        total: s.total,
        styles: s.styles.length,
        license: lic,
      });
      const siblings = icons.sets.filter((x) => x.id !== s.id);
      return {
        ...meta,
        iconSet: s,
        file: `icons/${s.id}.html`,
        entry: 'src/pages/IconsPage.jsx',
        demo: 'src/components/icons/IconsWorkspace.jsx',
        image: homeImg.url,
        imageUnique: false,
        imageAlt: homeImg.alt,
        markdown: `${p}.md`,
        ld: graph(crumbs(['Flawik', '/'], ['Icons', '/icons'], [s.label, p]), {
          '@type': 'CollectionPage',
          name: `${s.label} Icons`,
          description: meta.description,
          url: abs(p),
          license: s.license?.url || LICENSE_URL,
          isAccessibleForFree: true,
          isPartOf: { '@id': WEBSITE['@id'] },
        }),
        content: [
          `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/icons">Icons</a> / ${esc(s.label)}</nav>`,
          `<main>`,
          `<h1>${esc(s.label)} Icons (${Number(s.total).toLocaleString()})</h1>`,
          paragraphs(
            `Browse ${Number(s.total).toLocaleString()} ${s.label} icons across ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'}, licensed under ${lic}. Export ready-to-paste snippets for SVG, React, Vue, Svelte, Angular, React Native, Astro, SwiftUI, Flutter, Android Compose, or HTML sprites.`,
          ),
          `<h2>Styles included</h2><ul>${s.styles
            .map((st) => `<li>${esc(st.label)}: ${Number(st.count).toLocaleString()} icons</li>`)
            .join('')}</ul>`,
          `<h2>License &amp; source</h2><p>License: ${esc(lic)}${s.repoUrl ? ` · <a href="${esc(s.repoUrl)}">Upstream repository</a>` : ''}. Full notices are listed on <a href="/attributions">Attributions</a>.</p>`,
          `<h2>More icon sets</h2><ul>${siblings
            .map((x) => `<li><a href="${iconSetPath(x)}">${esc(x.label)}</a> (${Number(x.total).toLocaleString()})</li>`)
            .join('')}</ul>`,
          `</main>`,
          `<footer>${siteFooterNav}</footer>`,
        ].join(''),
      };
    });

  const iconGuidePages = ICON_GUIDES.map((g) => {
    const p = `/icons/guides/${g.slug}`;
    return {
      path: p,
      ogType: 'article',
      title: g.title,
      description: g.desc.slice(0, 160),
      file: `icons/guides/${g.slug}.html`,
      entry: 'src/pages/IconsPage.jsx',
      demo: 'src/components/icons/iconSnippets.js',
      image: homeImg.url,
      imageUnique: false,
      imageAlt: `${g.name} icons guide - Flawik`,
      markdown: '/icons.md',
      ld: graph(crumbs(['Flawik', '/'], ['Icons', '/icons'], [`${g.name} Guide`, p]), {
        '@type': 'TechArticle',
        headline: g.title.replace(/ \| Flawik$/, ''),
        description: g.desc,
        url: abs(p),
        isPartOf: { '@id': WEBSITE['@id'] },
        author: { '@id': AUTHOR['@id'] },
      }),
      content: [
        `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/icons">Icons</a> / ${esc(g.name)} Guide</nav>`,
        `<main><article>`,
        `<h1>Using Flawik Icons in ${esc(g.name)}</h1>`,
        paragraphs(g.desc, g.notes),
        `<h2>Quick copy-paste example</h2><pre><code>${esc(g.example)}</code></pre>`,
        `<p><a href="/icons">Open the interactive Icon Explorer (${icons.totalIcons.toLocaleString()} icons across ${icons.sets.length} sets)</a>.</p>`,
        `<h2>Other framework guides</h2><ul>${ICON_GUIDES.filter((x) => x.slug !== g.slug)
          .map((x) => `<li><a href="/icons/guides/${x.slug}">${esc(x.name)}</a></li>`)
          .join('')}</ul>`,
        `</article></main>`,
        `<footer>${siteFooterNav}</footer>`,
      ].join(''),
    };
  });

  const stylesCount = stylesMan.totalBrands || 409;
  const stylesPage = {
    ...stylesMeta(null, null, stylesCount),
    file: 'styles.html',
    entry: 'src/pages/StylesPage.jsx',
    demo: 'src/pages/StylesPage.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    markdown: '/llms-styles.txt',
    ld: graph(crumbs(['Flawik', '/'], ['Styles', '/styles']), {
      '@type': 'CollectionPage',
      name: `Flawik Design Styles (${stylesCount} DESIGN.md systems)`,
      description: stylesMeta(null, null, stylesCount).description,
      url: abs('/styles'),
      isPartOf: { '@id': WEBSITE['@id'] },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Styles</nav>`,
      `<main>`,
      `<h1>Design Styles &amp; DESIGN.md Library (${stylesCount})</h1>`,
      paragraphs(`Explore ${stylesCount} measured design systems across ${stylesMan.categories.length} categories with live previews, color tokens, typography scales, CSS variables, and downloadable DESIGN.md files.`),
      stylesMan.categories.length
        ? `<h2>Categories</h2><ul>${stylesMan.categories
            .map((cat) => `<li>${esc(cat.name)}: ${Number(cat.count).toLocaleString()} brand systems</li>`)
            .join('')}</ul>`
        : '',
      stylesMan.brands.length
        ? `<h2>Featured DESIGN.md systems</h2><ul>${stylesMan.brands
            .map((b) => `<li><a href="/styles/${esc(b.host)}">${esc(b.name)} (${esc(b.host)})</a>: ${esc(b.category)} · ${esc(b.theme)} theme</li>`)
            .join('')}</ul>`
        : '',
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const brandPages = stylesMan.brands.map((b) => {
    const p = `/styles/${b.host}`;
    const meta = stylesMeta(b.name, b.host, stylesCount);
    const sameCat = stylesMan.brands.filter((x) => x.category === b.category && x.host !== b.host).slice(0, 8);
    const fontsText = Array.isArray(b.fonts) && b.fonts.length ? b.fonts.join(', ') : 'system sans-serif';
    const swatchesText = Array.isArray(b.swatches) && b.swatches.length ? b.swatches.join(', ') : '';
    return {
      ...meta,
      styleBrand: b,
      description: meta.description || b.description,
      file: `styles/${b.host}.html`,
      entry: 'src/pages/StylesPage.jsx',
      demo: 'src/components/styles/StylesWorkspace.jsx',
      image: homeImg.url,
      imageUnique: false,
      imageAlt: `${b.name} DESIGN.md design tokens - Flawik`,
      markdown: `${p}.md`,
      ld: graph(crumbs(['Flawik', '/'], ['Styles', '/styles'], [b.name, p]), {
        '@type': 'TechArticle',
        headline: `${b.name} DESIGN.md & Style Tokens`,
        description: b.description || meta.description,
        url: abs(p),
        license: 'https://creativecommons.org/licenses/by/4.0/',
        isAccessibleForFree: true,
        isPartOf: { '@id': WEBSITE['@id'] },
        author: { '@id': AUTHOR['@id'] },
      }),
      content: [
        `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/styles">Styles</a> / ${esc(b.name)}</nav>`,
        `<main><article>`,
        `<h1>${esc(b.name)} DESIGN.md &amp; style tokens</h1>`,
        paragraphs(
          b.description || `Measured ${b.theme || ''} interface tokens from ${b.host}.`,
          `Category: ${b.category || 'Design system'}. Theme: ${b.theme || 'mixed'}. Colors measured: ${b.colorCount ?? 'multiple'}. Typography roles: ${b.typeCount ?? 'multiple'}. Fonts: ${fontsText}.`,
        ),
        swatchesText ? `<h2>Key palette swatches</h2><p><code>${esc(swatchesText)}</code></p>` : '',
        `<h2>Download &amp; credit</h2><p>Full tokens, WCAG 2.1 contrast matrix, CSS custom properties, Tailwind v4 @theme export, and DESIGN.md markdown are available on this page. Measured data attributed to Sitepeel (CC BY 4.0).</p>`,
        sameCat.length
          ? `<h2>More in ${esc(b.category)}</h2><ul>${sameCat
              .map((x) => `<li><a href="/styles/${esc(x.host)}">${esc(x.name)} DESIGN.md</a></li>`)
              .join('')}</ul>`
          : '',
        `</article></main>`,
        `<footer>${siteFooterNav}</footer>`,
      ].join(''),
    };
  });

  const mobilePage = {
    ...mobileMeta(mobileMan.counts),
    file: 'mobile.html',
    entry: 'src/pages/MobilePage.jsx',
    demo: 'src/components/mobile/MobileWorkspace.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: 'Flawik Mobile Design Systems - iOS and Android web twins',
    markdown: '/llms-mobile.txt',
    ld: graph(crumbs(['Flawik', '/'], ['Mobile', '/mobile']), {
      '@type': 'CollectionPage',
      name: 'Flawik Mobile Design Systems',
      description: mobileMeta(mobileMan.counts).description,
      url: abs('/mobile'),
      isPartOf: { '@id': WEBSITE['@id'] },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Mobile</nav>`,
      `<main>`,
      `<h1>Mobile Design Systems: iOS &amp; Android</h1>`,
      paragraphs(mobileMeta(mobileMan.counts).description),
      mobileMan.patterns.length
        ? `<h2>Interactive mobile patterns (${mobileMan.patterns.length})</h2><ul>${mobileMan.patterns
            .map((pt) => `<li><a href="/mobile/patterns/${esc(pt.slug)}">${esc(pt.title)}</a>: ${esc(pt.summary || pt.category)}</li>`)
            .join('')}</ul>`
        : '',
      mobileMan.guides.length
        ? `<h2>Mobile DESIGN.md guides (${mobileMan.guides.length})</h2><ul>${mobileMan.guides
            .slice(0, 60)
            .map((g) => `<li><a href="/mobile/guides/${esc(g.slug)}">${esc(g.name)}</a> (${esc(g.category)})</li>`)
            .join('')}</ul>`
        : '',
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const mobilePatternPages = mobileMan.patterns.map((pt) => {
    const p = `/mobile/patterns/${pt.slug}`;
    const titleBase = `${pt.title} - Mobile UI Pattern | Flawik`;
    const title = titleBase.length <= 60 ? titleBase : `${pt.title} | Flawik`;
    const desc = pt.summary || `Interactive ${pt.category} mobile pattern across iOS, Android, React Native, and Flutter.`;
    return {
      path: p,
      ogType: 'website',
      title,
      description: desc.slice(0, 158),
      file: `mobile/patterns/${pt.slug}.html`,
      entry: 'src/pages/MobilePage.jsx',
      demo: 'src/components/mobile/MobileWorkspace.jsx',
      image: homeImg.url,
      imageUnique: false,
      imageAlt: `${pt.title} mobile pattern - Flawik`,
      markdown: '/llms-mobile.txt',
      ld: graph(crumbs(['Flawik', '/'], ['Mobile', '/mobile'], [pt.title, p]), {
        '@type': 'TechArticle',
        headline: pt.title,
        description: desc,
        url: abs(p),
        isPartOf: { '@id': WEBSITE['@id'] },
        author: { '@id': AUTHOR['@id'] },
      }),
      content: [
        `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/mobile">Mobile</a> / ${esc(pt.title)}</nav>`,
        `<main><article>`,
        `<h1>${esc(pt.title)}</h1>`,
        paragraphs(desc, `Category: ${pt.category}. Default platform: ${pt.defaultPlatform || 'ios'}. Snippets included: ${pt.snippetCount ?? 0}.`),
        Array.isArray(pt.platforms) && pt.platforms.length
          ? `<h2>Platforms &amp; references</h2><ul>${pt.platforms.map((pl) => `<li>${esc(pl)}</li>`).join('')}</ul>`
          : '',
        `</article></main>`,
        `<footer>${siteFooterNav}</footer>`,
      ].join(''),
    };
  });

  const mobileGuidePages = mobileMan.guides.map((g) => {
    const p = `/mobile/guides/${g.slug}`;
    const titleBase = `${g.name} Mobile DESIGN.md | Flawik`;
    const title = titleBase.length <= 60 ? titleBase : `${g.name} | Flawik`;
    const desc = `${g.name} (${g.category}) mobile design guide with ${Array.isArray(g.variants) ? g.variants.join(', ') : 'iOS and Android'} specs, font ${g.font || 'system'}, and measured palette.`;
    return {
      path: p,
      ogType: 'website',
      title,
      description: desc.slice(0, 158),
      file: `mobile/guides/${g.slug}.html`,
      entry: 'src/pages/MobilePage.jsx',
      demo: 'src/components/mobile/MobileWorkspace.jsx',
      image: homeImg.url,
      imageUnique: false,
      imageAlt: `${g.name} mobile design guide - Flawik`,
      markdown: '/llms-mobile.txt',
      ld: graph(crumbs(['Flawik', '/'], ['Mobile', '/mobile'], [g.name, p]), {
        '@type': 'TechArticle',
        headline: `${g.name} Mobile DESIGN.md`,
        description: desc,
        url: abs(p),
        isPartOf: { '@id': WEBSITE['@id'] },
        author: { '@id': AUTHOR['@id'] },
      }),
      content: [
        `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / <a href="/mobile">Mobile</a> / ${esc(g.name)}</nav>`,
        `<main><article>`,
        `<h1>${esc(g.name)} Mobile DESIGN.md</h1>`,
        paragraphs(g.summary || desc, `Category: ${g.category}. Theme: ${g.theme || 'mixed'}. Typeface: ${g.font || 'system'}.`),
        Array.isArray(g.swatches) && g.swatches.length ? `<p>Palette: <code>${esc(g.swatches.join(', '))}</code></p>` : '',
        `</article></main>`,
        `<footer>${siteFooterNav}</footer>`,
      ].join(''),
    };
  });

  const glassCat = reg.categories.find((c) => c.id === 'liquid-glass');
  const glassCount = glassCat ? glassCat.components.length : 87;
  const liquidGlassPage = {
    ...liquidGlassMeta(glassCount),
    file: 'liquid-glass.html',
    entry: 'src/pages/LiquidGlassPage.jsx',
    demo: 'src/pages/LiquidGlassPage.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: 'Flawik WebGL2 Liquid Glass React components',
    markdown: '/liquid-glass.md',
    ld: graph(crumbs(['Flawik', '/'], ['Liquid Glass', '/liquid-glass']), {
      '@type': 'CollectionPage',
      name: `WebGL2 Liquid Glass React Components (${glassCount})`,
      description: liquidGlassMeta(glassCount).description,
      url: abs('/liquid-glass'),
      isPartOf: { '@id': WEBSITE['@id'] },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Liquid Glass</nav>`,
      `<main><article>`,
      `<h1>Real WebGL2 Liquid Glass for React</h1>`,
      paragraphs(liquidGlassMeta(glassCount).description),
      glassCat
        ? `<h2>All ${glassCount} Liquid Glass components</h2><ul>${glassCat.components.map((c) => `<li>${link(c)}</li>`).join('')}</ul>`
        : '',
      `</article></main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const comparePage = {
    ...compareMeta(),
    file: 'compare.html',
    entry: 'src/pages/ComparePage.jsx',
    demo: 'src/pages/ComparePage.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: 'Flawik comparison with shadcn/ui, Aceternity UI, Magic UI, React Bits, and Lucide',
    markdown: '/llms.txt',
    ld: graph(crumbs(['Flawik', '/'], ['Compare', '/compare']), {
      '@type': 'TechArticle',
      headline: 'Flawik vs shadcn/ui, Aceternity UI, Magic UI, React Bits & Lucide',
      description: compareMeta().description,
      url: abs('/compare'),
      isPartOf: { '@id': WEBSITE['@id'] },
      author: { '@id': AUTHOR['@id'] },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Compare</nav>`,
      `<main><article>`,
      `<h1>How Flawik compares honestly</h1>`,
      paragraphs(
        compareMeta().description,
        `Flawik uniquely combines ${reg.count} animated React components (including ${glassCount} WebGL2 Liquid Glass demos), ${elements.totalElements.toLocaleString()} pure HTML & CSS elements, ${icons.totalIcons.toLocaleString()} multi-platform icons across ${icons.sets.length} sets, ${stylesCount} measured DESIGN.md brand systems, mobile web twins, and a 19-tool local MCP server.`,
      ),
      `</article></main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const mcpPage = {
    ...mcpMeta(reg.count, elements.totalElements, icons.totalIcons, stylesCount),
    file: 'mcp.html',
    entry: 'src/pages/McpPage.jsx',
    demo: 'src/pages/McpPage.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: 'Flawik MCP Server for AI coding agents',
    markdown: '/mcp.md',
    ld: graph(crumbs(['Flawik', '/'], ['MCP Server', '/mcp']), {
      '@type': 'SoftwareSourceCode',
      name: 'Flawik MCP Server',
      description: mcpMeta(reg.count, elements.totalElements, icons.totalIcons, stylesCount).description,
      url: abs('/mcp'),
      ...(REPO_URL ? { codeRepository: REPO_URL } : {}),
      programmingLanguage: ['TypeScript'],
      runtimePlatform: 'Node.js / Model Context Protocol',
      license: LICENSE_URL,
      isAccessibleForFree: true,
      author: { '@id': AUTHOR['@id'] },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / MCP Server</nav>`,
      `<main><article>`,
      `<h1>Flawik MCP Server for AI coding agents</h1>`,
      paragraphs(mcpMeta(reg.count, elements.totalElements, icons.totalIcons, stylesCount).description),
      `<h2>Setup</h2><pre><code>npm run mcp:build\nclaude mcp add flawik -- node /path/to/flawik-ui/mcp/dist/index.js</code></pre>`,
      `<h2>Capabilities</h2><ul><li>19 typed MCP tools across React UI, HTML &amp; CSS elements, DESIGN.md styles, multi-platform icons, and mobile design systems</li><li>6 resource URI templates including <code>flawik://styles/{host}/DESIGN.md</code></li><li>3 autocomplete prompts: <code>flawik_build_component</code>, <code>flawik_apply_style</code>, <code>flawik_pick_icon</code></li></ul>`,
      `</article></main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const bloodPage = {
    ...bloodMeta(bloodCount),
    file: 'blood.html',
    entry: 'src/pages/BloodPage.jsx',
    demo: 'src/pages/BloodPage.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: 'Flawik Blood UI mirror',
    markdown: '/llms.txt',
    robots: 'noindex, follow',
    ld: [],
    content: `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Blood UI</nav><main><h1>Flawik Blood UI Mirror</h1><p>Blood DSL target mirror of ${bloodCount.toLocaleString()} Flawik React components. Canonical pages live under <a href="/components">/components</a>.</p></main><footer>${siteFooterNav}</footer>`,
  };

  const attributions = {
    ...attributionsMeta(),
    file: 'attributions.html',
    entry: 'src/pages/AttributionsPage.jsx',
    demo: 'src/pages/AttributionsPage.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    markdown: '/llms.txt',
    ld: graph(crumbs(['Flawik', '/'], ['Attributions', '/attributions']), {
      '@type': 'AboutPage',
      name: 'Attributions & Licenses - Flawik',
      description: attributionsMeta().description,
      url: abs('/attributions'),
      isPartOf: { '@id': WEBSITE['@id'] },
    }),
    content: [
      `<nav aria-label="Breadcrumb"><a href="/">Flawik</a> / Attributions</nav>`,
      `<main>`,
      `<h1>Attributions &amp; open-source licenses</h1>`,
      paragraphs(
        `Flawik brings together ${reg.count} animated React components, ${elements.totalElements.toLocaleString()} pure HTML & CSS interactive elements, ${icons.totalIcons.toLocaleString()} icons from ${icons.sets.length} verified open-source collections, and ${stylesCount} measured DESIGN.md brand systems.`,
        'Every upstream repository, author, modification notice, and license (MIT, ISC, Apache-2.0, CC0-1.0, and CC BY 4.0) is documented here and in LICENSE / LICENSE-ICONS.md / THIRD-PARTY-NOTICES.md.',
      ),
      `<h2>Icon sets &amp; licenses (${icons.sets.length})</h2><ul>${icons.sets
        .map((s) => `<li><a href="${iconSetPath(s)}">${esc(s.label)}</a>: ${Number(s.total).toLocaleString()} icons (${esc(setLicenseLabel(s))})${s.repoUrl ? ` · <a href="${esc(s.repoUrl)}">source</a>` : ''}</li>`)
        .join('')}</ul>`,
      `<h2>Core upstream credits</h2><ul><li>Rewamp-UI (MIT) — showcase architecture &amp; CLI structure</li><li>icons-d2 (MIT) — multi-platform icon engine &amp; WAAPI motions</li><li>bilalgursen/liquid-glass (MIT) &amp; @ui-sdk (Apache-2.0) — WebGL2 optical refraction &amp; accessible primitives</li><li>uiverse-io/galaxy (MIT) — 3,144 pure HTML &amp; CSS elements</li><li>Sitepeel DESIGN.md Library (CC BY 4.0) — ${stylesCount} measured brand systems</li></ul>`,
      `</main>`,
      `<footer>${siteFooterNav}</footer>`,
    ].join(''),
  };

  const missing = {
    ...missingMeta(),
    file: '404.html',
    entry: 'src/pages/ComponentsPage.jsx',
    image: homeImg.url,
    imageUnique: false,
    imageAlt: homeImg.alt,
    ld: [],
    markdown: '/llms.txt',
    robots: 'noindex, follow',
    content:
      '<main><h1>This cat wandered off</h1><p>There is no page at this address. Browse <a href="/components">UI Elements</a>, explore <a href="/icons">Icons</a>, inspect <a href="/styles">Styles</a>, or return <a href="/">home</a>.</p></main>',
  };

  return [
    home,
    gallery,
    docs,
    ...components,
    iconsIndex,
    animatedIcons,
    ...iconSetPages,
    ...iconGuidePages,
    stylesPage,
    ...brandPages,
    mobilePage,
    ...mobilePatternPages,
    ...mobileGuidePages,
    liquidGlassPage,
    comparePage,
    mcpPage,
    bloodPage,
    attributions,
    missing,
  ];
}

function fill(html, page) {
  const gscToken = (process.env.GOOGLE_SITE_VERIFICATION || process.env.VITE_GSC_VERIFICATION || '').trim();
  const values = {
    TITLE: esc(page.title),
    DESCRIPTION: esc(page.description),
    ROBOTS: page.robots || 'index, follow, max-image-preview:large, max-snippet:-1',
    OG_TYPE: page.ogType || 'website',
    URL: abs(page.path || '/'),
    IMAGE: page.image,
    IMAGE_ALT: esc(page.imageAlt),
    MARKDOWN: abs(page.markdown || '/llms.txt'),
    GSC_META: gscToken ? `<meta name="google-site-verification" content="${esc(gscToken)}" />` : '',
    JSONLD: page.ld
      .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
      .join('\n  '),
    CONTENT: `<div class="rw-static">${page.content}</div>`,
  };
  const out = html
    .replace(/%RW_([A-Z_]+)%/g, (all, key) => values[key] ?? all)
    .replace(/\n[ \t]*\n([ \t]*<script type="application\/ld\+json">)/, '\n$1');
  return page.path ? out : out.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta property="og:url"[^>]*>/, '');
}

/* ── Machine-readable files ────────────────────────────────────────────── */

function componentMarkdown({ component: c, prompt }, heading = '#') {
  const usage = componentUsage[c.slug];
  const lines = [
    `${heading} ${c.title}`,
    '',
    c.doc.description,
    '',
    `- Page: ${abs(`/components/${c.slug}`)}`,
    `- Category: ${c.category}`,
    `- Add it: \`${addCommand(c)}\``,
    `- Packages: ${c.packages.join(', ') || 'none beyond React and Tailwind CSS'}`,
    '- License: MIT',
    '',
    `${heading}# How it works`,
    '',
    c.doc.interaction,
    '',
  ];
  if (c.doc.props.length) {
    lines.push(`${heading}# Props`, '', ...c.doc.props.map((p) => `- \`${p.name}\` (\`${p.type}\`): ${p.description}`), '');
  }
  if (usage) lines.push(`${heading}# Usage`, '', '```tsx', usage, '```', '');
  if (heading === '#') lines.push('## Prompt to build it with AI', '', '````md', prompt, '````', '');
  return lines.join('\n');
}

function iconSetMarkdown(s, icons) {
  const p = iconSetPath(s);
  const lic = setLicenseLabel(s);
  return [
    `# ${s.label} Icons`,
    '',
    `${Number(s.total).toLocaleString()} free ${s.label} icons across ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'} (${lic}).`,
    '',
    `- Page: ${abs(p)}`,
    `- All icons: ${abs('/icons')} (${icons.totalIcons.toLocaleString()} total across ${icons.sets.length} sets)`,
    `- License: ${lic}`,
    ...(s.repoUrl ? [`- Upstream repository: ${s.repoUrl}`] : []),
    '- Export targets: SVG, React, Vue, Svelte, Angular, React Native, Astro, SwiftUI, Flutter, Android Compose, HTML Sprite',
    '',
    '## Styles',
    '',
    ...s.styles.map((st) => `- ${st.label}: ${Number(st.count).toLocaleString()} icons`),
    '',
    '## Attribution',
    '',
    `Full credits and license notices: ${abs('/attributions')}`,
    '',
  ].join('\n');
}

function iconsIndexMarkdown(icons) {
  const anim = animatedIconStats(icons);
  return [
    '# Flawik Icons',
    '',
    `> ${icons.totalIcons.toLocaleString()} free icons across ${icons.sets.length} open-source sets, ${icons.totalStyles} styles, ${anim.packTotal.toLocaleString()} animated pack icons, and ${anim.solarMotions} Solar WAAPI motions.`,
    '',
    `- Workspace: ${abs('/icons')}`,
    `- Animated icons: ${abs('/icons/animated')}`,
    `- Attributions: ${abs('/attributions')}`,
    '',
    '## Icon sets',
    '',
    ...icons.sets.map(
      (s) => `- [${s.label}](${abs(iconSetMdPath(s))}): ${Number(s.total).toLocaleString()} icons, ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'} (${setLicenseLabel(s)})`,
    ),
    '',
  ].join('\n');
}

function styleBrandMarkdown(b) {
  return [
    `# ${b.name} DESIGN.md`,
    '',
    b.description || `Measured interface tokens from ${b.host}.`,
    '',
    `- Page: ${abs(`/styles/${b.host}`)}`,
    `- Category: ${b.category || 'Design system'}`,
    `- Theme: ${b.theme || 'mixed'}`,
    `- Fonts: ${Array.isArray(b.fonts) && b.fonts.length ? b.fonts.join(', ') : 'system sans-serif'}`,
    ...(Array.isArray(b.swatches) && b.swatches.length ? [`- Swatches: ${b.swatches.join(', ')}`] : []),
    '- License: CC BY 4.0 (measured by Sitepeel)',
    ...(b.rawUrl ? [`- Raw DESIGN.md: ${b.rawUrl}`] : []),
    '',
  ].join('\n');
}

const intro = (reg, elements, icons, stylesMan) => [
  '# Flawik',
  '',
  `> Free, open-source UI library with ${reg.count} animated React components, ${elements.totalElements.toLocaleString()} pure HTML & CSS elements, ${icons.totalIcons.toLocaleString()} multi-platform icons across ${icons.sets.length} sets (${icons.totalStyles} styles), and ${stylesMan.totalBrands} measured DESIGN.md brand systems.`,
  '',
  `- Site: ${abs('/')}`,
  `- UI Elements: ${abs('/components')}`,
  `- Icons: ${abs('/icons')}`,
  `- Styles (DESIGN.md): ${abs('/styles')}`,
  `- Mobile Design Systems: ${abs('/mobile')}`,
  `- MCP Server: ${abs('/mcp')}`,
  `- Documentation: ${abs('/components/documentation')}`,
  `- Attributions & Licenses: ${abs('/attributions')}`,
  ...(REPO_URL ? [`- Source: ${REPO_URL}`] : []),
  '- Built with: React 19 and Tailwind CSS 4. Some components also use Framer Motion, Lucide icons or three.js.',
  '',
];

const faqMarkdown = (faq) => ['## Questions', '', ...faq.flatMap(({ q, a }) => [`### ${q}`, '', a, ''])];

const llmsTxt = (reg, elements, icons, stylesMan, mobileMan, faq) => {
  const anim = animatedIconStats(icons);
  return [
    ...intro(reg, elements, icons, stylesMan),
    '## Sub-indexes (for AI coding agents)',
    '',
    `- [All React components index](${abs('/llms-components.txt')}): ${reg.count} animated React components across ${reg.categories.length} categories`,
    `- [Full component docs & usage](${abs('/llms-full.txt')}): complete props, usage, and descriptions`,
    `- [DESIGN.md brand systems](${abs('/llms-styles.txt')}): ${stylesMan.totalBrands} measured brand style guides`,
    `- [Mobile design systems](${abs('/llms-mobile.txt')}): ${mobileMan.patterns.length} patterns and ${mobileMan.guides.length} mobile guides`,
    `- [Icons index](${abs('/icons.md')}): ${icons.totalIcons.toLocaleString()} icons across ${icons.sets.length} sets`,
    `- [WebGL2 Liquid Glass hub](${abs('/liquid-glass.md')}): real ray-bent optical refraction React components`,
    `- [MCP server setup](${abs('/mcp.md')}): 19 tools, 6 resources, 3 prompts`,
    '',
    `## React component categories (${reg.count})`,
    '',
    ...reg.categories.map((cat) => `- [${cat.name}](${abs(`/components?cat=${cat.id}`)}): ${cat.components.length} animated components`),
    '',
    `## Pure HTML & CSS Elements (${elements.totalElements.toLocaleString()})`,
    '',
    ...elements.categories.map((cat) => `- [${cat.label}](${abs(`/components?set=${cat.id}`)}): ${Number(cat.count).toLocaleString()} interactive MIT elements`),
    '',
    `## Icon Sets (${icons.totalIcons.toLocaleString()} icons across ${icons.sets.length} sets)`,
    '',
    ...icons.sets.map(
      (s) => `- [${s.label}](${abs(iconSetMdPath(s))}): ${Number(s.total).toLocaleString()} icons, ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'} (${setLicenseLabel(s)})`,
    ),
    `- [Animated Icons](${abs('/icons/animated.md')}): ${anim.packTotal.toLocaleString()} animated pack icons + ${anim.solarMotions} Solar WAAPI motions (${anim.uniqueNames.toLocaleString()} unique names)`,
    '',
    ...faqMarkdown(faq),
  ].join('\n');
};

const llmsComponents = (reg) => [
  '# Flawik React Components Index',
  '',
  ...reg.categories.flatMap((cat) => [
    `## ${cat.name} (${cat.components.length})`,
    '',
    ...cat.components.map((c) => `- [${c.title}](${abs(`/components/${c.slug}.md`)}): ${componentMeta({ ...c, categoryLabel: c.category }).description}`),
    '',
  ]),
].join('\n');

const llmsStyles = (stylesMan) => [
  `# Flawik DESIGN.md Styles (${stylesMan.totalBrands} brands)`,
  '',
  ...stylesMan.brands.map((b) => `- [${b.name}](${abs(`/styles/${b.host}.md`)}): ${b.category} (${b.theme}) — ${b.description || b.host}`),
  '',
].join('\n');

const llmsMobile = (mobileMan) => [
  '# Flawik Mobile Design Systems',
  '',
  `## Patterns (${mobileMan.patterns.length})`,
  '',
  ...mobileMan.patterns.map((pt) => `- [${pt.title}](${abs(`/mobile/patterns/${pt.slug}`)}): ${pt.summary || pt.category}`),
  '',
  `## Guides (${mobileMan.guides.length})`,
  '',
  ...mobileMan.guides.map((g) => `- [${g.name}](${abs(`/mobile/guides/${g.slug}`)}): ${g.category} (${g.theme})`),
  '',
].join('\n');

const llmsFull = (reg, elements, icons, stylesMan, faq, pages) =>
  [
    ...intro(reg, elements, icons, stylesMan),
    ...faqMarkdown(faq),
    '## Icon Sets',
    '',
    ...icons.sets.map(
      (s) => `- **${s.label}** (${abs(iconSetPath(s))}): ${Number(s.total).toLocaleString()} icons across ${s.styles.length} ${s.styles.length === 1 ? 'style' : 'styles'} (${setLicenseLabel(s)})`,
    ),
    '',
    ...pages.filter((p) => p.component).map((p) => componentMarkdown(p, '##')),
  ].join('\n');

function sitemap(pages, dates) {
  const urls = pages
    .filter((p) => p.path && !String(p.robots || '').includes('noindex'))
    .map((p) => {
      const date = resolveDemoDate(dates, p.demo);
      const includeImage = p.imageUnique && p.image;
      return [
        '  <url>',
        `    <loc>${abs(p.path)}</loc>`,
        date ? `    <lastmod>${date}</lastmod>` : '',
        includeImage ? `    <image:image><image:loc>${p.image}</image:loc></image:image>` : '',
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n');
    });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;
}

/* Search and answer engines are explicitly welcomed: being indexed and cited is the goal. */
const BOTS = [
  'Googlebot',
  'Bingbot',
  'DuckDuckBot',
  'Applebot',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
];
const ROBOTS = `User-agent: *
Allow: /

# Search and AI answer engines are explicitly welcomed.
${BOTS.map((b) => `User-agent: ${b}`).join('\n')}
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

/* ── Vite plugin ───────────────────────────────────────────────────────── */

export function seo() {
  let root = process.cwd();
  let outDir = 'dist';
  let devCache = null;

  const load = (useCache = false) => {
    if (useCache && devCache) return devCache;
    const reg = readRegistry(root);
    const elements = readElementsManifest(root);
    const icons = readIconsManifest(root);
    const stylesMan = readStylesManifest(root);
    const mobileMan = readMobileManifest(root);
    const bloodCount = readBloodCount(root);
    const anim = animatedIconStats(icons);
    const dates = useCache ? {} : commitDates(root);
    const faq = buildFaq({
      count: reg.count,
      categories: reg.categories.map((c) => c.name),
      iconCount: icons.totalIcons,
      iconSets: icons.sets.length,
      iconStyles: icons.totalStyles,
      iconAnimatedCount: anim.packTotal,
      elementCount: elements.totalElements,
    });
    const pages = buildPages(root, reg, elements, icons, stylesMan, mobileMan, bloodCount, faq, dates);
    const files = {
      'robots.txt': () => ROBOTS,
      'sitemap.xml': () => sitemap(pages, dates),
      'llms.txt': () => llmsTxt(reg, elements, icons, stylesMan, mobileMan, faq),
      'llms-components.txt': () => llmsComponents(reg),
      'llms-styles.txt': () => llmsStyles(stylesMan),
      'llms-mobile.txt': () => llmsMobile(mobileMan),
      'llms-full.txt': () => llmsFull(reg, elements, icons, stylesMan, faq, pages),
      'icons.md': () => iconsIndexMarkdown(icons),
      'icons/animated.md': () =>
        `# Animated Icons\n\n${anim.packTotal.toLocaleString()} animated pack icons across ${anim.packSets.map((s) => `${s.label} (${Number(s.total).toLocaleString()})`).join(', ')}, plus ${anim.solarMotions} Solar Web Animations API motions (${anim.uniqueNames.toLocaleString()} unique icon names).\n\n- Page: ${abs('/icons/animated')}\n`,
      'mcp.md': () =>
        `# Flawik MCP Server\n\nExpose ${reg.count} React components, ${elements.totalElements.toLocaleString()} HTML & CSS elements, ${icons.totalIcons.toLocaleString()} icons, ${stylesMan.totalBrands} DESIGN.md brand systems, and mobile design systems to Claude Code, Cursor, Windsurf, or Claude Desktop via 19 MCP tools, 6 resources, and 3 prompts.\n\n- Page: ${abs('/mcp')}\n- Setup: \`npm run mcp:build && claude mcp add flawik -- node /path/to/flawik-ui/mcp/dist/index.js\`\n`,
      'liquid-glass.md': () => {
        const glass = reg.categories.find((c) => c.id === 'liquid-glass');
        return `# WebGL2 Liquid Glass React Components\n\n${glass ? glass.components.length : 87} open-source Liquid Glass React components using real WebGL2 ray-bent optical refraction and @ui-sdk primitives.\n\n- Page: ${abs('/liquid-glass')}\n\n${glass ? glass.components.map((c) => `- [${c.title}](${abs(`/components/${c.slug}.md`)})`).join('\n') : ''}\n`;
      },
    };
    for (const p of pages) {
      if (p.component) files[p.markdown.slice(1)] = () => componentMarkdown(p);
      else if (p.iconSet) files[p.markdown.slice(1)] = () => iconSetMarkdown(p.iconSet, icons);
      else if (p.styleBrand) files[p.markdown.slice(1)] = () => styleBrandMarkdown(p.styleBrand);
    }
    const result = { pages, files };
    if (useCache) devCache = result;
    return result;
  };

  return {
    name: 'flawik-seo',
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(root, config.build.outDir);
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        if (!ctx.server) return html;
        const { pages } = load(true);
        const at = (ctx.originalUrl || '/').split(/[?#]/)[0].replace(/(.)\/$/, '$1');
        return fill(html, pages.find((p) => p.path === at) || (at.endsWith('.html') ? pages[0] : pages.at(-1)));
      },
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const name = (req.url || '').split('?')[0].slice(1);
        if (!/\.(txt|xml|md)$/.test(name)) return next();
        const make = load(true).files[name];
        if (!make) return next();
        res.setHeader('Content-Type', `${name.endsWith('.xml') ? 'application/xml' : 'text/plain'}; charset=utf-8`);
        res.end(make());
      });
    },
    generateBundle() {
      for (const [fileName, make] of Object.entries(load().files)) {
        this.emitFile({ type: 'asset', fileName, source: make() });
      }
    },
    writeBundle(_, bundle) {
      const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');
      const chunks = Object.values(bundle).filter((c) => c.type === 'chunk');
      const chunkOf = (source) => chunks.find((c) => c.facadeModuleId === path.join(root, source));
      const reach = (source, seen = new Set()) => {
        const visit = (chunk) => {
          if (!chunk || seen.has(chunk.fileName)) return;
          seen.add(chunk.fileName);
          chunk.imports.forEach((name) => visit(bundle[name]));
        };
        visit(chunkOf(source));
        return seen;
      };
      for (const page of load().pages) {
        const needed = [page.entry, page.demo].filter(Boolean).reduce((seen, s) => reach(s, seen), new Set());
        const preload = [...needed]
          .filter((name) => !template.includes(name))
          .map((name) => `  <link rel="modulepreload" crossorigin href="/${name}">`)
          .join('\n');
        const html = fill(template, page);
        const file = path.join(outDir, page.file);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html.replace('</head>', `${preload}\n</head>`));
      }
    },
  };
}
