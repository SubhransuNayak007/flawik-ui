import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';

import { loadManifest, loadShard, prefetchIconsWorkspace } from '../icons/iconCache';
import { MOTION_MAP, MOTION_NAMES, playMotion } from '../icons/iconMotion';
import { sanitizeSvg } from '../icons/sanitizeSvg';
import { buildSnippet } from '../icons/iconSnippets';
import {
  ICON_ANIMATED_COUNT,
  ICON_COUNT,
  ICON_SET_COUNT,
  ICON_STYLE_COUNT,
} from './galleryData';
import { Reveal } from './galleryBits';

const SET_TABS = [
  { id: 'solar', label: 'Solar' },
  { id: 'lucide', label: 'Lucide' },
  { id: 'pixelarticons', label: 'Pixelart' },
  { id: 'withicons-sticker', label: 'Sticker' },
];

const PREVIEW_PLATFORMS = [
  { id: 'svg', label: 'SVG' },
  { id: 'react', label: 'React' },
  { id: 'vue', label: 'Vue' },
  { id: 'svelte', label: 'Svelte' },
  { id: 'swift', label: 'SwiftUI' },
  { id: 'flutter', label: 'Flutter' },
  { id: 'android', label: 'Android' },
];

const SAMPLE_LIMIT = 24;

function pickSampleIcons(setId, list) {
  if (!list?.length) return [];
  if (setId === 'solar') {
    const byName = new Map(list.map((i) => [i.name, i]));
    const animated = MOTION_NAMES.map((n) => byName.get(n)).filter(Boolean);
    const seen = new Set(animated.map((i) => i.name));
    const extras = [];
    for (let idx = 0; idx < list.length && extras.length < SAMPLE_LIMIT - animated.length; idx += 23) {
      const candidate = list[idx];
      if (candidate && !seen.has(candidate.name)) {
        seen.add(candidate.name);
        extras.push(candidate);
      }
    }
    return [...animated, ...extras];
  }
  const step = Math.max(1, Math.floor(list.length / SAMPLE_LIMIT));
  const out = [];
  for (let idx = 0; idx < list.length && out.length < SAMPLE_LIMIT; idx += step) {
    out.push(list[idx]);
  }
  return out;
}

/**
 * Light-paper Icons preview stage matching the Rewamp-UI/Flawik gallery
 * surface (.g-icon-stage) so the page flows smoothly into DitherFooter.
 */
export function IconsPreview() {
  const [manifest, setManifest] = useState(null);
  const [activeSetId, setActiveSetId] = useState('solar');
  const [icons, setIcons] = useState([]);
  const [selectedName, setSelectedName] = useState(MOTION_NAMES[0]);
  const [platform, setPlatform] = useState('react');
  const [previewSize, setPreviewSize] = useState(28);
  const [previewStroke, setPreviewStroke] = useState(1.5);
  const [copied, setCopied] = useState(false);
  const [toggleState, setToggleState] = useState(false);
  const previewSvgRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => () => {
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
  }, []);

  useEffect(() => {
    let active = true;
    loadManifest()
      .then((data) => {
        if (active) setManifest(data);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const activeSet = useMemo(
    () => manifest?.sets?.find((s) => s.id === activeSetId) || null,
    [manifest, activeSetId]
  );
  const activeStyle = activeSet?.styles?.[0] || null;

  useEffect(() => {
    if (!activeStyle?.file) return undefined;
    let active = true;
    loadShard(activeStyle.file)
      .then((list) => {
        if (!active) return;
        const sample = pickSampleIcons(activeSetId, list);
        setIcons(sample);
        if (sample.length && !sample.some((i) => i.name === selectedName)) {
          setSelectedName(sample[0].name);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [activeSetId, activeStyle?.file, selectedName]);

  const selectedIcon = useMemo(
    () => icons.find((i) => i.name === selectedName) || icons[0] || null,
    [icons, selectedName]
  );

  const selectedMotion =
    activeSetId === 'solar' && selectedIcon ? MOTION_MAP.get(selectedIcon.name) || null : null;

  const snippet = useMemo(() => {
    if (!selectedIcon || !activeSet) return null;
    return buildSnippet(selectedIcon, activeSet, platform, {
      size: previewSize,
      strokeWidth: activeStyle?.stroked ? previewStroke : activeSet.defaultStrokeWidth,
      stroked: Boolean(activeStyle?.stroked),
      styleId: activeStyle?.id,
      styleLabel: activeStyle?.label,
    });
  }, [selectedIcon, activeSet, activeStyle, platform, previewSize, previewStroke]);

  const triggerPreviewMotion = () => {
    if (!selectedMotion || !previewSvgRef.current) return;
    const next = selectedMotion.trigger === 'toggle' ? !toggleState : false;
    if (selectedMotion.trigger === 'toggle') setToggleState(next);
    playMotion(previewSvgRef.current, selectedMotion.name, { on: next });
  };

  const onCopy = async () => {
    if (!snippet?.code) return;
    try {
      await navigator.clipboard.writeText(snippet.code);
      setCopied(true);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* Clipboard unavailable; code remains selectable. */
    }
  };

  return (
    <section
      id="icons-showcase"
      aria-labelledby="icons-title"
      className="g-band mx-auto w-full max-w-[1240px] px-4 sm:px-8"
    >
      <Reveal>
        <div className="g-bn-head">
          <h2 id="icons-title" className="g-bn-title">
            {ICON_COUNT.toLocaleString()} icons, every platform.
          </h2>
          <p className="g-bn-lede">
            {ICON_SET_COUNT} sets, {ICON_STYLE_COUNT} styles, and {ICON_ANIMATED_COUNT} animated motions. Export to web, SwiftUI, Flutter, or Android.
          </p>

          <div className="g-icon-rail mt-6" role="tablist" aria-label="Icon set">
            {SET_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeSetId === t.id}
                onClick={() => {
                  setActiveSetId(t.id);
                  setCopied(false);
                }}
                className={`g-icon-plat ${activeSetId === t.id ? 'is-active' : ''}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="g-icon-stage">
          <div className="g-icon-grid" role="list" aria-label="Sample icons">
            {icons.length > 0
              ? icons.map((icon) => {
                  const isSelected = selectedIcon?.name === icon.name;
                  const hasMotion = activeSetId === 'solar' && MOTION_MAP.has(icon.name);
                  return (
                    <button
                      key={icon.name}
                      type="button"
                      role="listitem"
                      aria-pressed={isSelected}
                      title={hasMotion ? `${icon.base} (hover to animate)` : icon.base}
                      onClick={() => {
                        setSelectedName(icon.name);
                        setCopied(false);
                      }}
                      onPointerEnter={(e) => {
                        if (!hasMotion) return;
                        const svg = e.currentTarget.querySelector('svg');
                        if (svg) playMotion(svg, icon.name);
                      }}
                      className={`g-icon-tile ${isSelected ? 'is-active' : ''}`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="22"
                        height="22"
                        fill={activeSet?.multicolor ? undefined : 'none'}
                        stroke={activeSet?.multicolor ? undefined : 'currentColor'}
                        strokeWidth={activeStyle?.stroked ? activeSet?.defaultStrokeWidth : undefined}
                        aria-hidden="true"
                        dangerouslySetInnerHTML={{ __html: sanitizeSvg(icon.body) }}
                      />
                    </button>
                  );
                })
              : Array.from({ length: SAMPLE_LIMIT }).map((_, idx) => (
                  <span key={idx} className="g-icon-tile g-icon-tile--skel" aria-hidden="true" />
                ))}
          </div>

          <div className="g-icon-inspect">
            <div className="g-icon-inspect-head">
              <div className="g-icon-big">
                {selectedIcon ? (
                  <svg
                    ref={previewSvgRef}
                    viewBox="0 0 24 24"
                    width={previewSize}
                    height={previewSize}
                    fill={activeSet?.multicolor ? undefined : 'none'}
                    stroke={activeSet?.multicolor ? undefined : 'currentColor'}
                    strokeWidth={activeStyle?.stroked ? previewStroke : undefined}
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: sanitizeSvg(selectedIcon.body) }}
                  />
                ) : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="g-icon-name">
                  {selectedIcon ? selectedIcon.base.replace(/-/g, ' ') : 'Loading icon'}
                </p>
                <p className="g-icon-sub">
                  {activeSet
                    ? [activeSet.label, activeStyle?.label].filter(Boolean).join(', ')
                    : 'Fetching shard'}
                </p>
              </div>
              {selectedMotion ? (
                <button type="button" onClick={triggerPreviewMotion} className="g-hstage-tap">
                  Replay
                </button>
              ) : null}
            </div>

            <div className="g-icon-plats" role="tablist" aria-label="Export platform">
              {PREVIEW_PLATFORMS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={platform === p.id}
                  onClick={() => {
                    setPlatform(p.id);
                    setCopied(false);
                  }}
                  className={`g-icon-plat ${platform === p.id ? 'is-active' : ''}`}
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 text-[12px] font-medium text-[var(--g-ink-2)] tabular-nums">
              <label className="flex min-w-[120px] flex-1 flex-col gap-1.5">
                <span>Size {previewSize}px</span>
                <input
                  type="range"
                  min={18}
                  max={36}
                  step={2}
                  value={previewSize}
                  onChange={(e) => {
                    setPreviewSize(Number(e.target.value));
                    setCopied(false);
                  }}
                  className="w-full accent-[var(--g-ac-500)]"
                />
              </label>
              {activeStyle?.stroked ? (
                <label className="flex min-w-[120px] flex-1 flex-col gap-1.5">
                  <span>Stroke {previewStroke.toFixed(1)}</span>
                  <input
                    type="range"
                    min={1}
                    max={2.5}
                    step={0.1}
                    value={previewStroke}
                    onChange={(e) => {
                      setPreviewStroke(Number(e.target.value));
                      setCopied(false);
                    }}
                    className="w-full accent-[var(--g-ac-500)]"
                  />
                </label>
              ) : null}
            </div>

            <div className="g-icon-codewrap">
              <pre className="g-icon-code">
                <code>{snippet?.code || '// Select an icon to inspect its snippet'}</code>
              </pre>
              <button type="button" onClick={onCopy} className="g-icon-copy" aria-label="Copy snippet">
                {copied ? <Check size={14} strokeWidth={2.2} /> : <Copy size={14} strokeWidth={2} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={140}>
        <div className="g-cb-act">
          <Link
            to="/icons"
            onPointerEnter={prefetchIconsWorkspace}
            onFocus={prefetchIconsWorkspace}
            className="g-btn-ghost g-spark g-spark--dark"
          >
            Open Icons workspace
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

export default IconsPreview;
