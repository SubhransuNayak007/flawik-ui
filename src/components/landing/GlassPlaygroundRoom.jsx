import React, { Component, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import { GlassDateReelDemo } from '../liquid-glass/demos/GlassDateReelDemo';
import { GlassActionButtonDemo } from '../liquid-glass/demos/GlassActionButtonDemo';
import { GlassTabsDemo } from '../liquid-glass/demos/GlassTabsDemo';
import { GlassCardDemo } from '../liquid-glass/demos/GlassCardDemo';
import { RangeSlider } from '../liquid-glass/controls/RangeSlider';
import { Switch } from '../liquid-glass/controls/Switch';
import { GlassSlideToConfirm } from '../liquid-glass/glass-slide-to-confirm';
import { prefetchComponentsWorkspace } from '../icons/iconCache';

const GLASS_QUICK_LINKS = [
  { label: 'Button', slug: 'glass-button' },
  { label: 'Button Group', slug: 'glass-button-group' },
  { label: 'Tab Bar', slug: 'glass-tab-bar' },
  { label: 'Accordion Tiles', slug: 'glass-accordion-tiles' },
  { label: 'Search', slug: 'glass-search' },
  { label: 'Select', slug: 'glass-select' },
  { label: 'Popover', slug: 'glass-popover' },
  { label: 'Dialog', slug: 'glass-dialog' },
  { label: 'Menu', slug: 'glass-menu' },
  { label: 'Carousel', slug: 'glass-carousel' },
  { label: 'Mirror Slide', slug: 'glass-slide-to-confirm-mirror' },
  { label: 'Surface Provider', slug: 'glass-surface-provider' },
];

class TileErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <p className="flw-pg-fallback">
          Interactive preview unavailable in this browser.{' '}
          <Link to={this.props.to || '/components'} className="underline">
            Open component
          </Link>
        </p>
      );
    }
    return this.props.children;
  }
}

function Tile({ title, caption, to, className = '', bleed = false, children }) {
  return (
    <article className={`flw-pg-tile ${className}`}>
      <div className={`flw-pg-stage ${bleed ? 'flw-pg-stage--bleed' : ''}`}>
        <TileErrorBoundary to={to}>{children}</TileErrorBoundary>
      </div>
      <Link
        to={to}
        onPointerEnter={prefetchComponentsWorkspace}
        className="flw-pg-meta"
      >
        <span className="flw-pg-meta-copy">
          <span className="flw-pg-meta-title">{title}</span>
          <span className="flw-pg-meta-cap">{caption}</span>
        </span>
        <span className="flw-pg-meta-arrow" aria-hidden="true">
          <ArrowUpRight size={15} />
        </span>
      </Link>
    </article>
  );
}

function GlassControlsStack() {
  const [brightness, setBrightness] = useState(58);
  const [notify, setNotify] = useState(true);
  return (
    <div className="flw-pg-controls">
      <RangeSlider
        label="Brightness"
        value={brightness}
        onChange={setBrightness}
        startIcon="moon"
        endIcon="sun"
      />
      <div className="flw-pg-controls-row">
        <Switch
          label="Notifications"
          description="Live banners"
          checked={notify}
          onChange={setNotify}
        />
      </div>
      <div className="flw-pg-controls-slide">
        <GlassSlideToConfirm
          size="md"
          pendingLabel="Sending"
          successLabel="Sent"
          resetAfter={2400}
          onConfirm={() => new Promise((r) => setTimeout(r, 900))}
        >
          Slide to send
        </GlassSlideToConfirm>
      </div>
    </div>
  );
}

export default function GlassPlaygroundRoom() {
  return (
    <>
      <div className="flw-pg-bento">
        <Tile
          title="Glass Date Reel"
          caption="Flick or click the cylindrical drum wheels, or jump with tinted glass presets."
          to="/components/glass-date-reel"
          className="flw-pg-tile--reel"
        >
          <GlassDateReelDemo />
        </Tile>

        <div className="flw-pg-stack">
          <Tile
            title="Glass Action Button"
            caption="Gooey droplet merge with wave reveal on completion."
            to="/components/glass-action-button"
            className="flw-pg-tile--compact"
          >
            <GlassActionButtonDemo />
          </Tile>

          <Tile
            title="Glass Tabs & Counter"
            caption="Travelling magnifying lens driving a drum-rolled counter."
            to="/components/glass-tabs"
            className="flw-pg-tile--compact"
          >
            <GlassTabsDemo />
          </Tile>
        </div>

        <Tile
          title="Liquid Glass Card"
          caption="Live cards bending moving colour pills through WebGL2 optics."
          to="/components/liquid-glass-card"
          bleed
          className="flw-pg-tile--wide"
        >
          <GlassCardDemo />
        </Tile>

        <Tile
          title="Controls & Slide"
          caption="Canvas-backed slider, swelling switch, and spring slide-to-confirm."
          to="/components/glass-slider"
          className="flw-pg-tile--controls"
        >
          <GlassControlsStack />
        </Tile>
      </div>

      <ul aria-label="More Liquid Glass components" className="flw-pg-index">
        {GLASS_QUICK_LINKS.map((item) => (
          <li key={item.slug}>
            <Link
              to={`/components/${item.slug}`}
              onPointerEnter={prefetchComponentsWorkspace}
              className="flw-pg-index-link"
            >
              {item.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            to="/components/glass-button"
            onPointerEnter={prefetchComponentsWorkspace}
            className="flw-pg-index-link flw-pg-index-link--all"
          >
            <span>All 59 glass elements</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </li>
      </ul>
    </>
  );
}
