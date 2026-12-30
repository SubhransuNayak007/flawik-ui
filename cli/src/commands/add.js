import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import {
  readConfig,
  fetchRegistryItem,
  readSourceFile,
  listAllRegistryNames,
  validateSlug,
} from '../utils/registry.js';
import { detectPackageManager, installArgs, installCommand } from '../utils/package-manager.js';

const NPM_SPEC_RE = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*(?:@[a-z0-9][a-z0-9.+_-]*)?$/i;

function assertSafeNpmDep(spec) {
  if (typeof spec !== 'string' || !NPM_SPEC_RE.test(spec)) {
    throw new Error(`Refusing to install unsafe dependency specifier: "${spec}"`);
  }
  return spec;
}

function resolveTargetPath(componentsDir, target) {
  if (
    typeof target !== 'string' ||
    !target ||
    path.isAbsolute(target) ||
    target.includes('\\') ||
    target.split('/').some((seg) => seg === '..' || seg === '')
  ) {
    throw new Error(`Unsafe target path rejected: "${target}"`);
  }
  const base = path.resolve(componentsDir) + path.sep;
  const resolved = path.resolve(componentsDir, target);
  if (!resolved.startsWith(base)) {
    throw new Error(`Target path escapes components directory: "${target}"`);
  }
  return resolved;
}

function runPackageInstall(pm, deps, cwd) {
  const args = installArgs(pm, deps);
  if (process.platform === 'win32') {
    // Avoid `shell: true` with untrusted args; deps are already strictly allowlisted.
    // On Windows, invoke the npm JS entrypoint directly when available so no shell is spawned.
    const npmExecPath = process.env.npm_execpath;
    if (pm === 'npm' && npmExecPath && npmExecPath.endsWith('.js') && fs.existsSync(npmExecPath)) {
      return spawnSync(process.execPath, [npmExecPath, ...args], { cwd, stdio: 'inherit', shell: false });
    }
    // Locate the .cmd shim via PATH using cmd.exe only after strict allowlist validation of all args.
    const comspec = process.env.ComSpec || 'cmd.exe';
    return spawnSync(comspec, ['/d', '/s', '/c', pm, ...args], { cwd, stdio: 'inherit', shell: false });
  }
  return spawnSync(pm, args, { cwd, stdio: 'inherit', shell: false });
}

export async function runAdd(args) {
  if (args.length === 0) {
    throw new Error('Usage: flawik add <component...> | flawik add --all');
  }

  const unknownFlags = args.filter((a) => a.startsWith('-') && a !== '--all');
  if (unknownFlags.length > 0) {
    throw new Error(`Unknown option(s): ${unknownFlags.join(', ')}. Usage: flawik add <component...> | flawik add --all`);
  }

  const isAll = args.includes('--all');
  const requestedNames = isAll ? [] : args.map(validateSlug);

  const cwd = process.cwd();
  const config = readConfig(cwd);
  const componentsDir = path.resolve(cwd, config.aliases?.components || 'src/components/ui');

  const names = isAll ? await listAllRegistryNames(config) : requestedNames;
  if (names.length === 0) {
    throw new Error('No components found in the registry.');
  }

  const requestedSet = new Set(names);
  const resolved = new Map(); // name -> registry item
  const queue = [...names];
  while (queue.length) {
    const name = validateSlug(queue.shift());
    if (resolved.has(name)) continue;
    const item = await fetchRegistryItem(name, config);
    resolved.set(name, item);
    for (const dep of item.registryDependencies || []) {
      const safeDep = validateSlug(dep);
      if (!resolved.has(safeDep)) queue.push(safeDep);
    }
  }

  const npmDeps = new Set();
  fs.mkdirSync(componentsDir, { recursive: true });

  for (const [name, item] of resolved) {
    for (const dep of item.npmDependencies || []) npmDeps.add(assertSafeNpmDep(dep));

    for (const file of item.files || []) {
      const targetPath = resolveTargetPath(componentsDir, file.target);
      const wasExplicitlyRequested = isAll || requestedSet.has(name);
      if (fs.existsSync(targetPath) && !wasExplicitlyRequested) {
        console.log(`- skip  ${file.target} (already exists)`);
        continue;
      }
      const source = await readSourceFile(file.source, config);
      fs.mkdirSync(path.dirname(targetPath), { recursive: true });
      fs.writeFileSync(targetPath, source, 'utf8');
      console.log(`+ added ${file.target}`);
    }
  }

  if (npmDeps.size > 0) {
    const pm = detectPackageManager(cwd);
    const deps = [...npmDeps];
    console.log(`\nInstalling dependencies with ${pm}: ${installCommand(pm, deps)}`);
    const result = runPackageInstall(pm, deps, cwd);
    if (result.error || result.status !== 0) {
      throw new Error(`Failed to install dependencies. Run manually: ${installCommand(pm, deps)}`);
    }
  }

  console.log(`\nDone. Added: ${[...resolved.keys()].join(', ')}`);
}
