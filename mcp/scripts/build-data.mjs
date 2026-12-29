#!/usr/bin/env node
/**
 * Builds mcp/data/components.json and mcp/data/icon-meta.json from Flawik's
 * canonical source files so the MCP server stays 100% in sync with the website
 * with zero runtime dependency on React, Vite, or TypeScript source loaders.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MCP_DIR = path.resolve(__dirname, '..');
const ROOT = path.resolve(MCP_DIR, '..');
const DATA_DIR = path.join(MCP_DIR, 'data');

const importRoot = (rel) => import(pathToFileURL(path.join(ROOT, rel)).href);

function parseDocsRegistryCategories(src) {
  const categories = [];
  const components = [];
  const tokenRegex =
    /\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',[\s\S]*?description:\s*'((?:[^'\\]|\\.)*)',\s*components:\s*\[|makeLazy\(\s*'((?:[^'\\]|\\.)*)'\s*,\s*'((?:[^'\\]|\\.)*)'\s*,\s*\(\)\s*=>\s*import\(['"]([^'"]+)['"]\)\s*,\s*'([^']+)'\s*\)/g;
  let m;
  let currentCat = null;
  while ((m = tokenRegex.exec(src)) !== null) {
    if (m[1]) {
      currentCat = { id: m[1], name: m[2], description: m[3].replace(/\\'/g, "'") };
      categories.push(currentCat);
      continue;
    }
    components.push({
      title: m[4].replace(/\\'/g, "'"),
      slug: m[5],
      importPath: m[6],
      fileName: m[7],
      categoryId: currentCat?.id ?? 'components',
      categoryName: currentCat?.name ?? 'Components',
    });
  }
  return { categories, components };
}

function parseIconConcepts(src) {
  const start = src.indexOf('export const CONCEPTS');
  if (start === -1) return [];
  const eq = src.indexOf('= [', start);
  if (eq === -1) return [];
  const concepts = [];
  const entryRe = /\{\s*words:\s*\[([^\]]*)\]\s*,\s*terms:\s*\[([^\]]*)\]\s*\}/g;
  const strRe = /'([^']+)'/g;
  const slice = src.slice(eq);
  let m;
  while ((m = entryRe.exec(slice)) !== null) {
    const words = [...m[1].matchAll(strRe)].map((x) => x[1]);
    const terms = [...m[2].matchAll(strRe)].map((x) => x[1]);
    if (words.length && terms.length) concepts.push({ words, terms });
  }
  return concepts;
}

function parseIconMotions(src) {
  const motions = [];
  const blockRe = /name:\s*'([^']+)'\s*,\s*label:\s*'([^']+)'\s*,\s*trigger:\s*'(hover|toggle)'/g;
  let m;
  while ((m = blockRe.exec(src)) !== null) {
    motions.push({ name: m[1], label: m[2], trigger: m[3] });
  }
  return motions;
}

async function main() {
  fs.mkdirSync(DATA_DIR, { recursive: true });

  const [docsMod, recipesMod, promptsMod, usageMod] = await Promise.all([
    importRoot('src/components/componentDocs.js'),
    importRoot('src/components/componentRecipes.js'),
    importRoot('src/components/componentPrompts.js'),
    importRoot('src/components/componentUsage.js'),
  ]);

  const docsRegistrySrc = fs.readFileSync(path.join(ROOT, 'src/components/docsRegistry.js'), 'utf8');
  const { categories, components: entries } = parseDocsRegistryCategories(docsRegistrySrc);

  const builtComponents = [];
  const missingRegistry = [];

  for (const entry of entries) {
    const regPath = path.join(ROOT, 'registry', `${entry.slug}.json`);
    if (!fs.existsSync(regPath)) {
      missingRegistry.push(entry.slug);
    }
    const manifest = fs.existsSync(regPath)
      ? JSON.parse(fs.readFileSync(regPath, 'utf8'))
      : {
          name: entry.slug,
          category: entry.categoryId,
          npmDependencies: [],
          registryDependencies: [],
          files: [],
        };

    const doc = docsMod.getComponentDoc(entry.slug) ?? null;
    const recipe = recipesMod.getComponentRecipe(entry.slug) ?? null;
    const prompt = promptsMod.buildComponentPrompt({ slug: entry.slug, title: entry.title, doc }) || '';
    const usage = usageMod.getComponentUsage(entry.slug) ?? null;

    const files = [];
    for (const f of manifest.files ?? []) {
      const abs = path.join(ROOT, f.source);
      if (!fs.existsSync(abs)) continue;
      files.push({
        source: f.source,
        target: f.target,
        content: fs.readFileSync(abs, 'utf8'),
      });
    }

    builtComponents.push({
      slug: entry.slug,
      title: entry.title,
      category: entry.categoryId,
      categoryName: entry.categoryName,
      hint: doc?.hint ?? null,
      description: doc?.description ?? '',
      interaction: doc?.interaction ?? '',
      props: doc?.props ?? [],
      recipe,
      prompt,
      usage,
      npmDependencies: manifest.npmDependencies ?? [],
      registryDependencies: manifest.registryDependencies ?? [],
      files,
    });
  }

  const componentsPayload = {
    generatedAt: new Date().toISOString(),
    totalComponents: builtComponents.length,
    categories: categories.map((c) => ({
      ...c,
      count: builtComponents.filter((item) => item.category === c.id).length,
    })),
    components: builtComponents,
  };

  fs.writeFileSync(
    path.join(DATA_DIR, 'components.json'),
    JSON.stringify(componentsPayload),
    'utf8',
  );

  // Extract related-word search concepts & WAAPI motion metadata from icons-d2
  const relatedSrc = fs.readFileSync(
    path.join(ROOT, 'icons-d2/packages/mcp/src/related.ts'),
    'utf8',
  );
  const motionsSrc = fs.readFileSync(
    path.join(ROOT, 'icons-d2/packages/animated/src/motions.ts'),
    'utf8',
  );

  const iconMeta = {
    generatedAt: new Date().toISOString(),
    concepts: parseIconConcepts(relatedSrc),
    motions: parseIconMotions(motionsSrc),
  };

  fs.writeFileSync(
    path.join(DATA_DIR, 'icon-meta.json'),
    JSON.stringify(iconMeta),
    'utf8',
  );

  const compSize = (fs.statSync(path.join(DATA_DIR, 'components.json')).size / 1024).toFixed(1);
  console.log(
    `[flawik-mcp] Built data: ${builtComponents.length} components (${categories.length} categories, ${compSize} KB), ${iconMeta.concepts.length} icon concepts, ${iconMeta.motions.length} motions.`,
  );
  if (missingRegistry.length) {
    console.warn(`[flawik-mcp] Components missing registry/<slug>.json: ${missingRegistry.join(', ')}`);
  }
}

main().catch((err) => {
  console.error('[flawik-mcp] Failed to build data:', err);
  process.exit(1);
});
