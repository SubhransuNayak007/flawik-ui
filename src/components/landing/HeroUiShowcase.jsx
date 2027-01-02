import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import DitherToggle from '../ui/DitherToggle';
import SegmentedControl from '../ui/SegmentedControl';
import RollingCounter from '../ui/RollingCounter';
import BorderBeamButton from '../ui/BorderBeamButton';
import ShimmerButton from '../ui/ShimmerButton';
import GlassStatus from '../ui/GlassStatus';
import { COMPONENT_COUNT, ICON_COUNT } from '../../lib/catalogStats';
import { prefetchComponentsWorkspace, prefetchIconsWorkspace } from '../icons/iconCache';
import { warmThemeTurn } from '../../lib/liquidThemeTurn';

const HTML_COUNT = 3144;
const TOTAL_ELEMENTS = COMPONENT_COUNT + HTML_COUNT;

const MODE_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'react', label: 'React' },
  { id: 'css', label: 'CSS' },
  { id: 'icons', label: 'Icons' },
];

const MODE_COUNTS = {
  all: { value: TOTAL_ELEMENTS, caption: 'UI elements' },
  react: { value: COMPONENT_COUNT, caption: 'React animated' },
  css: { value: HTML_COUNT, caption: 'Pure HTML & CSS' },
  icons: { value: ICON_COUNT, caption: 'Open-source icons' },
};

const STATUS_CYCLE = ['shipped', 'completed', 'review', 'progress', 'draft'];

/**
 * Live interactive UI elements stage inside the hero section.
 * Every control is an actual Flawik library component wired to real state:
 *  - DitherToggle controls the landing page's real dark/light theme.
 *  - SegmentedControl drives RollingCounter with real catalog totals.
 *  - GlassStatus cycles through live SVG morphing expressions on click.
 *  - BorderBeamButton & ShimmerButton offer tactile click/route actions.
 */
export default function HeroUiShowcase({ isLight, onToggleTheme }) {
  const [mode, setMode] = useState('all');
  const [statusIdx, setStatusIdx] = useState(0);
  const [copiedCmd, setCopiedCmd] = useState(false);
  const copyTimerRef = useRef(0);

  useEffect(() => () => {
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
  }, []);

  const metric = MODE_COUNTS[mode] || MODE_COUNTS.all;
  const activeStatus = STATUS_CYCLE[statusIdx];

  const handleCopyCli = () => {
    navigator.clipboard?.writeText('npx flawik add segmented-control').then(() => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      setCopiedCmd(true);
      copyTimerRef.current = window.setTimeout(() => setCopiedCmd(false), 1400);
    }).catch(() => {});
  };

  return (
    <section aria-label="Live interactive UI elements" className="flw-hero-showcase">
      <div className="flw-hero-bento">
        {/* 1. Theme-synced canvas toggle */}
        <div
          className="flw-hero-tile flw-hero-tile--toggle"
          onPointerEnter={warmThemeTurn}
          onFocus={warmThemeTurn}
        >
          <div className="flw-hero-tile-stage">
            <DitherToggle
              checked={isLight}
              onCheckedChange={(day) => {
                if (day !== isLight) {
                  const target = document.querySelector('.flw-hero-tile--toggle button, .flw-hero-tile--toggle [role="switch"]') || document.querySelector('.flw-hero-tile--toggle');
                  onToggleTheme?.(target);
                }
              }}
              width={106}
              label="Toggle light mode"
            />
          </div>
          <Link to="/components/dither-toggle" className="flw-hero-tile-meta">
            <span>Dither toggle</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>

        {/* 2. Spring segmented control + rolling odometer */}
        <div className="flw-hero-tile flw-hero-tile--segment">
          <div className="flw-hero-tile-stage flw-hero-tile-stage--stack">
            <div className="flw-hero-counter-row">
              <RollingCounter value={metric.value} className="flw-hero-counter-num" />
              <span className="flw-hero-counter-cap">{metric.caption}</span>
            </div>
            <SegmentedControl
              options={MODE_OPTIONS}
              value={mode}
              onChange={setMode}
            />
          </div>
          <Link
            to="/components/segmented-control"
            onPointerEnter={prefetchComponentsWorkspace}
            className="flw-hero-tile-meta"
          >
            <span>Segmented control</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>

        {/* 3. Interactive glass status orb */}
        <div className="flw-hero-tile flw-hero-tile--status">
          <div className="flw-hero-tile-stage">
            <button
              type="button"
              className="flw-hero-bare-btn"
              onClick={() => setStatusIdx((i) => (i + 1) % STATUS_CYCLE.length)}
              aria-label={`Status ${activeStatus}. Click to cycle status`}
            >
              <GlassStatus status={activeStatus} size={36} />
            </button>
          </div>
          <Link to="/components/glass-status" className="flw-hero-tile-meta">
            <span>Glass status</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>

        {/* 4. Orbiting border beam & shimmer buttons */}
        <div className="flw-hero-tile flw-hero-tile--buttons">
          <div className="flw-hero-tile-stage flw-hero-tile-stage--btns">
            <BorderBeamButton onClick={handleCopyCli}>
              {copiedCmd ? 'Copied CLI' : 'Beam button'}
            </BorderBeamButton>
            <Link
              to="/icons"
              onPointerEnter={prefetchIconsWorkspace}
              className="flw-hero-shimmer-link"
              tabIndex={-1}
            >
              <ShimmerButton tone="blue">
                Icons
              </ShimmerButton>
            </Link>
          </div>
          <Link to="/components/border-beam-button" className="flw-hero-tile-meta">
            <span>Border beam</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
