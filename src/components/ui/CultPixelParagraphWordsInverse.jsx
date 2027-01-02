import React, { useMemo } from 'react';

function splitWords(text, targets) {
  if (!targets || targets.length === 0) return [{ type: 'mono', text }];
  const sorted = [...targets].sort((a, b) => b.length - a.length);
  const escaped = sorted.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(${escaped.join('|')})`, 'gi');
  return text.split(re).filter(Boolean).map((part) => {
    const match = sorted.some((t) => t.toLowerCase() === part.toLowerCase());
    return { type: match ? 'plain' : 'mono', text: part };
  });
}

/**
 * CultPixelParagraphWordsInverse — monospace base paragraph where specified phrases escape into primary sans ink.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultPixelParagraphWordsInverse({
  text = 'INDEXED 48 CATS AND 120 LIBRARY PATTERNS FOR INSTANT COPY.',
  plainWords = ['48 CATS', 'LIBRARY PATTERNS'],
  className = '',
}) {
  const segments = useMemo(() => splitWords(text, plainWords), [text, plainWords]);

  return (
    <p className={`font-mono text-[13px] leading-relaxed text-[var(--text-secondary)] ${className}`}>
      {segments.map((seg, i) =>
        seg.type === 'plain' ? (
          <span
            key={i}
            className="font-sans text-[15px] font-semibold text-[var(--component-accent,#007AFF)]"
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
