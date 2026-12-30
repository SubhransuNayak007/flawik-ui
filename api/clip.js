import { AwsClient } from 'aws4fetch';

/* ═══════════════════════════════════════════════════════════════════
   /clips/* - the recorded component clips, out of a private R2 bucket.

   vercel.json rewrites /clips/<key> to /api/clip?key=<key>. The bucket
   is shared with another project and stays private, so it is never
   made public for this: the function signs one request to R2 with
   credentials that live only in the server environment, and hands
   back what R2 answers.

   It serves clips and nothing else. A key must look like a clip
   (bento/<slug>.mp4, gallery/<light|dark>/<slug>.jpg ...) and is
   joined under R2_CLIPS_PREFIX, so no request can reach any other
   object in the bucket, whatever it puts in the path.

   Range is passed through and R2 answers it natively: Safari will not
   play a video from a server that cannot serve byte ranges. The CDN
   caches the answers (s-maxage), so the function runs once per clip
   per edge per day rather than once per view.
   ═══════════════════════════════════════════════════════════════════ */

const KEY = /^(bento|gallery\/(light|dark))\/[a-z0-9]+(-[a-z0-9]+)*\.(mp4|jpg)$/;

const PASS = ['content-type', 'content-length', 'content-range', 'accept-ranges', 'etag', 'last-modified'];

const CACHE = 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800';

let client = null;

function r2() {
  const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET } = process.env;
  if (!R2_ACCOUNT_ID || !R2_ACCESS_KEY_ID || !R2_SECRET_ACCESS_KEY || !R2_BUCKET) return null;
  client ??= new AwsClient({
    accessKeyId: R2_ACCESS_KEY_ID,
    secretAccessKey: R2_SECRET_ACCESS_KEY,
    service: 's3',
    region: 'auto',
  });
  const rawPrefix = process.env.R2_CLIPS_PREFIX || 'flawik/clips/';
  const prefix = rawPrefix.endsWith('/') ? rawPrefix : `${rawPrefix}/`;
  return {
    client,
    base: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${R2_BUCKET}/`,
    prefix,
  };
}

async function serve(request, method) {
  let key = '';
  try {
    key = new URL(request.url).searchParams.get('key') ?? '';
  } catch {
    return new Response('Bad request', { status: 400 });
  }
  if (!KEY.test(key)) return new Response('Not found', { status: 404 });

  const store = r2();
  if (!store) return new Response('Clips are not configured', { status: 503 });

  const range = request.headers.get('range');
  let upstream;
  try {
    upstream = await store.client.fetch(store.base + store.prefix + key, {
      method,
      headers: range ? { range } : {},
    });
  } catch {
    return new Response('Upstream error', { status: 502 });
  }

  if (upstream.status === 404 || upstream.status === 403) {
    // Never echo R2's own error body: it names the bucket.
    return new Response('Not found', { status: 404 });
  }
  if (!upstream.ok) return new Response('Upstream error', { status: 502 });

  const cacheControl = upstream.status === 206 ? 'public, max-age=3600, no-transform' : CACHE;
  const headers = new Headers({ 'cache-control': cacheControl, 'x-content-type-options': 'nosniff' });
  for (const name of PASS) {
    const value = upstream.headers.get(name);
    if (value) headers.set(name, value);
  }
  if (!headers.has('accept-ranges')) headers.set('accept-ranges', 'bytes');

  return new Response(method === 'HEAD' ? null : upstream.body, { status: upstream.status, headers });
}

export function GET(request) {
  return serve(request, 'GET');
}

export function HEAD(request) {
  return serve(request, 'HEAD');
}
