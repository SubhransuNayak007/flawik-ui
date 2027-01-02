/**
 * Vite plugin: serves raw source files from /source-data/ so FlawikShowcase
 * does NOT need `import.meta.glob('../ui/**', { query: '?raw' })` — eliminating
 * ~1,050 tiny duplicate ?raw chunks and shrinking ComponentsPage drastically.
 *
 * Serves both:
 *  - `src/components/ui/**`           as `<rel>` (and fetched at `/source-data/files/<rel>.txt`)
 *  - `src/components/liquid-glass/**` as `liquid-glass/<rel>` (fetched at `/source-data/files/liquid-glass/<rel>.txt`)
 */
import fs from 'node:fs';
import path from 'node:path';

const EXTS = /\.(jsx|tsx|js|ts|css)$/;

function walkFiles(dir, base = dir, prefix = '', out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      walkFiles(full, base, prefix, out);
    } else if (EXTS.test(ent.name)) {
      const rel = path.relative(base, full).split(path.sep).join('/');
      out.push(prefix ? `${prefix}/${rel}` : rel);
    }
  }
  return out;
}

export function sources() {
  let root = process.cwd();
  let uiDir = '';
  let lgDir = '';
  let outDir = '';
  let fileList = [];

  const refreshList = () => {
    uiDir = path.join(root, 'src', 'components', 'ui');
    lgDir = path.join(root, 'src', 'components', 'liquid-glass');
    fileList = [
      ...walkFiles(uiDir, uiDir, ''),
      ...walkFiles(lgDir, lgDir, 'liquid-glass'),
    ].sort();
  };

  const resolveSafeSource = (rel) => {
    if (!rel || rel.includes('..') || rel.startsWith('/') || rel.includes('\\')) return null;
    if (rel.startsWith('liquid-glass/')) {
      const sub = rel.slice('liquid-glass/'.length);
      const resolved = path.resolve(lgDir, sub);
      return resolved.startsWith(lgDir + path.sep) && fs.existsSync(resolved) ? resolved : null;
    }
    const resolved = path.resolve(uiDir, rel);
    return resolved.startsWith(uiDir + path.sep) && fs.existsSync(resolved) ? resolved : null;
  };

  return {
    name: 'flawik-sources',
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(root, config.build.outDir);
      refreshList();
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const urlPath = (req.url || '').split('?')[0];
        if (!urlPath.startsWith('/source-data/')) return next();
        refreshList();
        if (urlPath === '/source-data/manifest.json') {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ files: fileList }));
          return;
        }
        if (urlPath.startsWith('/source-data/files/') && urlPath.endsWith('.txt')) {
          const rel = decodeURIComponent(urlPath.slice('/source-data/files/'.length, -4));
          const resolved = resolveSafeSource(rel);
          if (!resolved) {
            res.statusCode = rel.includes('..') || rel.startsWith('/') || rel.includes('\\') ? 400 : 404;
            res.end(res.statusCode === 400 ? 'Bad path' : 'Not found');
            return;
          }
          res.setHeader('Content-Type', 'text/plain; charset=utf-8');
          res.end(fs.readFileSync(resolved, 'utf8'));
          return;
        }
        return next();
      });
    },
    writeBundle() {
      refreshList();
      const targetRoot = path.join(outDir, 'source-data');
      const filesRoot = path.join(targetRoot, 'files');
      fs.mkdirSync(filesRoot, { recursive: true });
      fs.writeFileSync(
        path.join(targetRoot, 'manifest.json'),
        JSON.stringify({ files: fileList }),
        'utf8'
      );
      for (const rel of fileList) {
        const src = resolveSafeSource(rel);
        if (!src) continue;
        const dest = path.join(filesRoot, `${rel}.txt`);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
      }
    },
  };
}
