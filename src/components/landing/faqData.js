/* ═══════════════════════════════════════════════════════════════════
   The landing page's FAQ - one source for two readers.

   The <Faq /> band renders these, and the build (scripts/vite-seo.mjs)
   writes the same text into index.html as FAQPage JSON-LD and into
   llms.txt. Search engines and answer engines mostly read the raw HTML
   without running the app, so the structured copy is what they quote;
   keeping both off one array means the page and what gets quoted about
   it cannot drift apart.

   This module only imports the site's address: vite.config loads it at
   build time, outside the app's module graph.

   Every answer is checked against the repo (README, cli/, the
   registry). Do not add a claim here that the code does not back.
   ═══════════════════════════════════════════════════════════════════ */

export { SITE_URL } from '../../lib/pageMeta.js';

/* `count` and `categories` come from the component registry, so the
   numbers here are always the shipped ones. */
export function buildFaq({
  count,
  categories,
  iconCount = 55417,
  iconSets = 24,
  iconStyles = 48,
  iconAnimatedCount = 1969,
  elementCount = 3144,
}) {
  const cats = categories.join(', ');
  const iconsLabel = iconCount.toLocaleString();
  const elementsLabel = elementCount.toLocaleString();
  const animatedLabel = iconAnimatedCount.toLocaleString();

  return [
    {
      q: 'What is Flawik?',
      a: `Flawik is a free, open-source library of ${count} animated React components, ${elementsLabel} HTML & CSS elements, and ${iconsLabel} multi-platform icons. You copy source code, prompts, or icon snippets straight into your own project and own them from then on.`,
    },
    {
      q: 'What icon sets and platforms are included?',
      a: `Flawik ships ${iconsLabel} icons across ${iconSets} sets and ${iconStyles} styles, plus ${animatedLabel} animated pack icons and 10 Solar Web Animations API motions. Copy ready-to-paste snippets for SVG, React, Vue, Svelte, Angular, React Native, Astro, SwiftUI, Flutter, Android Compose, HTML sprites, or Markdown.`,
    },
    {
      q: 'Is Flawik free for commercial projects?',
      a: 'Yes. Flawik is MIT licensed, so you can use it in personal and commercial work, modify it and ship it. See /attributions for full credits and open-source notices.',
    },
    {
      q: 'How do I add a component to my project?',
      a: 'Copy the source from the component\u2019s page at flawik-ui.vercel.app/components, copy its prompt and have your AI build it, or run the CLI: npx flawik add segmented-control. pnpm dlx, bunx and yarn dlx work too. The CLI copies the component, any stylesheet it needs, and prints the npm packages it depends on.',
      code: 'npx flawik add segmented-control',
    },
    {
      q: 'Can I build a component with AI instead of copying it?',
      a: 'Yes. Every component has a prompt that describes how it looks, moves and is put together. Paste it into Claude, Cursor, v0 or another coding agent and it builds its own version from scratch, which you can change by editing the prompt first.',
    },
    {
      q: 'Is Flawik an npm package I import?',
      a: 'No. There is no wrapper package to import and keep updated. Like shadcn/ui, the components are source files that live in your codebase, so you can restyle or rewrite any of them.',
    },
    {
      q: 'What does Flawik need to run?',
      a: 'React (the library is built on React 19) and Tailwind CSS 4. Some components also use Framer Motion, Lucide icons or three.js. Each component lists its own dependencies, and the CLI prints them when you add it.',
    },
    {
      q: 'Does Flawik work with Next.js?',
      a: 'Yes. The components are plain React, so they work in Next.js, Vite, Remix or any React setup. In the Next.js App Router, interactive components are client components: keep or add "use client" at the top of the file.',
    },
    {
      q: 'Are the components TypeScript or JavaScript?',
      a: 'Both. Each component ships in the language it was written in, .tsx or .jsx, and either drops into a TypeScript or JavaScript project.',
    },
    {
      q: 'What kinds of components are there?',
      a: `${count} components across ${categories.length} categories: ${cats}. Every one has a live preview, its props, copy-paste code and an AI prompt at flawik-ui.vercel.app/components.`,
    },
  ];
}

/* schema.org FAQPage, as Google and answer engines read it. */
export function faqJsonLd(faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}
