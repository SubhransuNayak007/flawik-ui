import type { IconRecord, IconSetMeta } from './types.js';

export const PLATFORMS = [
  'svg',
  'react',
  'react-native',
  'vue',
  'svelte',
  'angular',
  'astro',
  'swift',
  'flutter',
  'android',
  'html-sprite',
] as const;

export type Platform = (typeof PLATFORMS)[number];

export interface RenderOptions {
  size?: number;
  color?: string;
  strokeWidth?: number;
  label?: string;
}

export interface SnippetOutput {
  language: string;
  install: string;
  code: string;
  notes: string[];
}

export const pascal = (name: string): string => {
  const id = name
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
  return /^[0-9]/.test(id) ? `Icon${id}` : id || 'Icon';
};

export const camel = (name: string): string => {
  const p = pascal(name);
  return p.charAt(0).toLowerCase() + p.slice(1);
};

export const snake = (name: string): string =>
  (/^[0-9]/.test(name) ? `icon_${name}` : name).replace(/[^a-zA-Z0-9]+/g, '_');

const SWIFT: Record<string, { module: string; view: string; image: string }> = {
  solar: { module: 'SolarIcons', view: 'SolarIconView', image: 'solar' },
  pixelarticons: { module: 'Pixelarticons', view: 'PixelarticonView', image: 'pixelarticon' },
  'withicons-sticker': { module: 'StickerIcons', view: 'StickerIconView', image: 'stickerIcon' },
  vadivam: { module: 'VadivamIcons', view: 'VadivamIconView', image: 'vadivam' },
};

const FLUTTER: Record<string, { library: string; cls: string; widget: string }> = {
  solar: { library: 'icons_d2', cls: 'SolarIcons', widget: 'SolarIcon' },
  pixelarticons: { library: 'pixelarticons', cls: 'Pixelarticons', widget: 'Pixelarticon' },
  'withicons-sticker': { library: 'sticker', cls: 'StickerIcons', widget: 'StickerIcon' },
  vadivam: { library: 'vadivam', cls: 'VadivamIcons', widget: 'VadivamIcon' },
};

const npmPath = (pkg: string, set: IconSetMeta, rest = '') =>
  [`@icons-d2/${pkg}`, set.subpath, rest].filter(Boolean).join('/');

const round3 = (n: number) => Math.round(n * 1000) / 1000;
const humanLabel = (base: string) => base.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

function hexRgb(color: string): [number, number, number] | undefined {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color.trim());
  if (!m) return undefined;
  const hex = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  return [
    parseInt(hex.slice(0, 2), 16),
    parseInt(hex.slice(2, 4), 16),
    parseInt(hex.slice(4, 6), 16),
  ];
}

const escapeAttr = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const jsxValue = (s: string) => (/["\\&{}\r\n]/.test(s) ? `{${JSON.stringify(s)}}` : `"${s}"`);
const angularValue = (s: string) =>
  escapeAttr(s).replace(/\\/g, '&#92;').replace(/`/g, '&#96;').replace(/\$/g, '&#36;');
const quoted = (s: string) => `'${s.replace(/[\\']/g, '\\$&').replace(/\n/g, '\\n').replace(/\r/g, '\\r')}'`;
const angularAttr = (name: string, s: string) =>
  s.includes('{{')
    ? `[${name}]="${angularValue(quoted(s).replace(/\{/g, '\\u007b'))}"`
    : `${name}="${angularValue(s)}"`;
const kotlinString = (s: string) => JSON.stringify(s).replace(/\$/g, '\\$');
const dartString = (s: string) => quoted(s).replace(/\$/g, '\\$');

export function creditLine(set: IconSetMeta): string {
  const title = set.license.title || set.license.name || set.license.spdx || 'Open Source';
  if (set.license.attributionRequired && set.license.author) {
    const mod = set.modified ? ', modified by icons-d2' : '';
    return `Icons by ${set.license.author}${mod} (${title}${set.license.url ? ` — ${set.license.url}` : ''}).`;
  }
  if (set.license.author) {
    return `${set.label} by ${set.license.author} (${title}${set.license.url ? ` — ${set.license.url}` : ''}).`;
  }
  return `${set.label} (${title}${set.license.url ? ` — ${set.license.url}` : ''}).`;
}

function scaleSvgBody(
  body: string,
  defaultStrokeWidth: number,
  strokeWidth: number | undefined,
  stroked: boolean,
): string {
  if (!stroked || strokeWidth === undefined || strokeWidth === defaultStrokeWidth) return body;
  const ratio = strokeWidth / defaultStrokeWidth;
  return body.replace(
    /stroke-width="([\d.]+)"/g,
    (_, w: string) => `stroke-width="${round3(Number(w) * ratio)}"`,
  );
}

export function svgMarkup(icon: IconRecord, options: RenderOptions = {}): string {
  const size = options.size ?? 24;
  const body = scaleSvgBody(
    icon.body,
    icon.set.defaultStrokeWidth,
    options.strokeWidth,
    icon.style.stroked,
  );
  const color = icon.set.multicolor ? undefined : options.color;
  const a11y = options.label
    ? ` role="img" aria-label="${escapeAttr(options.label)}"`
    : ' aria-hidden="true"';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${icon.viewBox}"${color && color !== 'currentColor' ? ` color="${escapeAttr(color)}"` : ''}${a11y}>${body}</svg>`;
}

export function buildIconSnippet(
  icon: IconRecord,
  platform: Platform,
  options: RenderOptions = {},
): SnippetOutput {
  const { set, style } = icon;
  const Name = pascal(icon.name);
  const size = options.size && options.size !== 24 ? options.size : undefined;
  const color = set.multicolor || options.color === 'currentColor' ? undefined : options.color;
  const sw =
    options.strokeWidth !== undefined &&
    style.stroked &&
    options.strokeWidth !== set.defaultStrokeWidth
      ? options.strokeWidth
      : undefined;
  const notes: string[] = [];

  if (set.multicolor && options.color && options.color !== 'currentColor') {
    notes.push(`${set.label} icons keep their native colors, so color tinting is omitted.`);
  }
  if (!style.stroked && options.strokeWidth !== undefined && options.strokeWidth !== set.defaultStrokeWidth) {
    notes.push(`The ${style.label} style is filled, so strokeWidth does not apply.`);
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
        install: set.npmPackage ? `npm i ${set.npmPackage}` : 'npm i @icons-d2/svg',
        code: svgMarkup(icon, options),
        notes: [...notes, set.repoUrl ? `Upstream: ${set.repoUrl}` : `File: ${npmPath('svg', set, `svg/${icon.name}.svg`)}`],
      };

    case 'react':
      if (set.npmPackage) {
        const importName =
          set.id === 'tabler'
            ? `Icon${pascal(icon.base)}${style.id === 'filled' ? 'Filled' : ''}`
            : pascal(icon.base);
        const code =
          set.id === 'svgl' || set.id === 'simple-icons' || set.id === 'flag-icons'
            ? `export function ${Name}Icon() {\n  return (\n    ${svgMarkup(icon, options)}\n  )\n}`
            : set.id === 'hugeicons'
              ? `import { HugeiconsIcon } from '@hugeicons/react'\nimport { ${importName}Icon } from '${set.npmPackage}'\n\nexport function Example() {\n  return <HugeiconsIcon icon={${importName}Icon} size={${size ?? 24}} strokeWidth={${sw ?? set.defaultStrokeWidth}} />\n}`
              : `import { ${importName} } from '${set.npmPackage}'\n\nexport function Example() {\n  return <${importName}${size !== undefined ? ` size={${size}}` : ''}${color ? ` color=${jsxValue(color)}` : ''} />\n}`;
        return {
          language: 'tsx',
          install: `npm i ${set.npmPackage}`,
          code,
          notes: [...notes, `Upstream source: ${set.repoUrl ?? set.npmPackage} (${set.license.title})`],
        };
      }
      return {
        language: 'tsx',
        install: 'npm i @icons-d2/react',
        code: `import { ${Name} } from '${npmPath('react', set)}'\n\nexport function Example() {\n  return ${jsxTag}\n}`,
        notes: [...notes, `Tree-shakeable import: import ${Name} from '${npmPath('react', set, `icons/${icon.name}`)}'`],
      };

    case 'react-native':
      if (set.npmPackage) {
        return {
          language: 'tsx',
          install: 'npm i react-native-svg',
          code: `// Inline SVG via react-native-svg SvgXml for ${set.label}\nimport { SvgXml } from 'react-native-svg'\n\nconst xml = ${JSON.stringify(svgMarkup(icon, options))}\nexport const ${Name}Icon = () => <SvgXml xml={xml} width={${options.size ?? 24}} height={${options.size ?? 24}} />`,
          notes,
        };
      }
      return {
        language: 'tsx',
        install: 'npm i @icons-d2/react-native react-native-svg',
        code: `import ${Name} from '${npmPath('react-native', set, `icons/${icon.name}`)}'\n\nexport function Example() {\n  return ${jsxTag}\n}`,
        notes: [...notes, "Import from /icons/<name>: Metro doesn't tree-shake the barrel."],
      };

    case 'vue': {
      if (set.npmPackage) {
        return {
          language: 'vue',
          install: `// Standalone SVG component for ${set.label}`,
          code: `<template>\n  ${svgMarkup(icon, options)}\n</template>`,
          notes,
        };
      }
      const attrs = [
        size !== undefined && `:size="${size}"`,
        color && `color="${escapeAttr(color)}"`,
        sw !== undefined && `:stroke-width="${sw}"`,
        options.label && `title="${escapeAttr(options.label)}"`,
      ].filter(Boolean);
      return {
        language: 'vue',
        install: 'npm i @icons-d2/vue',
        code: `<script setup lang="ts">\nimport { ${Name} } from '${npmPath('vue', set)}'\n</script>\n\n<template>\n  <${[Name, ...attrs].join(' ')} />\n</template>`,
        notes,
      };
    }

    case 'svelte':
      if (set.npmPackage) {
        return {
          language: 'svelte',
          install: `// Standalone SVG markup for ${set.label}`,
          code: svgMarkup(icon, options),
          notes,
        };
      }
      return {
        language: 'svelte',
        install: 'npm i @icons-d2/svelte',
        code: `<script lang="ts">\n  import { ${Name} } from '${npmPath('svelte', set)}'\n</script>\n\n${jsxTag}`,
        notes,
      };

    case 'angular': {
      if (set.npmPackage) {
        return {
          language: 'html',
          install: `// Standalone SVG markup for ${set.label}`,
          code: svgMarkup(icon, options),
          notes,
        };
      }
      const attrs = [
        `[icon]="${Name}"`,
        size !== undefined && `[size]="${size}"`,
        color && angularAttr('color', color),
        sw !== undefined && `[strokeWidth]="${sw}"`,
        options.label && angularAttr('title', options.label),
      ].filter(Boolean);
      return {
        language: 'ts',
        install: 'npm i @icons-d2/angular',
        code:
          `import { Component } from '@angular/core'\nimport { SolarIcon, ${Name} } from '${npmPath('angular', set)}'\n\n` +
          `@Component({\n  selector: 'app-example',\n  imports: [SolarIcon],\n  template: \`<solar-icon ${attrs.join(' ')} />\`,\n})\n` +
          `export class Example {\n  protected readonly ${Name} = ${Name}\n}`,
        notes: [...notes, 'Use the standalone icon component exported by the set.'],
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
        install: set.npmPackage ? `npm i ${set.npmPackage}` : 'npm i @icons-d2/svg',
        code: set.npmPackage
          ? svgMarkup(icon, options)
          : `---\nimport ${Name} from '${npmPath('svg', set, `svg/${icon.name}.svg`)}'\n---\n\n<${[Name, ...attrs].join(' ')} />`,
        notes: [...notes, 'Astro 5.7+ imports .svg files as components.'],
      };
    }

    case 'swift': {
      const s = SWIFT[set.id];
      if (!s) {
        return {
          language: 'swift',
          install: `// Add SVG asset for ${set.label} to Assets.xcassets`,
          code: `Image("${icon.name}")\n    .resizable()\n    .frame(width: ${options.size ?? 24}, height: ${options.size ?? 24})`,
          notes: [`Upstream source: ${set.repoUrl ?? set.label} (${set.license.title}).`],
        };
      }
      const rgb = color ? hexRgb(color) : undefined;
      if (color && !rgb) notes.push('Swift needs a hex color (#rrggbb) to convert; color was omitted.');
      const args = [
        `.${camel(icon.name)}`,
        size !== undefined && `size: ${size}`,
        rgb && `color: Color(red: ${round3(rgb[0] / 255)}, green: ${round3(rgb[1] / 255)}, blue: ${round3(rgb[2] / 255)})`,
        sw !== undefined && `strokeWidth: ${sw}`,
        `label: ${JSON.stringify(options.label ?? humanLabel(icon.base))}`,
      ].filter(Boolean);
      return {
        language: 'swift',
        install: `// Package.swift\n.product(name: "${s.module}", package: "icons-d2")`,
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
          notes: [`Upstream source: ${set.repoUrl ?? set.label} (${set.license.title}).`],
        };
      }
      const rgb = color ? hexRgb(color) : undefined;
      if (color && !rgb) notes.push('Flutter needs a hex color (#rrggbb) to convert; color was omitted.');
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
        install: 'flutter pub add icons_d2',
        code:
          `import 'package:flutter/material.dart';\nimport 'package:icons_d2/${f.library}.dart';\n\n` +
          `class Example extends StatelessWidget {\n  const Example({super.key});\n\n  @override\n  Widget build(BuildContext context) {\n    return ${f.widget}(${args.join(', ')});\n  }\n}`,
        notes,
      };
    }

    case 'android': {
      const rgb = color ? hexRgb(color) : undefined;
      if (color && !rgb) notes.push('Compose needs a hex color (#rrggbb) to convert; color was omitted.');
      if (sw !== undefined) notes.push(`Vector drawables keep the ${set.defaultStrokeWidth} stroke at runtime.`);
      const tintLine = set.multicolor
        ? 'tint = Color.Unspecified,'
        : rgb
          ? `tint = Color(0xFF${rgb.map((c) => c.toString(16).padStart(2, '0')).join('').toUpperCase()}),`
          : undefined;
      const lines = [
        `painter = painterResource(IconsR.drawable.${set.prefix}_${snake(icon.name)}),`,
        `contentDescription = ${kotlinString(options.label ?? humanLabel(icon.base))},`,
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
      const px = options.size ?? 24;
      const styleAttr = color ? ` style="color: ${escapeAttr(color)}"` : '';
      const a11y = options.label
        ? ` role="img" aria-label="${escapeAttr(options.label)}"`
        : ' aria-hidden="true"';
      if (sw !== undefined) notes.push(`Sprites keep the ${set.defaultStrokeWidth} stroke.`);
      const spriteName = `${set.subpath ? `${set.subpath}-` : ''}${style.id}.svg`;
      return {
        language: 'html',
        install: set.npmPackage ? `npm i ${set.npmPackage}` : 'npm i @icons-d2/svg',
        code: `<!-- Copy ${npmPath('svg', set, `sprite/${style.id}.svg`)} to /icons/${spriteName} -->\n<svg width="${px}" height="${px}"${styleAttr}${a11y}>\n  <use href="/icons/${spriteName}#${icon.base}" />\n</svg>`,
        notes,
      };
    }
  }
}
