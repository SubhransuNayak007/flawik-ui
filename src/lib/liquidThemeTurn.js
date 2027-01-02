import { flushSync } from 'react-dom';
import { setSiteTheme } from './siteTheme';

/* Acquired from bilalgursen/liquid-glass (https://liquidglass.onemorethink.dev/, MIT):
 * `src/site/theme.ts` — the exact "Toggle the theme" optical sweep transition.
 *
 * When a user presses a theme switch:
 *  1. The page gently leans in toward the pressed control (`gather: 620ms`, `dusk: 0.09`).
 *  2. The theme commits synchronously via `flushSync` inside View Transitions API,
 *     and any CSS transitions started by the attribute flip are instantly finished
 *     inside a one-shot `ResizeObserver` before paint (zero color smear / double restyle).
 *  3. A soft refractive WebGL band (`look: 'band'`, `soft: 1.2`, `tight: 28`,
 *     `curve: 0.12`, `run: 2700`, `release: 220`) glides smoothly down from the top,
 *     revealing the new theme underneath — tuned to Flawik's cobalt & crystal-ice ramp.
 *  4. Gracefully falls back to an instant switch under reduced motion, no WebGL,
 *     or browsers without the View Transitions API.
 */

const TURN = {
  look: 'band',
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
};

// Cosine palettes (a + b * cos(2pi*(c*t + d))) tuned to Flawik's pure cobalt + ice ramp
const PALETTE = {
  dark: {
    a: [0.16, 0.36, 0.72],
    b: [0.18, 0.32, 0.26],
    c: [0.5, 0.5, 0.5],
    d: [0.02, 0.06, 0.02],
  },
  light: {
    a: [0.46, 0.72, 0.96],
    b: [0.34, 0.22, 0.04],
    c: [0.5, 0.5, 0.5],
    d: [0.0, 0.04, 0.0],
  },
};

let sweepModulePromise = null;
let bgWarmDone = false;

function loadSweepModule() {
  if (!sweepModulePromise) {
    sweepModulePromise = import('../components/liquid-glass/glass-sweep').catch(() => {
      sweepModulePromise = null;
      return null;
    });
  }
  return sweepModulePromise;
}

/** Pre-warms the sweep engine and both Three.js hero background chunks during idle time. */
export function warmThemeTurn() {
  if (typeof window === 'undefined') return;
  loadSweepModule();
  if (!bgWarmDone) {
    bgWarmDone = true;
    import('../components/ui/backgrounds/GradientWaveBackground').catch(() => {});
    import('../components/ui/backgrounds/PixelCloud').catch(() => {});
  }
}

/** Applies the theme instantaneously without smearing active CSS color transitions. */
export function applyThemeAtomic(nextTheme, commitReactState) {
  const root = document.documentElement;
  root.setAttribute('data-theme', nextTheme);
  root.classList.toggle('dark', nextTheme === 'dark');
  root.style.colorScheme = nextTheme;
  setSiteTheme(nextTheme);
  if (commitReactState) {
    flushSync(() => commitReactState(nextTheme));
  }
  // Finish CSS transitions started by the swap right before paint (upstream zero-smear trick).
  if (typeof ResizeObserver !== 'undefined') {
    const swap = new ResizeObserver(() => {
      swap.disconnect();
      if (typeof document.getAnimations === 'function') {
        for (const anim of document.getAnimations()) {
          if (anim instanceof CSSTransition) {
            try {
              anim.finish();
            } catch {
              // ignore already-finished transitions
            }
          }
        }
      }
    });
    swap.observe(root);
  }
}

/**
 * Plays the liquidglass.onemorethink.dev optical band sweep from `control`
 * (or falls back instantly when unsupported / reduced motion).
 */
export function turnThemeWithSweep(nextTheme, control, commitReactState) {
  if (typeof window === 'undefined') return;

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const hasVT = typeof document.startViewTransition === 'function';

  if (reduced || !hasVT || !control) {
    applyThemeAtomic(nextTheme, commitReactState);
    return;
  }

  loadSweepModule().then((mod) => {
    if (!mod?.sweepFrom || !mod?.sweepPage) {
      applyThemeAtomic(nextTheme, commitReactState);
      return;
    }
    try {
      const { at, keep, above } = mod.sweepFrom(control, 'center');
      const played = mod.sweepPage({
        at,
        keep,
        above,
        from: 'top',
        colors: null,
        tune: { ...TURN, palette: PALETTE[nextTheme] || PALETTE.dark },
        work: Promise.resolve(),
        change: () => applyThemeAtomic(nextTheme, commitReactState),
      });
      if (!played) {
        applyThemeAtomic(nextTheme, commitReactState);
      }
    } catch {
      applyThemeAtomic(nextTheme, commitReactState);
    }
  });
}
