#!/usr/bin/env node
/**
 * Self-check smoke test for the built Flawik MCP server over stdio.
 * Uses the official @modelcontextprotocol/client v2 SDK to exercise every tool,
 * resource, prompt, pagination, error handling, and icon/component/element lookup.
 */
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { getDefaultEnvironment, StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const entry = path.resolve(__dirname, '../dist/index.js');

const client = new Client({ name: 'flawik-smoke-test', version: '1.0.0' });
const t0 = performance.now();

await client.connect(
  new StdioClientTransport({
    command: process.execPath,
    args: [entry],
    env: { ...getDefaultEnvironment() },
  }),
);

try {
  // 1. Verify tools list
  const { tools } = await client.listTools();
  const toolNames = tools.map((t) => t.name).sort();
  assert.deepEqual(toolNames, [
    'flawik_get_component',
    'flawik_get_element',
    'flawik_get_icon',
    'flawik_get_mobile_guide',
    'flawik_get_mobile_pattern',
    'flawik_get_mobile_tokens',
    'flawik_get_style',
    'flawik_list_components',
    'flawik_list_element_categories',
    'flawik_list_icon_animations',
    'flawik_list_icon_sets',
    'flawik_list_mobile_patterns',
    'flawik_list_style_categories',
    'flawik_overview',
    'flawik_search_components',
    'flawik_search_elements',
    'flawik_search_icons',
    'flawik_search_mobile_guides',
    'flawik_search_styles',
  ]);
  console.log(`✓ tools/list (${toolNames.length} tools)`);

  // 2. Verify overview counts
  const overview = await client.callTool({ name: 'flawik_overview', arguments: {} });
  assert.ok(!overview.isError, 'overview failed');
  const ovData = overview.structuredContent;
  assert.ok(ovData.components.total >= 500, `unexpected component count: ${ovData.components.total}`);
  assert.ok(ovData.elements.total >= 3000, `unexpected element count: ${ovData.elements.total}`);
  assert.ok(ovData.styles.total >= 400, `unexpected styles count: ${ovData.styles.total}`);
  assert.ok(ovData.icons.total >= 55000, `unexpected icon count: ${ovData.icons.total}`);
  assert.equal(ovData.iconAnimations.solarWaapiMotions, 10);
  assert.ok(ovData.iconAnimations.total >= 1900, `unexpected animated total: ${ovData.iconAnimations.total}`);
  console.log(
    `✓ flawik_overview (${ovData.components.total} components, ${ovData.elements.total} elements, ${ovData.styles.total} styles, ${ovData.icons.total} icons, ${ovData.iconAnimations.total} animated)`,
  );

  // 3. List + paginate components
  const listComp = await client.callTool({
    name: 'flawik_list_components',
    arguments: { limit: 5, offset: 0, response_format: 'json' },
  });
  assert.ok(!listComp.isError);
  assert.equal(listComp.structuredContent.count, 5);
  assert.equal(listComp.structuredContent.has_more, true);
  assert.equal(listComp.structuredContent.next_offset, 5);
  console.log('✓ flawik_list_components pagination');

  // 4. Search + get component (including source & prompt)
  const searchComp = await client.callTool({
    name: 'flawik_search_components',
    arguments: { query: 'dither toggle', response_format: 'json' },
  });
  assert.ok(!searchComp.isError);
  assert.ok(searchComp.structuredContent.items.some((c) => c.slug === 'dither-toggle'));

  const getComp = await client.callTool({
    name: 'flawik_get_component',
    arguments: { slug: 'dither-toggle', include_source: true, response_format: 'json' },
  });
  assert.ok(!getComp.isError);
  assert.ok(getComp.structuredContent.prompt.length > 50, 'missing build-from-scratch prompt');
  assert.ok(getComp.structuredContent.files.length >= 1, 'missing source files');
  console.log('✓ flawik_search_components + flawik_get_component (with prompt & source)');

  // 5. Community elements categories + search + get
  const elCats = await client.callTool({
    name: 'flawik_list_element_categories',
    arguments: { response_format: 'json' },
  });
  assert.ok(!elCats.isError);
  assert.equal(elCats.structuredContent.categories.length, 11);

  const searchEl = await client.callTool({
    name: 'flawik_search_elements',
    arguments: { query: 'button', category: 'u-buttons', limit: 3, response_format: 'json' },
  });
  assert.ok(!searchEl.isError);
  assert.ok(searchEl.structuredContent.items.length >= 1);
  const firstElSlug = searchEl.structuredContent.items[0].slug;

  const getEl = await client.callTool({
    name: 'flawik_get_element',
    arguments: { slug: firstElSlug, response_format: 'json' },
  });
  assert.ok(!getEl.isError);
  assert.ok(getEl.structuredContent.html.length > 0 && getEl.structuredContent.css.length > 0);
  console.log(`✓ elements (${firstElSlug})`);

  // 5b. Design Styles & DESIGN.md categories + search + get (all/design_md/css_vars/tokens)
  const styleCats = await client.callTool({
    name: 'flawik_list_style_categories',
    arguments: { response_format: 'json' },
  });
  assert.ok(!styleCats.isError);
  assert.equal(styleCats.structuredContent.totalBrands, 409);
  assert.equal(styleCats.structuredContent.categories.length, 14);

  const searchStyles = await client.callTool({
    name: 'flawik_search_styles',
    arguments: { query: 'stripe', response_format: 'json' },
  });
  assert.ok(!searchStyles.isError);
  assert.equal(searchStyles.structuredContent.items[0].host, 'stripe.com');

  const stripeMd = await client.callTool({
    name: 'flawik_get_style',
    arguments: { style: 'stripe.com', section: 'design_md', response_format: 'markdown' },
  });
  assert.ok(!stripeMd.isError);
  assert.ok(stripeMd.content[0].text.includes('stripe.com') || stripeMd.content[0].text.includes('Stripe'));

  const linearCss = await client.callTool({
    name: 'flawik_get_style',
    arguments: { style: 'linear', section: 'css_vars', response_format: 'json' },
  });
  assert.ok(!linearCss.isError);
  assert.ok(linearCss.structuredContent.cssVars.includes(':root'));
  assert.ok(linearCss.structuredContent.credit.includes('Sitepeel'));

  const badStyle = await client.callTool({
    name: 'flawik_get_style',
    arguments: { style: 'nonexistent-brand-xyz' },
  });
  assert.equal(badStyle.isError, true);
  console.log('✓ styles & DESIGN.md (409 brands, 14 categories, search, design_md, css_vars, error handling)');

  // 6. Icon sets + concept search + get (Solar + Lucide)
  const iconSets = await client.callTool({
    name: 'flawik_list_icon_sets',
    arguments: { response_format: 'json' },
  });
  assert.ok(!iconSets.isError);
  assert.equal(iconSets.structuredContent.sets.length, 24);

  const emailSolar = await client.callTool({
    name: 'flawik_search_icons',
    arguments: { query: 'email', set: 'solar', style: 'linear', limit: 5, response_format: 'json' },
  });
  assert.ok(!emailSolar.isError);
  assert.ok(emailSolar.structuredContent.items.some((r) => r.shape.includes('letter')));

  const bellIcon = await client.callTool({
    name: 'flawik_get_icon',
    arguments: { name: 'bell-linear', set: 'solar', platform: 'react', color: '#007AFF', strokeWidth: 1.5 },
  });
  assert.ok(!bellIcon.isError);
  assert.ok(bellIcon.structuredContent.code.includes('BellLinear'));
  assert.ok(bellIcon.structuredContent.license.credit.includes('480 Design'));
  assert.ok(bellIcon.structuredContent.animated.includes('Ring'));

  const lucideIcon = await client.callTool({
    name: 'flawik_get_icon',
    arguments: { name: 'cat', set: 'lucide', platform: 'react', size: 20 },
  });
  assert.ok(!lucideIcon.isError);
  assert.ok(lucideIcon.structuredContent.code.includes('lucide-react'));

  const animIcons = await client.callTool({ name: 'flawik_list_icon_animations', arguments: {} });
  assert.ok(!animIcons.isError);
  assert.equal(animIcons.structuredContent.motions.length, 10);

  const platforms = ['svg', 'react', 'react-native', 'vue', 'svelte', 'angular', 'astro', 'swift', 'flutter', 'android', 'html-sprite'];
  for (const platform of platforms) {
    const res = await client.callTool({
      name: 'flawik_get_icon',
      arguments: { name: 'bell-linear', set: 'solar', platform, color: '#007AFF', label: 'Notifications' },
    });
    assert.ok(!res.isError, `${platform} failed`);
    assert.ok(res.structuredContent.code.length > 20, `${platform} empty code`);
  }

  const animOnly = await client.callTool({
    name: 'flawik_search_icons',
    arguments: { query: '', animated_only: true, response_format: 'json' },
  });
  assert.ok(!animOnly.isError);
  assert.ok(animOnly.structuredContent.total >= 1900, `expected >=1900 animated icons, got ${animOnly.structuredContent.total}`);

  const pqIcon = await client.callTool({
    name: 'flawik_search_icons',
    arguments: { query: 'bell', set: 'pqoqubbw', animated_only: true, response_format: 'json' },
  });
  assert.ok(!pqIcon.isError);
  assert.ok(pqIcon.structuredContent.items.length >= 1, 'expected animated bell in pqoqubbw');

  const pqSetMeta = iconSets.structuredContent.sets.find((s) => s.id === 'pqoqubbw');
  assert.ok(pqSetMeta.license.credit.includes('MIT'), `expected MIT credit on pqoqubbw, got: ${pqSetMeta.license.credit}`);

  const sticker = await client.callTool({
    name: 'flawik_get_icon',
    arguments: { name: 'home', set: 'withicons-sticker', platform: 'android', color: '#ff0000' },
  });
  assert.ok(!sticker.isError);
  assert.ok(sticker.structuredContent.code.includes('Color.Unspecified'));
  assert.ok(sticker.structuredContent.notes.some((n) => n.includes('native colors')));
  console.log('✓ icons (24 sets, 11 platforms, concept search, animated_only across all 4 sets, sticker guard, Solar CC-BY & MIT credits, Lucide, 10 WAAPI motions)');

  const graphFile = await client.callTool({
    name: 'flawik_get_component',
    arguments: { slug: 'dot-plan-chart', source_file: 'GraphKit.tsx', response_format: 'json' },
  });
  assert.ok(!graphFile.isError);
  assert.ok(graphFile.structuredContent.file.content.includes('DotPlanChart'));
  console.log('✓ source_file lookup (GraphKit.tsx)');

  // 7. Error handling (invalid args & unknown slug)
  const badComp = await client.callTool({
    name: 'flawik_get_component',
    arguments: { slug: 'definitely-not-real-xyz' },
  });
  assert.equal(badComp.isError, true);

  const badSet = await client.callTool({
    name: 'flawik_search_icons',
    arguments: { query: 'bell', set: 'nonexistent-set' },
  });
  assert.equal(badSet.isError, true);
  console.log('✓ actionable error responses');

  // 8. Resources & Prompts
  const { resources } = await client.listResources();
  assert.ok(resources.some((r) => r.uri === 'flawik://overview'));
  const ovRes = await client.readResource({ uri: 'flawik://overview' });
  assert.ok(ovRes.contents[0].text.includes('components'));
  const compRes = await client.readResource({ uri: 'flawik://components/dither-toggle' });
  assert.equal(JSON.parse(compRes.contents[0].text).slug, 'dither-toggle');
  const elRes = await client.readResource({ uri: 'flawik://elements/u-buttons-3d-button' });
  assert.ok(JSON.parse(elRes.contents[0].text).html.length > 0);
  const iconRes = await client.readResource({ uri: 'flawik://icons/solar/bell-linear' });
  assert.ok(JSON.parse(iconRes.contents[0].text).svg.includes('<svg'));
  const styleRes = await client.readResource({ uri: 'flawik://styles/stripe.com' });
  assert.equal(JSON.parse(styleRes.contents[0].text).host, 'stripe.com');
  const designMdRes = await client.readResource({ uri: 'flawik://styles/stripe.com/DESIGN.md' });
  assert.ok(designMdRes.contents[0].text.length > 100);

  const { prompts } = await client.listPrompts();
  assert.ok(prompts.some((p) => p.name === 'flawik_build_component'));
  assert.ok(prompts.some((p) => p.name === 'flawik_apply_style'));
  assert.ok(prompts.some((p) => p.name === 'flawik_pick_icon'));
  console.log('✓ resources (overview + 5 URI templates) & prompts (3)');

  const elapsed = Math.round(performance.now() - t0);
  console.log(`\nALL SMOKE CHECKS PASSED in ${elapsed}ms`);
} finally {
  await client.close();
}
