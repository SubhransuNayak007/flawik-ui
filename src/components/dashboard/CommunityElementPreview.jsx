import React, { useMemo } from 'react';
import { buildElementSrcDoc } from './elementsCache';

/**
 * Seamless, zero-JS sandboxed preview for pure HTML+CSS UI elements.
 * Renders directly onto the parent surface (transparent background, zero box
 * seam) with full CSS hover/active/checked/animation interactivity.
 */
export default function CommunityElementPreview({
  element,
  theme = 'dark',
  scale = 1,
  interactive = false,
  className = '',
}) {
  const srcDoc = useMemo(
    () => (element ? buildElementSrcDoc(element, theme, { scale, interactive }) : ''),
    [element, theme, scale, interactive]
  );

  if (!element) return null;

  return (
    <iframe
      title={element.title}
      srcDoc={srcDoc}
      sandbox=""
      loading="lazy"
      tabIndex={interactive ? 0 : -1}
      style={{ background: 'transparent', colorScheme: theme === 'dark' ? 'dark' : 'light' }}
      className={`block h-full w-full border-0 ${
        interactive ? 'pointer-events-auto' : 'pointer-events-none'
      } ${className}`}
    />
  );
}
