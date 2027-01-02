import React, { useMemo } from 'react';

function splitWords(text, targets) {
  if (!targets || targets.length === 0) return [{ type: 'plain', text }];
  const sorted = [...targets].sort((a, b) => b.length - a.length);
  const escaped = sorted.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(${escaped.join('|')})`, 'gi');
  return text.split(re).filter(Boolean).map((part) => {
    const match = sorted.some((t) => t.toLowerCase() === part.toLowerCase());
    return { type: match ? 'mono' : 'plain', text: part };
  });
}

/**
 * CultPixelParagraphWords — paragraph highlighting specified keywords in crisp monospace + accent.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultPixelParagraphWords({
  text = 'Curated monochrome components and quiet cat specimens built for fast reading.',
  pixelWords = ['monochrome', 'cat specimens'],
  className = '',
}) {
  const segments = useMemo(() => splitWords(text, pixelWords), [text, pixelWords]);

  return (
    <p className={`text-[15px] leading-relaxed text-[var(--text-secondary)] ${className}`}>
      {segments.map((seg, i) =>
        seg.type === 'mono' ? (
          <span
            key={i}
            className="rounded bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[13px] font-semibold text-[var(--component-accent,#007AFF)]"
          >
            {seg.text}
          </span>
        ) : (
          <React.Fragment key={i}>{seg.text}</React.Fragment>
        )
      )}
    </p>
  );
}
