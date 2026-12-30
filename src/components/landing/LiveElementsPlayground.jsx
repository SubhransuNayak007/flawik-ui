import React, { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import { prefetchComponentsWorkspace } from '../icons/iconCache';

const GlassPlaygroundRoom = lazy(() => import('./GlassPlaygroundRoom'));
const CultFamilyButton = lazy(() => import('../ui/CultFamilyButton'));
const InteractiveChartStudio = lazy(() => import('../ui/InteractiveChartStudio'));
const AnimataGaugeChart = lazy(() => import('../ui/AnimataGaugeChart'));
const SmoothDetentPicker = lazy(() => import('../ui/SmoothDetentPicker'));
const KokonutAiVoice = lazy(() => import('../ui/KokonutAiVoice'));
const KokonutAiAgentLanes = lazy(() => import('../ui/KokonutAiAgentLanes'));
const AiStreamingChatLab = lazy(() => import('../ui/AiStreamingChatLab'));

const ROOMS = [
  { id: 'glass', label: 'Liquid Glass' },
  { id: 'motion', label: 'Motion & Charts' },
  { id: 'ai', label: 'UI for AI' },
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

function LoadingStage() {
  return <div className="flw-pg-loading" aria-hidden="true" />;
}

export default function LiveElementsPlayground() {
  const [room, setRoom] = useState('glass');
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');
  const sectionRef = useRef(null);

  useEffect(() => {
    if (visible) return undefined;
    const el = sectionRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '320px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);

  return (
    <section
      ref={sectionRef}
      aria-label="Live WebGL2 and reactive component playground"
      className="flw-pg-section"
    >
      <div className="flw-section-head">
        <h2 className="flw-h2">Play with real components</h2>
        <p className="flw-section-sub">
          WebGL2 optical refraction, cylindrical drum wheels, spring controls, and live AI UI. Everything below renders straight from the library.
        </p>
      </div>

      <div className="flw-pg-tabs-row">
        <div role="tablist" aria-label="Component playground category" className="flw-tab-well">
          {ROOMS.map((r) => (
            <button
              key={r.id}
              type="button"
              role="tab"
              aria-selected={room === r.id}
              onClick={() => setRoom(r.id)}
              className="flw-tab-btn"
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {!visible ? (
        <div className="flw-pg-placeholder" aria-hidden="true" />
      ) : room === 'glass' ? (
        <Suspense fallback={<div className="flw-pg-placeholder" aria-hidden="true" />}>
          <GlassPlaygroundRoom />
        </Suspense>
      ) : room === 'motion' ? (
        <div className="flw-pg-grid-2">
          <Tile
            title="Interactive Chart Studio"
            caption="Switch between line and bar modes with animated path morphing."
            to="/components/interactive-chart-studio"
          >
            <Suspense fallback={<LoadingStage />}>
              <div className="flw-pg-fit">
                <InteractiveChartStudio />
              </div>
            </Suspense>
          </Tile>

          <Tile
            title="Cult Family Button"
            caption="Expandable spring action pill that unfolds into quick tools."
            to="/components/cult-family-button"
          >
            <Suspense fallback={<LoadingStage />}>
              <CultFamilyButton />
            </Suspense>
          </Tile>

          <Tile
            title="Gauge Chart"
            caption="Trigonometric animated needle anchored precisely on the dial hub."
            to="/components/animata-gauge-chart"
          >
            <Suspense fallback={<LoadingStage />}>
              <AnimataGaugeChart />
            </Suspense>
          </Tile>

          <Tile
            title="Detent Picker"
            caption="Tactile stepped dial with spring snap and crisp numeric readout."
            to="/components/smooth-detent-picker"
          >
            <Suspense fallback={<LoadingStage />}>
              <SmoothDetentPicker />
            </Suspense>
          </Tile>
        </div>
      ) : (
        <div className="flw-pg-grid-ai">
          <Tile
            title="AI Streaming Chat Lab"
            caption="Token-by-token streaming response composer with live controls."
            to="/components/ai-streaming-chat-lab"
            className="flw-pg-tile--span2"
          >
            <Suspense fallback={<LoadingStage />}>
              <div className="flw-pg-fit">
                <AiStreamingChatLab />
              </div>
            </Suspense>
          </Tile>

          <Tile
            title="AI Voice Visualizer"
            caption="Reactive voice listening orb and live waveform cadence."
            to="/components/kokonut-ai-voice"
          >
            <Suspense fallback={<LoadingStage />}>
              <KokonutAiVoice />
            </Suspense>
          </Tile>

          <Tile
            title="Agent Execution Lanes"
            caption="Parallel tool-call status lanes animated in real time."
            to="/components/kokonut-ai-agent-lanes"
          >
            <Suspense fallback={<LoadingStage />}>
              <div className="flw-pg-fit">
                <KokonutAiAgentLanes />
              </div>
            </Suspense>
          </Tile>
        </div>
      )}
    </section>
  );
}
