import React from 'react';

/* ═══════════════════════════════════════════════════════════════════
   Shared landing-page reveal wrapper.
   Kept minimal so Fast Refresh stays active and content is always
   visible with scripting off.
   ═══════════════════════════════════════════════════════════════════ */

export function Reveal({ children, delay = 0, className = '', ...rest }) {
  return (
    <div
      data-shown="true"
      style={{ transitionDelay: delay ? `${delay}ms` : undefined }}
      className={`g-reveal ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  );
}

export default Reveal;
