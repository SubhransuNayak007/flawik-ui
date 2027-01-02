# Flawik SEO, GEO & Off-Page Distribution Checklist

Generated from the verified January 2, 2027 multi-agent research masterplan. All code-side Phase 0 & Phase 1 work is complete in this repo; the steps below require your accounts, credentials, or domain registrar.

## 1. Publish npm Packages (Fixes Live 404 on `npx flawik` & MCP)

```bash
npm login
cd cli && npm publish --access public
cd ../mcp && npm run build && npm run smoke && npm publish --access public
```

Before publishing `mcp/`, add `"mcpName": "io.github.SubhransuNayak007/flawik"` to `mcp/package.json` so the Official MCP Registry accepts ownership verification.

## 2. Custom Domain Migration (Do Before Link Building)

1. Purchase a short apex domain (e.g. `flawik.dev`).
2. Attach it in Vercel (`prj_3CFgMR8UHHYKqiWH5hUjjkcLzVps`) and redirect `flawik-ui.vercel.app` → `https://<domain>` (permanent 301).
3. Update `SITE_URL` in `src/lib/pageMeta.js`, rebuild, and redeploy.
4. Verify the apex domain in **Google Search Console** (DNS TXT) and submit `https://<domain>/sitemap.xml`.
5. Use Search Console **Change of Address** if moving from an already-indexed property.
6. Optional: set `INDEXNOW_KEY` + create `public/<INDEXNOW_KEY>.txt` and run `node scripts/submit-indexnow.mjs` for Bing / Copilot / ChatGPT Search freshness (Google does not use IndexNow).

## 3. MCP Registry Submissions (Exact Late-2026 Order)

1. **Official MCP Registry** (`https://registry.modelcontextprotocol.io`) — run `mcp-publisher` using `mcp/server.json`.
2. **Glama** (`https://glama.ai`) — claim/submit the GitHub repo (syncs from Official Registry; prerequisite for `awesome-mcp-servers`).
3. **`github.com/punkpeye/awesome-mcp-servers`** — open a PR linking to the Glama listing.
4. **GitHub MCP Registry** — submit onboarding request in GitHub's discussion after Official Registry publication.
5. **Docker MCP Catalog** (`docker/mcp-registry`) — open a PR if shipping a container image.
- **Skip:** Smithery (shut down Oct 31, 2026) and PulseMCP (paused Sep 3, 2026; auto-imports from Official Registry).

## 4. Developer Ecosystem & Awesome-List PRs

- `github.com/noobnooc/awesome-design-dev`
- `github.com/birobirobiro/awesome-shadcn-ui`
- `github.com/2-fly-4-ai/awesome-shadcnui`
- `github.com/ZenithFr/web-element-repositories`

## 5. Content, Video & Community Launches (Zero Spam)

- **YouTube**: publish short demos of **WebGL2 Liquid Glass**, **`DESIGN.md` Studio**, and **Flawik MCP** with `"Flawik"` in the video title.
- **Hacker News (`Show HN`)**: post only once `npx flawik` and the custom domain work live with zero signup. Never ask for upvotes.
- **DEV.to / Hashnode**: technical write-up on real WebGL2 refraction + CSS fallback + `DESIGN.md` MCP integration.
- **Reddit**: follow Rule 2 and subreddit sidebar rules (`r/webdev` Showoff Saturday, `r/reactjs`). Disclose authorship.
- **Measurement**: track **Search Generative AI performance reports** in Google Search Console (launched Jun 2026, expanded Dec 2026). Evaluate AI citation visibility using **repeated sampling**, never single-run spot checks.
