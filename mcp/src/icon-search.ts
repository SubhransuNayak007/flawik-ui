import { getIconMeta, getIconsForShard, getIconsManifest, resolveIconSet, resolveIconStyle } from './data.js';
import type { IconConcept, IconRecord, IconSetMeta } from './types.js';

const EXACT = 100;
const LEADING = 80;
const WHOLE_WORDS = 60;
const WORD_STARTS = 45;
const RELATED = 34;
const SHORT_START = 20;
const CONTAINS = 18;
const PARTIAL = 15;

const MIN_START = 4;
const START_PENALTY = 5;
const MAX_RELATED_RANK = 13;

const FILLER = new Set(['icon', 'icons', 'symbol', 'symbols', 'logo', 'logos', 'svg', 'svgs']);

const words = (text: string): string[] =>
  text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

function singular(word: string): string {
  if (word.length > 4 && word.endsWith('ies')) return `${word.slice(0, -3)}y`;
  if (word.length > 4 && /(x|ch|sh|ss)es$/.test(word)) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

const sameWord = (a: string, b: string) => a === b || singular(a) === singular(b);

interface ParsedTerm {
  word: string;
  related: Array<{ term: string; set?: string }>;
}

interface ParsedQuery {
  text: string;
  terms: ParsedTerm[];
}

let compiledConcepts: Array<{ words: string[]; terms: Array<{ term: string; set?: string }> }> | null =
  null;

function getCompiledConcepts() {
  if (!compiledConcepts) {
    const { concepts } = getIconMeta();
    compiledConcepts = concepts.map((c: IconConcept) => ({
      words: c.words,
      terms: c.terms.map((raw) => {
        const [term, set] = raw.split('@') as [string, string?];
        return { term, set };
      }),
    }));
  }
  return compiledConcepts;
}

function relatedTo(word: string): Array<{ term: string; set?: string }> {
  const concepts = getCompiledConcepts();
  const byWord = concepts.filter((c) => c.words.some((w) => sameWord(w, word)));
  const matches = byWord.length
    ? byWord
    : concepts.filter((c) => c.terms.some((t) => sameWord(t.term, word)));
  return matches.flatMap((c) => c.terms);
}

function parseText(text: string): ParsedQuery {
  return { text, terms: words(text).map((word) => ({ word, related: relatedTo(word) })) };
}

function parseQuery(query: string): { typed: ParsedQuery; plain: ParsedQuery } {
  const typed = parseText(query.trim().toLowerCase().replace(/\s+/g, '-'));
  const kept = typed.terms.map((t) => t.word).filter((w) => !FILLER.has(w));
  return {
    typed,
    plain: kept.length && kept.length < typed.terms.length ? parseText(kept.join('-')) : typed,
  };
}

function scoreText(text: string, { text: query, terms }: ParsedQuery): number {
  const lower = text.toLowerCase();
  if (lower === query) return EXACT;
  if (lower.startsWith(`${query}-`)) return LEADING - Math.min(lower.length - query.length, 20);
  const parts = words(lower);
  const extra = Math.min(Math.max(parts.length - terms.length, 0), 10);
  if (terms.every((t) => parts.some((p) => sameWord(p, t.word)))) return WHOLE_WORDS - extra;
  if (terms.every((t) => parts.some((p) => p.startsWith(t.word)))) {
    return terms.every((t) => t.word.length >= MIN_START || parts.includes(t.word))
      ? WORD_STARTS - extra
      : SHORT_START;
  }
  return terms.every((t) => lower.includes(t.word)) ? CONTAINS : 0;
}

const isSegment = (base: string, term: string) => `-${base.toLowerCase()}-`.includes(`-${term}-`);

function scoreRelated(icon: IconRecord, { terms }: ParsedQuery): number {
  const nameParts = words(icon.name);
  const baseParts = words(icon.base);
  let found = 0;
  let penalty = 0;
  for (const t of terms) {
    const literal = nameParts.some(
      (p) => sameWord(p, t.word) || (t.word.length >= MIN_START && p.startsWith(t.word)),
    );
    if (literal) {
      found++;
      continue;
    }
    let best = -1;
    let idx = 0;
    for (const { term, set } of t.related) {
      if (set && set !== icon.set.id) continue;
      const whole = isSegment(icon.base, term);
      if (whole || (term.length >= MIN_START && baseParts.some((p) => p.startsWith(term)))) {
        const rank = whole ? idx : idx + START_PENALTY;
        if (best < 0 || rank < best) best = rank;
      }
      idx++;
    }
    if (best >= 0) {
      found++;
      penalty += best;
    }
  }
  if (!found) return 0;
  return found === terms.length
    ? RELATED - Math.min(penalty, MAX_RELATED_RANK)
    : Math.round((PARTIAL * found) / terms.length);
}

function scoreIcon(icon: IconRecord, parsed: ReturnType<typeof parseQuery>): number {
  const { typed, plain } = parsed;
  if (!typed.text) return 1;
  if (!typed.terms.length) return 0;

  let aliasBest = 0;
  for (const alias of icon.aliases) {
    if (alias.startsWith('$')) continue;
    const s = scoreText(alias, plain) - 10;
    if (s > aliasBest) aliasBest = s;
  }

  const literal = Math.max(
    scoreText(icon.base, plain),
    scoreText(icon.name, plain),
    plain === typed ? 0 : Math.max(scoreText(icon.base, typed), scoreText(icon.name, typed)),
    aliasBest,
  );
  if (literal >= RELATED) return literal;

  const cleanCat = icon.category.replace(/^\$Extends:/i, '').toLowerCase();
  const categoryScore = plain.terms.every((t) => cleanCat.includes(t.word)) ? PARTIAL : 0;
  return Math.max(literal, categoryScore, scoreRelated(icon, plain));
}

export interface IconShapeResult {
  set: string;
  setLabel: string;
  shape: string;
  category: string;
  icons: string[];
  animated: boolean;
  score: number;
}

export interface IconSearchOptions {
  set?: string;
  style?: string;
  category?: string;
  animatedOnly?: boolean;
}

function isAnimatedIcon(icon: IconRecord, solarMotionNames: Set<string>): boolean {
  if (icon.set.id === 'solar') {
    return icon.style.id === 'linear' && solarMotionNames.has(icon.name);
  }
  return icon.style.id === 'animated';
}

export function searchIconShapes(
  query: string,
  options: IconSearchOptions = {},
): { results: IconShapeResult[]; error?: string } {
  const manifest = getIconsManifest();
  const solarMotionNames = new Set(getIconMeta().motions.map((m) => m.name));

  let targetSets: IconSetMeta[] = manifest.sets;
  if (options.set) {
    const resolved = resolveIconSet(options.set);
    if (!resolved) {
      return {
        results: [],
        error: `Unknown icon set "${options.set}". Known sets: ${manifest.sets.map((s) => s.id).join(', ')}.`,
      };
    }
    targetSets = [resolved];
  }

  let resolvedStyle: string | undefined;
  if (options.style) {
    resolvedStyle = resolveIconStyle(targetSets, options.style);
    if (!resolvedStyle) {
      const known = [...new Set(targetSets.flatMap((s) => s.styles.map((st) => st.id)))].join(', ');
      return {
        results: [],
        error: `Unknown style "${options.style}"${options.set ? ` in ${options.set}` : ''}. Known styles: ${known}.`,
      };
    }
  }

  const parsed = parseQuery(query);
  const catFilter = options.category?.trim().toLowerCase();
  const order = new Map(manifest.sets.map((s, i) => [s.id, i]));
  const shapes = new Map<string, IconShapeResult & { styleOrder: Map<string, number> }>();

  for (const set of targetSets) {
    if (options.animatedOnly && set.animatedCount === 0) continue;
    for (const style of set.styles) {
      if (resolvedStyle && style.id !== resolvedStyle) continue;
      if (options.animatedOnly) {
        const hasAnim = (set.id === 'solar' && style.id === 'linear') || style.id === 'animated';
        if (!hasAnim) continue;
      }
      const icons = getIconsForShard(set, style);
      for (const icon of icons) {
        const anim = isAnimatedIcon(icon, solarMotionNames);
        if (options.animatedOnly && !anim) continue;
        if (catFilter) {
          const normCat = icon.category.replace(/^\$Extends:/i, '').toLowerCase();
          if (normCat !== catFilter && icon.category.toLowerCase() !== catFilter) continue;
        }
        const score = scoreIcon(icon, parsed);
        if (score <= 0) continue;
        const key = `${set.id}:${icon.base}`;
        const existing = shapes.get(key);
        if (!existing) {
          const styleOrder = new Map(set.styles.map((st, idx) => [st.id, idx]));
          shapes.set(key, {
            set: set.id,
            setLabel: set.label,
            shape: icon.base,
            category: icon.category.replace(/^\$Extends:/i, ''),
            icons: [icon.name],
            animated: anim,
            score,
            styleOrder,
          });
        } else {
          if (!existing.icons.includes(icon.name)) existing.icons.push(icon.name);
          if (score > existing.score) existing.score = score;
          if (anim) existing.animated = true;
        }
      }
    }
  }

  const results = [...shapes.values()]
    .sort(
      (a, b) =>
        b.score - a.score ||
        (order.get(a.set) ?? 99) - (order.get(b.set) ?? 99) ||
        a.shape.length - b.shape.length ||
        a.shape.localeCompare(b.shape),
    )
    .map(({ styleOrder: _unused, ...rest }) => rest);

  return { results };
}

export function findIconRecord(
  name: string,
  setQuery?: string,
  styleQuery?: string,
): { icon?: IconRecord; otherStyles: string[]; error?: string } {
  const manifest = getIconsManifest();
  const normalized = name.trim().toLowerCase().replace(/\.svg$/, '');

  let targetSets: IconSetMeta[] = manifest.sets;
  if (setQuery) {
    const resolved = resolveIconSet(setQuery);
    if (!resolved) {
      return {
        otherStyles: [],
        error: `Unknown icon set "${setQuery}". Known sets: ${manifest.sets.map((s) => s.id).join(', ')}.`,
      };
    }
    targetSets = [resolved];
  }

  let resolvedStyle: string | undefined;
  if (styleQuery) {
    resolvedStyle = resolveIconStyle(targetSets, styleQuery);
    if (!resolvedStyle) {
      const known = [...new Set(targetSets.flatMap((s) => s.styles.map((st) => st.id)))].join(', ');
      return {
        otherStyles: [],
        error: `Unknown style "${styleQuery}". Known styles: ${known}.`,
      };
    }
  }

  for (const set of targetSets) {
    for (const style of set.styles) {
      if (resolvedStyle && style.id !== resolvedStyle) continue;
      const icons = getIconsForShard(set, style);
      const exact = icons.find((i) => i.name.toLowerCase() === normalized);
      if (exact) {
        const otherStyles = collectOtherStyles(exact);
        return { icon: exact, otherStyles };
      }
    }
    for (const style of set.styles) {
      if (resolvedStyle && style.id !== resolvedStyle) continue;
      const icons = getIconsForShard(set, style);
      const byBaseOrAlias = icons.find(
        (i) =>
          i.base.toLowerCase() === normalized ||
          i.aliases.some((a) => !a.startsWith('$') && a.toLowerCase() === normalized),
      );
      if (byBaseOrAlias) {
        const otherStyles = collectOtherStyles(byBaseOrAlias);
        return { icon: byBaseOrAlias, otherStyles };
      }
    }
  }

  return { otherStyles: [] };
}

function collectOtherStyles(icon: IconRecord): string[] {
  const others: string[] = [];
  for (const style of icon.set.styles) {
    const icons = getIconsForShard(icon.set, style);
    for (const item of icons) {
      if (item.base === icon.base && item.name !== icon.name && !others.includes(item.name)) {
        others.push(item.name);
      }
    }
  }
  return others;
}
