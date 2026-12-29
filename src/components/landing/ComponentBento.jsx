import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import { BENTO, COMPONENT_COUNT } from './galleryData';
import { Reveal } from './galleryBits';
import { ClipVideo } from '../clips/ClipVideo';
import { bentoClip } from '../clips/clips';
import { prefetchComponentsWorkspace } from '../icons/iconCache';

/* ═══════════════════════════════════════════════════════════════════
   The bento - Rewamp-UI's uniform three-column grid of nine live/
   recorded components, adapted for Flawik.

   Each card plays a recorded clip from public/clips/bento/*.mp4 (or
   falls back to its lazy live showcase) inside an inset 16:10 recess
   with the valley-blue dot wash underneath.
   ═══════════════════════════════════════════════════════════════════ */

const LAZY = BENTO.reduce((acc, item) => {
  acc[item.slug] = lazy(item.load);
  return acc;
}, {});

function Card({ item }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '400px 0px' });
  const Demo = LAZY[item.slug];
  const [clipFailed, setClipFailed] = useState(false);
  const clip = clipFailed ? null : bentoClip(item.slug);

  const [view, setView] = useState(null);
  const [width, setWidth] = useState(400);
  useEffect(() => {
    if (!view || !item.fit) return undefined;
    const watch = new ResizeObserver(() => setWidth(view.clientWidth));
    watch.observe(view);
    return () => watch.disconnect();
  }, [view, item.fit]);
  const fit = item.fit && item.fit * Math.min(1, width / 400);

  return (
    <article ref={ref} className="g-cb-card">
      {clip ? (
        <Link
          to={`/components/${item.slug}`}
          className="g-cb-view g-cb-view--clip"
          tabIndex={-1}
          aria-hidden="true"
        >
          <ClipVideo
            src={clip.src}
            poster={clip.poster}
            className="g-cb-clip"
            onFail={() => setClipFailed(true)}
          />
        </Link>
      ) : (
        <div
          ref={setView}
          className="g-cb-view prompt-embed preserve-bg"
          data-fit={fit ? '' : undefined}
          style={fit ? { '--cb-fit': fit } : undefined}
        >
          <Suspense fallback={null}>{inView ? <Demo /> : null}</Suspense>
        </div>
      )}

      <div className="g-cb-body">
        <div className="g-cb-head">
          <Link to={`/components/${item.slug}`} className="g-cb-name">
            {item.title}
          </Link>

          <Link
            to={`/components/${item.slug}`}
            className="g-cb-open"
            aria-label={`Open ${item.title}`}
            tabIndex={-1}
          >
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ComponentBento() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="g-band mx-auto w-full max-w-[1240px] px-4 sm:px-8"
    >
      <Reveal>
        <div className="g-bn-head">
          <h2 id="gallery-title" className="g-bn-title">
            Built to be explored.
          </h2>
          <p className="g-bn-lede">
            Pick one, try it, then copy the code or the prompt.
          </p>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="g-cb-grid">
          {BENTO.map((item) => (
            <Card key={item.slug} item={item} />
          ))}
        </div>
      </Reveal>

      <Reveal delay={140}>
        <div className="g-cb-act">
          <Link
            to="/components"
            onPointerEnter={prefetchComponentsWorkspace}
            onFocus={prefetchComponentsWorkspace}
            className="g-btn-3d"
          >
            Browse more
          </Link>
          <p className="g-meta">
            All {COMPONENT_COUNT} React components and 3,144 HTML &amp; CSS elements.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

export default ComponentBento;
