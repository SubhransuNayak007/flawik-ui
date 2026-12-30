/**
 * Vite plugin: serves raw source files from /source-data/ so FlawikShowcase
 * does NOT need `import.meta.glob('../ui/**', { query: '?raw' })` — eliminating
 * ~1,050 tiny duplicate ?raw chunks and shrinking ComponentsPage drastically.
 */
import fs from 'node:fs';
import path from 'node:path';

const EXTS = /\.(jsx|tsx|js|ts|css)$/;

function walkUiFiles(uiDir, base = uiDir, out = []) {
  for (const ent of fs.readdirSync(base, { withFileTypes: true })) {
    const full = path.join(base, ent.name);
    if (ent.isDirectory()) {
      walkUiFiles(uiDir, full, out);
    } else if (EXTS.test(ent.name)) {
      const rel = path.relative(uiDir, full).split(path.sep).join('/');
      out.push(rel);
    }
  }
  return out;
}

export function sources() {
  let root = process.cwd();
  let uiDir = '';
  let outDir = '';
  let fileList = [];

  const refreshList = () => {
    uiDir = path.join(root, 'src', 'components', 'ui');
    fileList = fs.existsSync(uiDir) ? walkUiFiles(uiDir).sort() : [];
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
          if (rel.includes('..') || rel.startsWith('/') || rel.includes('\\')) {
            res.statusCode = 400;
            res.end('Bad path');
            return;
          }
          const resolved = path.resolve(uiDir, rel);
          if (!resolved.startsWith(uiDir + path.sep) || !fs.existsSync(resolved)) {
            res.statusCode = 404;
            res.end('Not found');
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
        const src = path.join(uiDir, rel);
        const dest = path.join(filesRoot, `${rel}.txt`);
        fs.mkdirSync(path.dirname(dest), { recursive: true });
        fs.copyFileSync(src, dest);
      }
    },
  };
}
