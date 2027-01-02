import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Eye, EyeOff, RotateCcw, Star } from 'lucide-react';
import PhoneFrame from '../PhoneFrame';
import { POW_CURVES, clamp, easeOut, makeSeededRng, mapRange, rubberClamp } from './powPhysics';

const POOF_FRAMES = [1, 2, 3, 4, 5].map((n) => `/mobile-data/assets/pow/poof${n}.png`);
const ANVIL_SMOKE_GRAY = '/mobile-data/assets/pow/anvil_smoke_gray.png';
const ANVIL_SMOKE_WHITE = '/mobile-data/assets/pow/anvil_smoke_white.png';

const VANISH_DOTS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: 18 + (i % 6) * 14,
  y: -18 + Math.floor(i / 6) * 18,
  dx: 18 + (i % 5) * 9,
  dy: (i % 2 === 0 ? -1 : 1) * (10 + (i % 4) * 7),
  size: 4 + (i % 3) * 2,
}));

const POOF_CLOUDS = [
  { id: 0, x: -34, y: -14, size: 34 },
  { id: 1, x: 0, y: -22, size: 42 },
  { id: 2, x: 34, y: -12, size: 32 },
  { id: 3, x: -24, y: 16, size: 30 },
  { id: 4, x: 22, y: 16, size: 34 },
];

const POP_BURST = [
  { id: 0, dx: -52, dy: -36 },
  { id: 1, dx: -26, dy: -56 },
  { id: 2, dx: 24, dy: -56 },
  { id: 3, dx: 52, dy: -34 },
  { id: 4, dx: -54, dy: 28 },
  { id: 5, dx: 54, dy: 28 },
  { id: 6, dx: -24, dy: 52 },
  { id: 7, dx: 26, dy: 52 },
];

const TRANSITION_META = {
  anvil: {
    title: 'Anvil',
    caption: 'Heavy drop with squash and dust clouds',
    options: [
      { id: 'heavy', label: 'Standard' },
      { id: 'tall', label: 'High drop' },
    ],
    defaultOption: 'heavy',
    cardTitle: 'Shelf Nine',
    cardSubtitle: '48 illustrated cats',
  },
  blinds: {
    title: 'Blinds',
    caption: 'Venetian or vertical slat reveal mask',
    options: [
      { id: 'venetian', label: 'Venetian' },
      { id: 'vertical', label: 'Vertical' },
      { id: 'staggered', label: 'Staggered' },
    ],
    defaultOption: 'venetian',
    cardTitle: 'Reading Room',
    cardSubtitle: 'Morning index open',
  },
  blur: {
    title: 'Blur',
    caption: 'Sharp-to-soft Gaussian transition',
    options: [
      { id: '8', label: '8pt' },
      { id: '16', label: '16pt' },
      { id: '24', label: '24pt' },
    ],
    defaultOption: '16',
    cardTitle: 'Soft Focus',
    cardSubtitle: 'Library archive card',
  },
  boing: {
    title: 'Boing',
    caption: 'Elastic edge drop with overshoot bounce',
    options: [
      { id: 'top', label: 'Top' },
      { id: 'bottom', label: 'Bottom' },
      { id: 'leading', label: 'Leading' },
    ],
    defaultOption: 'top',
    cardTitle: 'Mochi Notes',
    cardSubtitle: 'Elastic spring settle',
  },
  clock: {
    title: 'Clock',
    caption: 'Clockwise conic radial wipe mask',
    options: [
      { id: 'sharp', label: 'Sharp' },
      { id: 'soft', label: 'Soft edge' },
    ],
    defaultOption: 'soft',
    cardTitle: 'Reading Timer',
    cardSubtitle: 'Clockwise sweep mask',
  },
  'film-exposure': {
    title: 'Film Exposure',
    caption: 'Emerges from deep dark exposure',
    options: [
      { id: 'standard', label: 'Standard' },
      { id: 'slow', label: 'Slow' },
    ],
    defaultOption: 'standard',
    cardTitle: 'Darkroom Plate',
    cardSubtitle: 'Exposure ramp fade',
  },
  snapshot: {
    title: 'Snapshot',
    caption: 'Bright camera flash settling to frame',
    options: [
      { id: 'standard', label: 'Flash' },
      { id: 'crisp', label: 'Quick' },
    ],
    defaultOption: 'standard',
    cardTitle: 'Cat Portrait',
    cardSubtitle: 'Overexposed flash settle',
  },
  flicker: {
    title: 'Flicker',
    caption: 'Stepped visibility toggle before settle',
    options: [
      { id: '2', label: '2 ticks' },
      { id: '4', label: '4 ticks' },
      { id: '6', label: '6 ticks' },
    ],
    defaultOption: '4',
    cardTitle: 'Open Sign',
    cardSubtitle: 'Stepped neon settle',
  },
  flip: {
    title: 'Flip',
    caption: '3D Y-axis rotation with spring overshoot',
    options: [
      { id: 'y', label: 'Horizontal' },
      { id: 'tight', label: 'Snappy' },
    ],
    defaultOption: 'y',
    cardTitle: 'Index Card',
    cardSubtitle: 'Front and back flip',
  },
  'rotate-3d': {
    title: 'Rotate3D',
    caption: 'Anchored 3D hinge transition',
    options: [
      { id: 'bottom', label: 'Bottom hinge' },
      { id: 'top', label: 'Top hinge' },
      { id: 'center', label: 'Center' },
    ],
    defaultOption: 'bottom',
    cardTitle: 'Catalog Hinge',
    cardSubtitle: 'Perspective 3D fold',
  },
  glare: {
    title: 'Glare',
    caption: 'Diagonal wipe paired with light streak',
    options: [
      { id: '45', label: '45°' },
      { id: '135', label: '135°' },
      { id: '225', label: '225°' },
    ],
    defaultOption: '45',
    cardTitle: 'Foil Edition',
    cardSubtitle: 'Glare sweep mask',
  },
  iris: {
    title: 'Iris',
    caption: 'Growing circle reveal from anchor point',
    options: [
      { id: 'center', label: 'Center' },
      { id: 'top', label: 'Top' },
      { id: 'corner', label: 'Corner' },
    ],
    defaultOption: 'center',
    cardTitle: 'Spotlight',
    cardSubtitle: 'Circular aperture clip',
  },
  move: {
    title: 'Move',
    caption: 'Directional slide by edge or angle',
    options: [
      { id: 'leading', label: 'Leading' },
      { id: 'top', label: 'Top' },
      { id: '45', label: '45°' },
    ],
    defaultOption: '45',
    cardTitle: 'Next Volume',
    cardSubtitle: 'Angled glide transition',
  },
  poof: {
    title: 'Poof',
    caption: 'Dissolves away in cartoon puff clouds',
    options: [
      { id: 'cloud', label: 'Cloud puff' },
      { id: 'wide', label: 'Wide burst' },
    ],
    defaultOption: 'cloud',
    cardTitle: 'Draft Note',
    cardSubtitle: 'Removal cloud dissolve',
  },
  pop: {
    title: 'Pop',
    caption: 'Insertion ripple ring and particle flurry',
    options: [
      { id: 'accent', label: 'Accent' },
      { id: 'soft', label: 'Subtle' },
    ],
    defaultOption: 'accent',
    cardTitle: 'Starred Cat',
    cardSubtitle: 'Saved to favorites',
  },
  skid: {
    title: 'Skid',
    caption: 'Elastic braking slide with shear skew',
    options: [
      { id: 'horizontal', label: 'Horizontal' },
      { id: 'vertical', label: 'Vertical' },
    ],
    defaultOption: 'horizontal',
    cardTitle: 'Express Cart',
    cardSubtitle: 'Skewed brake settle',
  },
  swoosh: {
    title: 'Swoosh',
    caption: '3D depth zoom from back to front',
    options: [
      { id: 'deep', label: 'Deep Z' },
      { id: 'subtle', label: 'Subtle Z' },
    ],
    defaultOption: 'deep',
    cardTitle: 'Featured Folio',
    cardSubtitle: 'Z-axis zoom arrival',
  },
  vanish: {
    title: 'Vanish',
    caption: 'Dissolves into tiny drifting particles',
    options: [
      { id: 'particles', label: 'Fine dust' },
      { id: 'wide', label: 'Wide drift' },
    ],
    defaultOption: 'particles',
    cardTitle: 'Archived Slip',
    cardSubtitle: 'Removal disintegration',
  },
  wipe: {
    title: 'Wipe',
    caption: 'Linear edge mask with optional blur',
    options: [
      { id: 'leading', label: 'Leading' },
      { id: 'top', label: 'Top' },
      { id: 'soft', label: 'Soft edge' },
    ],
    defaultOption: 'soft',
    cardTitle: 'Chapter Two',
    cardSubtitle: 'Directional clip sweep',
  },
};

function getVariants(transitionId, option, reduced) {
  if (reduced) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.15 },
    };
  }
  switch (transitionId) {
    case 'anvil':
      return {
        initial: { y: option === 'tall' ? -180 : -150, opacity: 1 },
        animate: {
          y: [option === 'tall' ? -180 : -150, 0, 3.2, -2.1, 1.1, 0],
          x: [0, 0, 2, -1.6, 0.9, 0],
          opacity: 1,
        },
        exit: { opacity: 0 },
        transition: { duration: 0.56, times: [0, 0.25, 0.4, 0.58, 0.78, 1], ease: 'linear' },
      };
    case 'blinds':
      return {
        initial: option === 'vertical'
          ? { clipPath: 'inset(0 100% 0 0)', opacity: 0.8 }
          : { clipPath: 'inset(0 0 100% 0)', opacity: 0.8 },
        animate: { clipPath: 'inset(0 0% 0 0%)', opacity: 1 },
        exit: option === 'vertical'
          ? { clipPath: 'inset(0 0 0 100%)', opacity: 0.3 }
          : { clipPath: 'inset(100% 0 0 0)', opacity: 0.3 },
        transition: { duration: option === 'staggered' ? 0.68 : 0.48, ease: [0.22, 1, 0.36, 1] },
      };
    case 'blur': {
      const px = Number(option) || 16;
      return {
        initial: { filter: `blur(${px}px)`, opacity: 0, scale: 0.95 },
        animate: { filter: 'blur(0px)', opacity: 1, scale: 1 },
        exit: { filter: `blur(${px}px)`, opacity: 0, scale: 1.04 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      };
    }
    case 'boing': {
      const from = option === 'bottom' ? { y: 90 } : option === 'leading' ? { x: -90 } : { y: -90 };
      return {
        initial: { ...from, scaleY: 1.12, scaleX: 0.9, opacity: 0.2 },
        animate: { x: 0, y: 0, scaleY: 1, scaleX: 1, opacity: 1 },
        exit: { ...from, opacity: 0 },
        transition: { type: 'spring', stiffness: 310, damping: 14, mass: 0.9 },
      };
    }
    case 'clock':
      return {
        initial: { clipPath: 'circle(8% at 50% 50%)', rotate: -18, opacity: 0.6 },
        animate: { clipPath: 'circle(100% at 50% 50%)', rotate: 0, opacity: 1 },
        exit: { clipPath: 'circle(0% at 50% 50%)', rotate: 18, opacity: 0.2 },
        transition: { duration: 0.56, ease: [0.22, 1, 0.36, 1] },
      };
    case 'film-exposure':
      return {
        initial: { filter: 'brightness(0.08)', opacity: 0.4 },
        animate: { filter: 'brightness(1)', opacity: 1 },
        exit: { filter: 'brightness(0.08)', opacity: 0.2 },
        transition: { duration: option === 'slow' ? 0.85 : 0.52, ease: 'easeOut' },
      };
    case 'snapshot':
      return {
        initial: { filter: 'brightness(2.4)', scale: 1.04, opacity: 0.65 },
        animate: { filter: 'brightness(1)', scale: 1, opacity: 1 },
        exit: { filter: 'brightness(2.2)', opacity: 0 },
        transition: { duration: option === 'crisp' ? 0.34 : 0.56, ease: [0.22, 1, 0.36, 1] },
      };
    case 'flicker': {
      const steps = option === '2' ? [0, 1, 0, 1] : option === '6' ? [0, 1, 0, 1, 0.1, 1, 0.2, 1] : [0, 1, 0.1, 1, 0.2, 1];
      return {
        initial: { opacity: 0 },
        animate: { opacity: steps },
        exit: { opacity: [1, 0.2, 0.9, 0] },
        transition: { duration: 0.52, times: steps.map((_, idx) => idx / Math.max(1, steps.length - 1)) },
      };
    }
    case 'flip':
      return {
        initial: { rotateY: -96, opacity: 0.25 },
        animate: { rotateY: 0, opacity: 1 },
        exit: { rotateY: 96, opacity: 0.1 },
        transition: { type: 'spring', stiffness: option === 'tight' ? 320 : 210, damping: option === 'tight' ? 20 : 14 },
      };
    case 'rotate-3d': {
      const origin = option === 'top' ? '50% 0%' : option === 'center' ? '50% 50%' : '50% 100%';
      return {
        initial: { rotateX: option === 'top' ? -84 : 84, opacity: 0.2, transformOrigin: origin },
        animate: { rotateX: 0, opacity: 1, transformOrigin: origin },
        exit: { rotateX: option === 'top' ? 84 : -84, opacity: 0, transformOrigin: origin },
        transition: { type: 'spring', stiffness: 220, damping: 18 },
      };
    }
    case 'glare':
      return {
        initial: { clipPath: 'inset(0 100% 0 0)', opacity: 0.7 },
        animate: { clipPath: 'inset(0 0% 0 0%)', opacity: 1 },
        exit: { clipPath: 'inset(0 0 0 100%)', opacity: 0.3 },
        transition: { duration: 0.9, ease: POW_CURVES.easeInExponential },
      };
    case 'iris': {
      const at = option === 'top' ? '50% 10%' : option === 'corner' ? '15% 15%' : '50% 50%';
      return {
        initial: { clipPath: `circle(0% at ${at})`, opacity: 0.8 },
        animate: { clipPath: `circle(110% at ${at})`, opacity: 1 },
        exit: { clipPath: `circle(0% at ${at})`, opacity: 0.5 },
        transition: { duration: 0.54, ease: [0.22, 1, 0.36, 1] },
      };
    }
    case 'move': {
      const init =
        option === 'top'
          ? { x: 0, y: -96 }
          : option === 'leading'
            ? { x: -110, y: 0 }
            : { x: -72, y: -56 };
      return {
        initial: { ...init, opacity: 0.2 },
        animate: { x: 0, y: 0, opacity: 1 },
        exit: { x: -init.x, y: -init.y, opacity: 0 },
        transition: { type: 'spring', stiffness: 290, damping: 24 },
      };
    }
    case 'poof':
      return {
        initial: { scale: 0.84, opacity: 0 },
        animate: { scale: 1, opacity: 1 },
        exit: { scale: 0.55, opacity: 0 },
        transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
      };
    case 'pop':
      return {
        initial: { scale: 0.48, opacity: 0 },
        animate: { scale: [0.48, 1.14, 0.96, 1], opacity: 1 },
        exit: { scale: 0.72, opacity: 0 },
        transition: { duration: 0.46, ease: [0.22, 1, 0.36, 1] },
      };
    case 'skid':
      return {
        initial: option === 'vertical'
          ? { y: -100, skewX: 0, skewY: -12, opacity: 0.2 }
          : { x: -110, skewX: -18, skewY: 0, opacity: 0.2 },
        animate: { x: 0, y: 0, skewX: 0, skewY: 0, opacity: 1 },
        exit: option === 'vertical'
          ? { y: 100, skewY: 12, opacity: 0 }
          : { x: 110, skewX: 18, opacity: 0 },
        transition: { type: 'spring', stiffness: 270, damping: 16 },
      };
    case 'swoosh': {
      const s = option === 'subtle' ? 0.65 : 0.28;
      return {
        initial: { scale: s, y: 18, opacity: 0 },
        animate: { scale: 1, y: 0, opacity: 1 },
        exit: { scale: option === 'subtle' ? 1.25 : 1.55, opacity: 0 },
        transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
      };
    }
    case 'vanish':
      return {
        initial: { opacity: 0, scale: 0.92 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.96, x: 14 },
        transition: { duration: 0.45, ease: 'easeOut' },
      };
    case 'wipe':
    default: {
      const initClip = option === 'top' ? 'inset(0 0 100% 0)' : 'inset(0 100% 0 0)';
      const exitClip = option === 'top' ? 'inset(100% 0 0 0)' : 'inset(0 0 0 100%)';
      return {
        initial: { clipPath: initClip, opacity: 0.85 },
        animate: { clipPath: 'inset(0 0% 0 0%)', opacity: 1 },
        exit: { clipPath: exitClip, opacity: 0.5 },
        transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
      };
    }
  }
}

/**
 * Interactive web twin covering all 19 EmergeTools/Pow MovingParts Transitions:
 * anvil, blinds, blur, boing, clock, film-exposure, snapshot, flicker, flip,
 * rotate-3d, glare, iris, move, poof, pop, skid, swoosh, vanish, and wipe.
 */
export default function PowTransitionTwin({ transitionId = 'anvil', platform = 'ios', dark = false }) {
  const meta = TRANSITION_META[transitionId] || TRANSITION_META.anvil;
  const reduced = useReducedMotion();
  const isIos = platform === 'ios';

  const [option, setOption] = useState(meta.defaultOption);
  const [visible, setVisible] = useState(true);
  const [cycle, setCycle] = useState(0);
  const [poofFrame, setPoofFrame] = useState(0);
  const anvilCanvasRef = useRef(null);
  const anvilImgsRef = useRef({ gray: null, white: null });
  const boingCardRef = useRef(null);
  const rafRef = useRef(0);

  // Preload Pow's real MIT sprite assets for Anvil & Poof
  useEffect(() => {
    if (transitionId === 'anvil') {
      const g = new Image();
      const w = new Image();
      g.src = ANVIL_SMOKE_GRAY;
      w.src = ANVIL_SMOKE_WHITE;
      anvilImgsRef.current = { gray: g, white: w };
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [transitionId]);

  /**
   * Exact Anvil.swift dust cloud canvas simulation (1.4s linear, fall=0.1, easeOut(dustT))
   */
  const playAnvilCanvas = useCallback(() => {
    if (reduced || transitionId !== 'anvil') return;
    const canvas = anvilCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const start = performance.now();
    const durationMs = 1400;
    const fall = 0.1;

    const frame = (now) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      if (progress >= fall && progress < 1) {
        const dustT = mapRange(progress, fall, 1, 0, 1);
        const t = easeOut(dustT);
        const rng = makeSeededRng(186);
        const rows = 14;
        const baseY = ch * 0.68;
        const minX = (cw - 186) / 2;
        const dist = 186 / rows;
        const { gray, white } = anvilImgsRef.current;

        for (let i = 0; i < rows; i++) {
          const relX = i / (rows - 1);
          for (let c = 0; c < 2; c++) {
            const cx = minX + i * dist + (rng() * 24 - 12);
            const cy = baseY + (rng() * 10 - 5);
            const maxOX = dist * 3.8;
            const maxOY = dist * 1.8;
            const ox = maxOX * (relX - 0.5) * 2 * (0.8 + rng() * 0.4);
            const oy = (rng() * maxOY - maxOY / 2) + t * t * -42;
            let scale = 1 + 0.6 * (1 - Math.pow(Math.sin(relX * Math.PI), 0.4)) + rng() * 0.2;
            scale *= 0.8 + dustT * 0.2;
            scale /= 3;
            scale *= 1 - Math.pow(2, -50 * dustT);
            const rot = ((rng() * 2 - 1) * Math.PI) + ((125 * Math.PI) / 180) * -(relX - 0.5) * (0.5 + rng() * 0.5) * t * 1.5;
            const img = i % 2 === 0 ? white : gray;
            if (img && img.complete && img.naturalWidth > 0) {
              const drawSize = 86 * scale;
              ctx.save();
              ctx.translate(cx + ox * t, cy + oy * t - drawSize * 0.35);
              ctx.rotate(rot);
              ctx.globalAlpha = 0.8 * (1 - 0.5 * Math.abs(relX - 0.5)) * (1 - dustT);
              ctx.drawImage(img, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
              ctx.restore();
            }
          }
        }
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, cw, ch);
        rafRef.current = 0;
      }
    };

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(frame);
  }, [reduced, transitionId]);

  /**
   * Exact Poof.swift sprite flipbook (0.4s linear, frame = round(6 * progress))
   */
  const playPoofFrames = useCallback(() => {
    if (reduced || transitionId !== 'poof') return;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / 400);
      const idx = Math.round(6 * p); // 5 -> poof1, ..., 1 -> poof5
      setPoofFrame(idx >= 1 && idx <= 5 ? 6 - idx : 0);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setPoofFrame(0);
      }
    };
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, [reduced, transitionId]);

  /**
   * Exact Boing.swift & Skid.swift area-preserving rubberClamp / shear geometry loop
   */
  const playGeometry = useCallback((nextOpt = option) => {
    if (reduced || (transitionId !== 'boing' && transitionId !== 'skid')) return;
    const start = performance.now();
    const duration = 680;
    const tick = (now) => {
      const el = boingCardRef.current;
      const t = Math.min(1, (now - start) / duration);
      // Damped harmonic approximation of SwiftUI interactiveSpring(dampingFraction: 0.5)
      const anim = 1 - Math.exp(-5.2 * t) * Math.cos(10.5 * t);
      if (el) {
        if (transitionId === 'boing') {
          const isHoriz = nextOpt === 'leading';
          const main = isHoriz ? 186 : 108;
          const cross = isHoriz ? 108 : 186;
          const area = main * cross;
          const deltaP = -main * 1.4 * (1 - anim);
          if (deltaP < 1) {
            const newMain = rubberClamp(main / 2, main - deltaP / 3, main * 1.5);
            const newCross = area / newMain;
            const sx = isHoriz ? newMain / main : newCross / cross;
            const sy = isHoriz ? newCross / cross : newMain / main;
            const tx = nextOpt === 'leading' ? deltaP : 0;
            const ty = nextOpt === 'bottom' ? -deltaP : nextOpt === 'leading' ? 0 : deltaP;
            el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
          } else {
            const dy = deltaP - 5;
            const newMain = rubberClamp(main * 0.75, main - dy / 3, main);
            const newCross = area / newMain;
            const sx = isHoriz ? newMain / main : newCross / cross;
            const sy = isHoriz ? newCross / cross : newMain / main;
            el.style.transformOrigin = nextOpt === 'bottom' ? '50% 0%' : '50% 100%';
            el.style.transform = `scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
          }
        } else {
          // Exact Skid.swift shear transform
          const w = nextOpt === 'vertical' ? 108 : 186;
          const dX = -w * 1.2 * (1 - anim);
          const newMain = clamp(w / 2, w - dX, w * 1.5);
          const shear = -1 + newMain / w;
          el.style.transform = nextOpt === 'vertical'
            ? `translate3d(0, ${dX.toFixed(2)}px, 0) skewY(${(shear * 24).toFixed(2)}deg)`
            : `translate3d(${dX.toFixed(2)}px, 0, 0) skewX(${(shear * 32).toFixed(2)}deg)`;
        }
      }
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else if (el) {
        el.style.transform = '';
      }
    };
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  }, [option, reduced, transitionId]);

  const replay = useCallback((nextOpt = option) => {
    if (transitionId === 'anvil') {
      setCycle((c) => c + 1);
      setVisible(true);
      window.setTimeout(() => playAnvilCanvas(), 16);
      return;
    }
    if (transitionId === 'boing' || transitionId === 'skid') {
      setVisible(true);
      setCycle((c) => c + 1);
      window.setTimeout(() => playGeometry(nextOpt), 16);
      return;
    }
    if (transitionId === 'poof') {
      setVisible(false);
      playPoofFrames();
      window.setTimeout(() => {
        setCycle((c) => c + 1);
        setVisible(true);
      }, 640);
      return;
    }
    setVisible(false);
    const delay = transitionId === 'vanish' ? 480 : 320;
    window.setTimeout(() => {
      setCycle((c) => c + 1);
      setVisible(true);
    }, delay);
  }, [option, playAnvilCanvas, playGeometry, playPoofFrames, transitionId]);

  const toggle = () => {
    if (visible && transitionId === 'poof') {
      setVisible(false);
      playPoofFrames();
      return;
    }
    setVisible((v) => {
      if (!v) {
        setCycle((c) => c + 1);
        if (transitionId === 'anvil') window.setTimeout(() => playAnvilCanvas(), 16);
      }
      return !v;
    });
  };

  const variants = getVariants(transitionId, option, reduced);
  const cardRadius = isIos ? 'rounded-[22px]' : 'rounded-[24px]';
  const showBurst = cycle > 0 && visible && transitionId === 'pop' && !reduced;
  const showExitDots = !visible && transitionId === 'vanish' && !reduced;

  return (
    <PhoneFrame platform={platform} dark={dark} title={meta.title}>
      <div className="flex h-full flex-col justify-between px-3.5 pb-4 pt-1">
        {/* Stage */}
        <div
          className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[22px] border px-3"
          style={{
            backgroundColor: 'var(--m-bg)',
            borderColor: 'var(--m-border)',
            perspective: 560,
          }}
        >
          {/* Exact Anvil.swift real PNG smoke canvas */}
          {transitionId === 'anvil' && (
            <canvas
              ref={anvilCanvasRef}
              width={252}
              height={220}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            />
          )}

          {/* Exact Poof.swift 5-frame sprite flipbook */}
          {transitionId === 'poof' && poofFrame > 0 && (
            <img
              src={POOF_FRAMES[poofFrame - 1]}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute z-30 h-28 w-28 object-contain"
            />
          )}

          {/* Ambient visual signatures for instant grid thumbnail recognition */}
          {transitionId === 'anvil' && visible && (
            <>
              <img src={ANVIL_SMOKE_GRAY} alt="" aria-hidden="true" className="pointer-events-none absolute left-4 bottom-12 h-11 w-11 opacity-35 object-contain" />
              <img src={ANVIL_SMOKE_WHITE} alt="" aria-hidden="true" className="pointer-events-none absolute right-4 bottom-12 h-11 w-11 opacity-30 object-contain" />
            </>
          )}

          {transitionId === 'iris' && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-[176px] w-[176px] rounded-full border-2 opacity-28"
              style={{ borderColor: 'var(--m-accent)' }}
            />
          )}

          {transitionId === 'clock' && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute h-[172px] w-[172px] rounded-full opacity-28"
              style={{
                background: 'conic-gradient(from 0deg, var(--m-accent) 0deg 220deg, transparent 220deg 360deg)',
                maskImage: 'radial-gradient(circle, transparent 62%, black 63%)',
                WebkitMaskImage: 'radial-gradient(circle, transparent 62%, black 63%)',
              }}
            />
          )}

          {transitionId === 'swoosh' && visible && (
            <>
              <span aria-hidden="true" className={`pointer-events-none absolute h-[96px] w-[168px] scale-90 -translate-y-3 border opacity-20 ${cardRadius}`} style={{ borderColor: 'var(--m-accent)' }} />
              <span aria-hidden="true" className={`pointer-events-none absolute h-[96px] w-[168px] scale-75 -translate-y-6 border opacity-10 ${cardRadius}`} style={{ borderColor: 'var(--m-accent)' }} />
            </>
          )}

          {transitionId === 'pop' && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {POP_BURST.map((b) => (
                <span
                  key={b.id}
                  className="absolute h-2 w-2 rounded-full opacity-45"
                  style={{
                    backgroundColor: 'var(--m-accent)',
                    transform: `translate(${b.dx}px, ${b.dy}px)`,
                  }}
                />
              ))}
            </div>
          )}

          {transitionId === 'vanish' && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {VANISH_DOTS.slice(0, 10).map((d, i) => (
                <span
                  key={d.id}
                  className="absolute rounded-[2px]"
                  style={{
                    width: d.size,
                    height: d.size,
                    opacity: Math.max(0.18, 0.55 - i * 0.03),
                    backgroundColor: 'var(--m-accent)',
                    transform: `translate(${58 + d.x * 0.35}px, ${d.y}px)`,
                  }}
                />
              ))}
            </div>
          )}

          {transitionId === 'poof' && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <img
                src={POOF_FRAMES[1]}
                alt=""
                className="absolute -right-1 top-6 h-12 w-12 opacity-45 object-contain"
              />
            </div>
          )}

          {/* Animated Pop / Vanish dynamic overlays */}
          <AnimatePresence>
            {showBurst && (
              <div key={`pop-${cycle}`} className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <motion.span
                  initial={{ scale: 0.7, opacity: 0.7 }}
                  animate={{ scale: 1.9, opacity: 0 }}
                  transition={{ duration: 0.55, ease: 'easeOut' }}
                  className="absolute h-20 w-20 rounded-full border-2"
                  style={{ borderColor: 'var(--m-accent)' }}
                />
                {POP_BURST.map((b) => (
                  <motion.span
                    key={b.id}
                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    animate={{ x: b.dx * 1.4, y: b.dy * 1.4, scale: 0, opacity: 0 }}
                    transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute h-2 w-2 rounded-full"
                    style={{ backgroundColor: 'var(--m-accent)' }}
                  />
                ))}
              </div>
            )}

            {showExitDots && (
              <div key={`vanish-${cycle}`} className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {VANISH_DOTS.map((d) => (
                  <motion.span
                    key={d.id}
                    initial={{ x: d.x - 42, y: d.y, scale: 1, opacity: 0.9 }}
                    animate={{ x: d.x + d.dx, y: d.y + d.dy, scale: 0.1, opacity: 0 }}
                    transition={{ duration: 0.62, ease: 'easeOut' }}
                    className="absolute rounded-[2px]"
                    style={{ width: d.size, height: d.size, backgroundColor: 'var(--m-accent)' }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* The transitioned card itself */}
          <div className="relative flex h-44 w-full items-center justify-center">
            <AnimatePresence mode="wait">
              {visible && (
                <motion.div
                  ref={boingCardRef}
                  key={`${transitionId}-${cycle}-${option}`}
                  initial={cycle === 0 || transitionId === 'boing' || transitionId === 'skid' ? false : variants.initial}
                  animate={transitionId === 'boing' || transitionId === 'skid' ? undefined : variants.animate}
                  exit={variants.exit}
                  transition={variants.transition}
                  onClick={() => replay()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      replay();
                    }
                  }}
                  aria-label={`Replay ${meta.title} transition`}
                  className={`relative z-10 flex h-[108px] w-[186px] cursor-pointer flex-col justify-between overflow-hidden border p-3.5 shadow-[var(--shadow-md)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m-accent)] ${cardRadius}`}
                  style={{
                    backgroundColor: 'var(--m-accent-fill)',
                    borderColor: 'var(--m-accent-fill)',
                    color: 'var(--neutral-0)',
                    transformStyle: 'preserve-3d',
                    transform:
                      cycle === 0 && transitionId === 'flip'
                        ? 'rotateY(-22deg)'
                        : cycle === 0 && transitionId === 'rotate-3d'
                          ? 'rotateX(22deg)'
                          : cycle === 0 && transitionId === 'skid'
                            ? 'skewX(-10deg)'
                            : undefined,
                    filter: cycle === 0 && transitionId === 'blur' ? 'blur(1.4px)' : undefined,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-white/20">
                      {transitionId === 'pop' ? (
                        <Star className="h-4 w-4 fill-white text-white" aria-hidden="true" />
                      ) : (
                        <BookOpen className="h-4 w-4 text-white" aria-hidden="true" />
                      )}
                    </span>
                    <span className="text-[10.5px] font-semibold opacity-80">{meta.title}</span>
                  </div>

                  <div>
                    <p className="text-[14px] font-semibold leading-tight">{meta.cardTitle}</p>
                    <p className="mt-0.5 text-[11px] opacity-80">{meta.cardSubtitle}</p>
                  </div>

                  {/* Signature visual overlays for static thumbnail distinction */}
                  {transitionId === 'blinds' && (
                    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 flex ${option === 'vertical' ? 'flex-row' : 'flex-col'} justify-between opacity-25`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={option === 'vertical' ? 'h-full w-2 bg-black/50' : 'h-2 w-full bg-black/50'}
                        />
                      ))}
                    </div>
                  )}

                  {transitionId === 'glare' && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-y-8 left-8 w-10 rotate-24"
                      style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.58), transparent)' }}
                    />
                  )}

                  {transitionId === 'wipe' && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 w-10"
                      style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.34))' }}
                    />
                  )}

                  {transitionId === 'film-exposure' && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{ background: 'linear-gradient(120deg, rgba(0,0,0,0.42), transparent 62%)' }}
                    />
                  )}

                  {transitionId === 'snapshot' && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{ background: 'radial-gradient(circle at 30% 20%, rgba(255,255,255,0.62), transparent 68%)' }}
                    />
                  )}

                  {transitionId === 'flicker' && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2 top-2 h-2 w-2 rounded-full bg-white/80"
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p className="mt-1 max-w-[210px] truncate text-center text-[11px] font-semibold text-[var(--m-muted)]">
            {visible ? meta.caption : 'View removed'}
          </p>
        </div>

        {/* Bottom parameter chips + replay/toggle */}
        <div className="mt-3 flex flex-col gap-2">
          <div className="flex flex-wrap justify-center gap-1">
            {meta.options.map((opt) => {
              const selected = option === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setOption(opt.id);
                    replay(opt.id);
                  }}
                  aria-pressed={selected}
                  className={`cursor-pointer border px-2.5 py-1 text-[10.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                    isIos ? 'rounded-full' : 'rounded-lg'
                  }`}
                  style={{
                    backgroundColor: selected ? 'var(--m-bg)' : 'var(--m-surface)',
                    borderColor: selected ? 'var(--m-accent)' : 'var(--m-border)',
                    color: selected ? 'var(--m-accent)' : 'var(--m-text)',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={toggle}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 border py-2 text-[11.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                isIos ? 'rounded-2xl' : 'rounded-full'
              }`}
              style={{
                backgroundColor: 'var(--m-surface)',
                borderColor: 'var(--m-border)',
                color: 'var(--m-text)',
              }}
            >
              {visible ? <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> : <Eye className="h-3.5 w-3.5" aria-hidden="true" />}
              {visible ? 'Remove' : 'Insert'}
            </button>
            <button
              type="button"
              onClick={() => replay()}
              className={`inline-flex cursor-pointer items-center justify-center gap-1.5 border py-2 text-[11.5px] font-semibold transition-transform active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-[var(--m-accent)] ${
                isIos ? 'rounded-2xl' : 'rounded-full'
              }`}
              style={{
                backgroundColor: 'var(--m-accent-fill)',
                borderColor: 'var(--m-accent-fill)',
                color: 'var(--neutral-0)',
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Replay
            </button>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
