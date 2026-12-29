/**
 * Multi-platform icon snippet generator for Flawik.
 * Produces ready-to-paste code for SVG, React, React Native, Vue, Svelte, Angular, Astro,
 * SwiftUI, Flutter, Android Compose, HTML sprite, Animated WAAPI/baked SVG, and Markdown.
 */

export const PLATFORMS = [
  { id: 'svg', label: 'SVG' },
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
  { id: 'svelte', label: 'Svelte' },
  { id: 'angular', label: 'Angular' },
  { id: 'swift', label: 'SwiftUI' },
  { id: 'flutter', label: 'Flutter' },
  { id: 'android', label: 'Android' },
  { id: 'react-native', label: 'RN' },
  { id: 'astro', label: 'Astro' },
  { id: 'html-sprite', label: 'Sprite' },
];

export const pascal = (name) => {
  const id = name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
  return /^[0-9]/.test(id) ? `Icon${id}` : id;
};

export const camel = (name) => {
  const p = pascal(name);
  return p.charAt(0).toLowerCase() + p.slice(1);
};

export const snake = (name) => (/^[0-9]/.test(name) ? `icon_${name}` : name).replace(/-/g, '_');

const SWIFT = {
  solar: { module: 'SolarIcons', view: 'SolarIconView', image: 'solar' },
  pixelarticons: { module: 'Pixelarticons', view: 'PixelarticonView', image: 'pixelarticon' },
  'withicons-sticker': { module: 'StickerIcons', view: 'StickerIconView', image: 'stickerIcon' },
  vadivam: { module: 'VadivamIcons', view: 'VadivamIconView', image: 'vadivam' },
};

const FLUTTER = {
  solar: { library: 'icons_d2', cls: 'SolarIcons', widget: 'SolarIcon' },
  pixelarticons: { library: 'pixelarticons', cls: 'Pixelarticons', widget: 'Pixelarticon' },
  'withicons-sticker': { library: 'sticker', cls: 'StickerIcons', widget: 'StickerIcon' },
  vadivam: { library: 'vadivam', cls: 'VadivamIcons', widget: 'VadivamIcon' },
};

const npmPath = (pkg, set, rest = '') => [`@flawik/icons-${pkg}`, set.subpath, rest].filter(Boolean).join('/');
const round3 = (n) => Math.round(n * 1000) / 1000;
const humanLabel = (base) => base.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

export function hexRgb(color) {
  if (!color) return undefined;
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
  if (!m) return undefined;
  const hex = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const jsxValue = (s) => (/["\\&{}\r\n]/.test(s) ? `{${JSON.stringify(s)}}` : `"${s}"`);
const angularValue = (s) => escapeAttr(s).replace(/\\/g, '&#92;').replace(/`/g, '&#96;').replace(/\$/g, '&#36;');
const quoted = (s) => `'${s.replace(/[\\']/g, '\\$&').replace(/\n/g, '\\n').replace(/\r/g, '\\r')}'`;
const angularAttr = (name, s) =>
  s.includes('{{') ? `[${name}]="${angularValue(quoted(s).replace(/\{/g, '\\u007b'))}"` : `${name}="${angularValue(s)}"`;
const kotlinString = (s) => JSON.stringify(s).replace(/\$/g, '\\$');
const dartString = (s) => quoted(s).replace(/\$/g, '\\$');

export function scaleSvgBody(body, defaultStrokeWidth, strokeWidth, stroked) {
  if (!stroked || strokeWidth === undefined || strokeWidth === defaultStrokeWidth) return body;
  const ratio = strokeWidth / defaultStrokeWidth;
  return body.replace(/stroke-width="([\d.]+)"/g, (_, w) => `stroke-width="${round3(Number(w) * ratio)}"`);
}

export function svgMarkup(icon, set, options = {}) {
  const size = options.size ?? 24;
  const body = scaleSvgBody(icon.body, set.defaultStrokeWidth, options.strokeWidth, options.stroked);
  const color = set.multicolor ? undefined : options.color;
  const a11y = options.label ? ` role="img" aria-label="${escapeAttr(options.label)}"` : ' aria-hidden="true"';
  const viewBox = icon.viewBox || set?.viewBox || '0 0 24 24';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${viewBox}"${color && color !== 'currentColor' ? ` color="${escapeAttr(color)}"` : ''}${a11y}>${body}</svg>`;
}

export function buildSnippet(icon, set, platform, options = {}) {
  const Name = pascal(icon.name);
  const size = options.size && options.size !== 24 ? options.size : undefined;
  const color = set.multicolor || options.color === 'currentColor' ? undefined : options.color;
  const sw =
    options.strokeWidth !== undefined && options.stroked && options.strokeWidth !== set.defaultStrokeWidth
      ? options.strokeWidth
      : undefined;
  const notes = [];

  if (set.multicolor && options.color && options.color !== 'currentColor') {
    notes.push(`${set.label} icons keep their native colors, so color tinting is omitted.`);
  }
  if (!options.stroked && options.strokeWidth !== undefined && options.strokeWidth !== set.defaultStrokeWidth) {
    notes.push(`The ${options.styleLabel || icon.style} style is filled, so strokeWidth does not apply.`);
  }

  const jsxProps = [
    size !== undefined && `size={${size}}`,
    color && `color=${jsxValue(color)}`,
    sw !== undefined && `strokeWidth={${sw}}`,
    options.label && `title=${jsxValue(options.label)}`,
  ].filter(Boolean);
  const jsxTag = `<${[Name, ...jsxProps].join(' ')} />`;

  switch (platform) {
    case 'svg':
      return {
        language: 'svg',
        install: 'npm i @flawik/icons-svg',
        code: svgMarkup(icon, set, options),
        notes: [...notes, `File: ${npmPath('svg', set, `svg/${icon.name}.svg`)}`],
      };

    case 'react':
      if (set.npmPackage) {
        const importName = set.id === 'tabler' ? `Icon${pascal(icon.base)}${options.styleId === 'filled' ? 'Filled' : ''}` : pascal(icon.base);
        const installCmd = `npm i ${set.npmPackage}`;
        const code =
          set.id === 'svgl' || set.id === 'simple-icons'
            ? `// ${set.label} — copy standalone SVG or load via ${set.npmPackage}\nexport function ${pascal(icon.name)}Icon() {\n  return (\n    ${svgMarkup(icon, set, options)}\n  )\n}`
            : set.id === 'hugeicons'
              ? `import { HugeiconsIcon } from '@hugeicons/react'\nimport { ${importName}Icon } from '${set.npmPackage}'\n\nexport function Example() {\n  return <HugeiconsIcon icon={${importName}Icon} size={${size ?? 24}} strokeWidth={${sw ?? 1.5}} />\n}`
              : `import { ${importName} } from '${set.npmPackage}'\n\nexport function Example() {\n  return <${importName}${size !== undefined ? ` size={${size}}` : ''}${color ? ` color=${jsxValue(color)}` : ''} />\n}`;
        return {
          language: 'tsx',
          install: installCmd,
          code,
          notes: [...notes, `Upstream source: ${set.repoUrl} (${set.license.title})`],
        };
      }
      return {
        language: 'tsx',
        install: 'npm i @flawik/icons-react',
        code: `import { ${Name} } from '${npmPath('react', set)}'\n\nexport function Example() {\n  return ${jsxTag}\n}`,
        notes: [...notes, `Tree-shakeable import: import ${Name} from '${npmPath('react', set, `icons/${icon.name}`)}'`],
      };

    case 'react-native':
      return {
        language: 'tsx',
        install: 'npm i @flawik/icons-react-native react-native-svg',
        code: `import ${Name} from '${npmPath('react-native', set, `icons/${icon.name}`)}'\n\nexport function Example() {\n  return ${jsxTag}\n}`,
        notes: [...notes, "Import from /icons/<name>: Metro doesn't tree-shake the barrel."],
      };

    case 'vue': {
      const attrs = [
        size !== undefined && `:size="${size}"`,
        color && `color="${escapeAttr(color)}"`,
        sw !== undefined && `:stroke-width="${sw}"`,
        options.label && `title="${escapeAttr(options.label)}"`,
      ].filter(Boolean);
      return {
        language: 'vue',
        install: 'npm i @flawik/icons-vue',
        code: `<script setup lang="ts">\nimport { ${Name} } from '${npmPath('vue', set)}'\n</script>\n\n<template>\n  <${[Name, ...attrs].join(' ')} />\n</template>`,
        notes,
      };
    }

    case 'svelte':
      return {
        language: 'svelte',
        install: 'npm i @flawik/icons-svelte',
        code: `<script lang="ts">\n  import { ${Name} } from '${npmPath('svelte', set)}'\n</script>\n\n${jsxTag}`,
        notes,
      };

    case 'angular': {
      const attrs = [
        `[icon]="${Name}"`,
        size !== undefined && `[size]="${size}"`,
        color && angularAttr('color', color),
        sw !== undefined && `[strokeWidth]="${sw}"`,
        options.label && angularAttr('title', options.label),
      ].filter(Boolean);
      return {
        language: 'ts',
        install: 'npm i @flawik/icons-angular',
        code:
          `import { Component } from '@angular/core'\nimport { FlawikIcon, ${Name} } from '${npmPath('angular', set)}'\n\n` +
          `@Component({\n  selector: 'app-example',\n  imports: [FlawikIcon],\n  template: \`<flawik-icon ${attrs.join(' ')} />\`,\n})\n` +
          `export class Example {\n  protected readonly ${Name} = ${Name}\n}`,
        notes: [...notes, 'Every set re-exports the <flawik-icon> standalone component.'],
      };
    }

    case 'astro': {
      const attrs = [
        size !== undefined && `width={${size}} height={${size}}`,
        color && `color=${jsxValue(color)}`,
        options.label ? `role="img" aria-label=${jsxValue(options.label)}` : 'aria-hidden="true"',
      ].filter(Boolean);
      if (sw !== undefined) notes.push(`Astro inlines the SVG file, so the stroke stays at ${set.defaultStrokeWidth}.`);
      return {
        language: 'astro',
        install: 'npm i @flawik/icons-svg',
        code: `---\nimport ${Name} from '${npmPath('svg', set, `svg/${icon.name}.svg`)}'\n---\n\n<${[Name, ...attrs].join(' ')} />`,
        notes: [...notes, 'Astro 5.7+ imports .svg files as components.'],
      };
    }

    case 'swift': {
      const s = SWIFT[set.id];
      if (!s) {
        return {
          language: 'swift',
          install: `// Use standalone SVG asset for ${set.label}`,
          code: `// ${set.label} is distributed as SVG / web packages.\n// Download the SVG and add it to Assets.xcassets, then render:\nImage("${icon.name}")\n    .resizable()\n    .frame(width: ${options.size ?? 24}, height: ${options.size ?? 24})`,
          notes: [`Upstream source: ${set.repoUrl || 'icon library'} (${set.license.title}).`],
        };
      }
      const rgb = color ? hexRgb(color) : undefined;
      if (color && !rgb) notes.push('Swift needs a hex color to convert; the color was omitted.');
      const args = [
        `.${camel(icon.name)}`,
        size !== undefined && `size: ${size}`,
        rgb && `color: Color(red: ${round3(rgb[0] / 255)}, green: ${round3(rgb[1] / 255)}, blue: ${round3(rgb[2] / 255)})`,
        sw !== undefined && `strokeWidth: ${sw}`,
        `label: ${JSON.stringify(options.label ?? humanLabel(icon.base))}`,
      ].filter(Boolean);
      return {
        language: 'swift',
        install: `// Package.swift (Flawik Icons)\n.product(name: "${s.module}", package: "flawik-icons")`,
        code: `import SwiftUI\nimport ${s.module}\n\nstruct ExampleView: View {\n    var body: some View {\n        ${s.view}(${args.join(', ')})\n    }\n}`,
        notes: [...notes, `Image helper: Image(${s.image}: .${camel(icon.name)}). Pass label: nil for decorative icons.`],
      };
    }

    case 'flutter': {
      const f = FLUTTER[set.id];
      if (!f) {
        return {
          language: 'dart',
          install: 'flutter pub add flutter_svg',
          code: `import 'package:flutter_svg/flutter_svg.dart';\n\nSvgPicture.asset(\n  'assets/icons/${icon.name}.svg',\n  width: ${options.size ?? 24},\n  height: ${options.size ?? 24},\n)`,
          notes: [`Upstream source: ${set.repoUrl || 'icon library'} (${set.license.title}).`],
        };
      }
      const rgb = color ? hexRgb(color) : undefined;
      if (color && !rgb) notes.push('Flutter needs a hex color to convert; the color was omitted.');
      const member = set.dart?.[icon.name] ?? camel(icon.name);
      const args = [
        `${f.cls}.${member}`,
        size !== undefined && `size: ${size}`,
        rgb && `color: Color(0xFF${rgb.map((c) => c.toString(16).padStart(2, '0')).join('').toUpperCase()})`,
        sw !== undefined && `strokeWidth: ${sw}`,
        `semanticLabel: ${dartString(options.label ?? humanLabel(icon.base))}`,
      ].filter(Boolean);
      return {
        language: 'dart',
        install: `# pubspec.yaml\ndependencies:\n  flawik_icons:\n    path: ./packages/flutter`,
        code:
          `import 'package:flutter/material.dart';\nimport 'package:flawik_icons/${f.library}.dart';\n\n` +
          `class Example extends StatelessWidget {\n  const Example({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return ${f.widget}(${args.join(', ')});\n  }\n}`,
        notes,
      };
    }

    case 'android': {
      const rgb = color ? hexRgb(color) : undefined;
      if (color && !rgb) notes.push('Compose needs a hex color to convert; the color was omitted.');
      if (sw !== undefined) notes.push(`Vector drawables keep the ${set.defaultStrokeWidth} stroke at runtime.`);
      const tintLine = set.multicolor
        ? 'tint = Color.Unspecified,'
        : rgb
          ? `tint = Color(0xFF${rgb.map((c) => c.toString(16).padStart(2, '0')).join('').toUpperCase()}),`
          : undefined;
      const label = options.label ?? humanLabel(icon.base);
      const lines = [
        `painter = painterResource(IconsR.drawable.${set.prefix}_${snake(icon.name)}),`,
        `contentDescription = ${kotlinString(label)},`,
        `modifier = Modifier.size(${options.size ?? 24}.dp),`,
        tintLine,
      ].filter(Boolean);
      return {
        language: 'kotlin',
        install: `// Drawable: res/drawable/${set.prefix}_${snake(icon.name)}.xml`,
        code:
          `import androidx.compose.foundation.layout.size\nimport androidx.compose.material3.Icon\nimport androidx.compose.runtime.Composable\nimport androidx.compose.ui.Modifier\nimport androidx.compose.ui.graphics.Color\nimport androidx.compose.ui.res.painterResource\nimport androidx.compose.ui.unit.dp\nimport com.flawik.icons.R as IconsR\n\n` +
          `@Composable\nfun Example() {\n    Icon(\n${lines.map((l) => `        ${l}`).join('\n')}\n    )\n}`,
        notes: [...notes, 'Pass contentDescription = null for decorative icons.'],
      };
    }

    case 'html-sprite': {
      const sprite = npmPath('svg', set, `sprite/${options.styleId || icon.style}.svg`);
      const px = options.size ?? 24;
      const styleAttr = color ? ` style="color: ${escapeAttr(color)}"` : '';
      const a11y = options.label ? ` role="img" aria-label="${escapeAttr(options.label)}"` : ' aria-hidden="true"';
      if (sw !== undefined) notes.push(`Sprites keep the ${set.defaultStrokeWidth} stroke.`);
      return {
        language: 'html',
        install: 'npm i @flawik/icons-svg',
        code: `<!-- Copy ${sprite} to /icons/${set.subpath ? `${set.subpath}-` : ''}${options.styleId || icon.style}.svg -->\n<svg width="${px}" height="${px}"${styleAttr}${a11y}>\n  <use href="/icons/${set.subpath ? `${set.subpath}-` : ''}${options.styleId || icon.style}.svg#${icon.base}" />\n</svg>`,
        notes,
      };
    }

    default:
      return {
        language: 'svg',
        install: '',
        code: svgMarkup(icon, set, options),
        notes,
      };
  }
}

export function buildMarkdownDoc(icon, set, options = {}, motion = null) {
  const react = buildSnippet(icon, set, 'react', options);
  const svg = svgMarkup(icon, set, options);
  const lines = [
    `# ${pascal(icon.name)}`,
    '',
    `- Set: ${set.label} (${set.license.title})`,
    `- Name: \`${icon.name}\``,
    `- Style: ${options.styleLabel || icon.style}`,
    `- Category: ${icon.category}`,
    `- Size: ${options.size ?? 24}px`,
  ];
  if (options.stroked) lines.push(`- Stroke width: ${options.strokeWidth ?? set.defaultStrokeWidth}`);
  if (motion) lines.push(`- Animation: ${motion.label} (${motion.trigger}, Web Animations API)`);
  if (icon.aliases?.length) lines.push(`- Aliases: ${icon.aliases.map((a) => `\`${a}\``).join(', ')}`);
  lines.push(
    '',
    '## React',
    '',
    '```tsx',
    react.code,
    '```',
    '',
    '## SVG',
    '',
    '```svg',
    svg,
    '```',
    '',
    '## Attribution',
    '',
    'Full credits and open-source licenses are listed at `/attributions`.'
  );
  return lines.join('\n');
}

export function downloadSvgFile(filename, content) {
  const blob = new Blob([content], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename.endsWith('.svg') ? filename : `${filename}.svg`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
