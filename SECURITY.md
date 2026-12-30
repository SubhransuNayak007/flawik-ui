# Security Policy

## Supported Versions

Flawik is maintained directly on the `main` branch. Security fixes are applied to the latest commit on `main`.

| Version | Supported |
| --- | --- |
| `main` (latest) | Yes |
| Older commits | No |

## Reporting a Vulnerability

If you discover a security vulnerability in Flawik (for example: XSS via SVG rendering, unsafe clip key handling in `api/clip.js`, CLI path traversal, or compromised registry manifests), please report it privately rather than opening a public issue:

1. Open a private security advisory on GitHub:
   https://github.com/SubhransuNayak007/flawik-ui/security/advisories/new
2. Include a clear description, affected file path(s) or component slug(s), reproduction steps, and suggested remediation if available.

We aim to acknowledge reports within 48 hours and ship a fix as quickly as possible after verification.

## Built-In Security Guarantees

- **SVG Sanitization**: Icon SVG fragments rendered in the browser pass through `src/components/icons/sanitizeSvg.js` before DOM insertion.
- **Registry & Shard Integrity**: `npm run test:security` (`scripts/test-security.mjs`) validates every manifest in `registry/` and checks all icon shards under `public/icons-data/` for unsafe markup.
- **Sandboxed Previews**: Pure HTML & CSS elements from `public/elements-data/` render in sandboxed zero-JS preview contexts.
- **No Committed Secrets**: Environment variables live strictly in `.env.local` (gitignored); see `.env.example` for the public list of optional Cloudflare R2 clip variables.
- **Strict Clip Serving**: `api/clip.js` validates requested clip keys strictly under `R2_CLIPS_PREFIX` to prevent arbitrary object reads.
