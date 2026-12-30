import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// When developing inside the Flawik monorepo the registry lives two levels up.
// A real published install falls back to fetching from components.json's registryUrl.
const LOCAL_REGISTRY_DIR = path.resolve(__dirname, '../../../registry');

export function readConfig(cwd = process.cwd()) {
  const configPath = path.join(cwd, 'components.json');
  if (!fs.existsSync(configPath)) {
    throw new Error(
      'No components.json found in this project. Run `npx flawik init` first (or copy components.json from the Flawik repo).'
    );
  }
  return JSON.parse(fs.readFileSync(configPath, 'utf8'));
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const REPO_ROOT = path.resolve(LOCAL_REGISTRY_DIR, '..');

function assertWithin(baseDir, resolvedPath, label) {
  const normalizedBase = path.resolve(baseDir) + path.sep;
  const normalizedTarget = path.resolve(resolvedPath);
  if (!normalizedTarget.startsWith(normalizedBase)) {
    throw new Error(`Unsafe ${label} path rejected: escapes allowed directory`);
  }
  return normalizedTarget;
}

export function validateSlug(name) {
  if (typeof name !== 'string' || !SLUG_RE.test(name)) {
    throw new Error(`Invalid component slug "${name}". Use lowercase letters, numbers, and hyphens only.`);
  }
  return name;
}

export function validateRelativeSource(source) {
  if (
    typeof source !== 'string' ||
    !source ||
    source.startsWith('/') ||
    source.includes('\\') ||
    source.includes('://') ||
    source.split('/').some((seg) => seg === '..' || seg === '')
  ) {
    throw new Error(`Unsafe source path rejected: "${source}"`);
  }
  return source;
}

export async function fetchRegistryItem(name, config) {
  validateSlug(name);
  const localPath = assertWithin(LOCAL_REGISTRY_DIR, path.join(LOCAL_REGISTRY_DIR, `${name}.json`), 'registry');
  if (fs.existsSync(localPath)) {
    return JSON.parse(fs.readFileSync(localPath, 'utf8'));
  }

  const url = `${config.registryUrl.replace(/\/$/, '')}/${encodeURIComponent(name)}.json`;
  let res;
  try {
    res = await fetch(url);
  } catch (err) {
    throw new Error(`Network request failed fetching ${url}: ${err.message}`, { cause: err.cause || err });
  }
  if (!res.ok) {
    throw new Error(`Component "${name}" not found in registry (${url})`);
  }
  return res.json();
}

export async function listAllRegistryNames(config) {
  if (fs.existsSync(LOCAL_REGISTRY_DIR)) {
    return fs
      .readdirSync(LOCAL_REGISTRY_DIR)
      .filter((f) => f.endsWith('.json') && f !== 'schema.json' && f !== 'index.json')
      .map((f) => f.replace(/\.json$/, ''))
      .filter((n) => SLUG_RE.test(n));
  }

  if (!config?.registryUrl) return [];
  const indexUrl = `${config.registryUrl.replace(/\/$/, '')}/index.json`;
  let res;
  try {
    res = await fetch(indexUrl);
  } catch (err) {
    throw new Error(`Network request failed fetching ${indexUrl}: ${err.message}`, { cause: err.cause || err });
  }
  if (!res.ok) {
    throw new Error(`Could not fetch registry index (${indexUrl}): HTTP ${res.status}`);
  }
  const data = await res.json();
  const list = Array.isArray(data) ? data : Array.isArray(data?.components) ? data.components : [];
  return list.filter((n) => typeof n === 'string' && SLUG_RE.test(n));
}

/** Resolves a file's raw source, either from local disk (monorepo dev) or over HTTP. */
export async function readSourceFile(source, config) {
  validateRelativeSource(source);
  const localPath = assertWithin(REPO_ROOT, path.resolve(REPO_ROOT, source), 'source');
  if (fs.existsSync(localPath)) {
    return fs.readFileSync(localPath, 'utf8');
  }

  // Outside the monorepo (a real published install) there's no local registry/
  // folder — fall back to fetching the file straight from the public GitHub repo.
  const base = config?.repoRawUrl || config?.registryUrl?.replace(/\/registry\/?$/, '');
  if (!base) {
    throw new Error(`No repoRawUrl or registryUrl configured to fetch "${source}"`);
  }
  const url = `${base.replace(/\/$/, '')}/${source}`;
  let res;
  try {
    res = await fetch(url);
  } catch (err) {
    throw new Error(`Network request failed fetching ${url}: ${err.message}`, { cause: err.cause || err });
  }
  if (!res.ok) throw new Error(`Could not fetch source file: ${url}`);
  return res.text();
}
