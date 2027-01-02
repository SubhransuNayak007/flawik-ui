import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, RotateCcw, Image as ImageIcon } from 'lucide-react';
import PhoneFrame from './PhoneFrame';

/**
 * Interactive zoomable image viewer twin.
 * Models `kean/Nuke` (SwiftUI NukeUI), `saket/telephoto` (Compose ZoomableImage),
 * and `wcandillon/react-native-skia` image transforms.
 */
export default function ImageZoomGalleryTwin({ platform = 'ios', dark = false }) {
  const [zoom, setZoom] = useState(1);
  const [activeSlide, setActiveSlide] = useState(0);
  const isIos = platform === 'ios';

  const slides = [
    { label: 'Reading Corner', meta: '3024 × 4032, cached' },
    { label: 'Window Light', meta: '4032 × 3024, cached' },
    { label: 'Bookshelf Study', meta: '2048 × 2732, decoded' },
  ];

  const cycleZoom = () => setZoom((z) => (z < 1.5 ? 1.8 : z < 2.2 ? 2.4 : 1));

  return (
    <PhoneFrame platform={platform} dark={dark} title="Gallery">
      <div className="flex h-full flex-col gap-3 px-3.5 pb-4 pt-1">
        <button
          type="button"
          onClick={cycleZoom}
          aria-label="Double tap to zoom image"
          className={`relative flex h-[220px] w-full items-center justify-center overflow-hidden border border-[var(--m-border)] bg-[var(--m-surface)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
            isIos ? 'rounded-[24px]' : 'rounded-[18px]'
          }`}
        >
          <motion.div
            animate={{ scale: zoom }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="flex h-full w-full flex-col items-center justify-center gap-2 p-5"
            style={{
              backgroundImage: dark
                ? 'radial-gradient(circle at 30% 30%, #262626 0%, #171717 55%, #0A0A0A 100%)'
                : 'radial-gradient(circle at 30% 30%, #FFFFFF 0%, #EBEBEB 55%, #D4D4D4 100%)',
            }}
          >
            <ImageIcon className="h-9 w-9 text-[var(--m-muted)]" strokeWidth={1.6} aria-hidden="true" />
            <span className="text-[13px] font-semibold">{slides[activeSlide].label}</span>
            <span className="font-mono text-[10px] text-[var(--m-muted)]">{slides[activeSlide].meta}</span>
          </motion.div>
          <span className="absolute right-2.5 top-2.5 rounded-full border border-[var(--m-border)] bg-[var(--m-bg)]/85 px-2 py-0.5 font-mono text-[10px] tabular-nums backdrop-blur">
            {zoom.toFixed(1)}×
          </span>
        </button>

        {/* Zoom controls */}
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.4).toFixed(1))))}
            aria-label="Zoom out"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-surface)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
          >
            <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset zoom"
            className="flex h-8 items-center gap-1 rounded-full border border-[var(--m-border)] bg-[var(--m-surface)] px-3 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.6, Number((z + 0.4).toFixed(1))))}
            aria-label="Zoom in"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--m-border)] bg-[var(--m-surface)] focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Thumbnail strip */}
        <div className="grid grid-cols-3 gap-2">
          {slides.map((s, idx) => {
            const active = idx === activeSlide;
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => { setActiveSlide(idx); setZoom(1); }}
                className={`flex h-12 flex-col items-center justify-center border text-[10px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                  isIos ? 'rounded-xl' : 'rounded-lg'
                }`}
                style={{
                  borderColor: active ? 'var(--m-accent)' : 'var(--m-border)',
                  backgroundColor: active ? 'var(--m-bg)' : 'var(--m-surface)',
                }}
              >
                0{idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    </PhoneFrame>
  );
}
