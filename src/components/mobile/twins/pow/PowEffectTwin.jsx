import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUp,
  Bell,
  Cloud,
  Heart,
  Radio,
  RotateCw,
  Smartphone,
  Sparkles,
  Sun,
  Touchpad,
  Vibrate,
  Volume2,
  Waves,
  Wind,
} from 'lucide-react';
import PhoneFrame from '../PhoneFrame';
import { PowSecondOrderDynamics, PowSpring, clamp, rubberClamp } from './powPhysics';

const SPRAY_PARTICLES = [
  { id: 0, dx: -52, dy: -56, size: 8, rot: -22 },
  { id: 1, dx: -28, dy: -74, size: 6, rot: 14 },
  { id: 2, dx: -4, dy: -82, size: 9, rot: -8 },
  { id: 3, dx: 24, dy: -72, size: 7, rot: 20 },
  { id: 4, dx: 50, dy: -54, size: 8, rot: -16 },
  { id: 5, dx: -64, dy: -22, size: 6, rot: 26 },
  { id: 6, dx: 62, dy: -20, size: 6, rot: -24 },
  { id: 7, dx: -38, dy: -36, size: 5, rot: 12 },
  { id: 8, dx: 36, dy: -38, size: 5, rot: -12 },
];

const RISE_PARTICLES = [
  { id: 0, dx: -28, drift: 8, delay: 0 },
  { id: 1, dx: -8, drift: -10, delay: 0.08 },
  { id: 2, dx: 12, drift: 12, delay: 0.14 },
  { id: 3, dx: 30, drift: -8, delay: 0.2 },
  { id: 4, dx: -18, drift: -12, delay: 0.26 },
];

const SMOKE_PUFFS = [
  { id: 0, dx: -20, dy: -46, size: 22, delay: 0 },
  { id: 1, dx: 4, dy: -62, size: 28, delay: 0.22 },
  { id: 2, dx: 22, dy: -42, size: 20, delay: 0.44 },
  { id: 3, dx: -6, dy: -78, size: 24, delay: 0.66 },
];

const HAPTIC_OPTIONS = [
  { id: 'success', label: 'Success', desc: 'Notification' },
  { id: 'warning', label: 'Warning', desc: 'Notification' },
  { id: 'error', label: 'Error', desc: 'Notification' },
  { id: 'light', label: 'Light', desc: 'Impact' },
  { id: 'medium', label: 'Medium', desc: 'Impact' },
  { id: 'heavy', label: 'Heavy', desc: 'Impact' },
  { id: 'selection', label: 'Select', desc: 'Selection' },
];

const SOUND_OPTIONS = [
  { id: 'ping', label: 'Ping', freq: 880, endFreq: 1175, dur: 0.16 },
  { id: 'pop', label: 'Pop', freq: 320, endFreq: 680, dur: 0.09 },
  { id: 'drop', label: 'Drop', freq: 520, endFreq: 190, dur: 0.18 },
  { id: 'chime', label: 'Chime', freq: 660, endFreq: 990, dur: 0.22 },
];

const EFFECT_META = {
  glow: {
    title: 'Glow',
    caption: 'Bloom halo on change or active state',
    Icon: Sparkles,
    controlLabel: 'Radius',
    options: [
      { id: 'sm', label: '8pt' },
      { id: 'md', label: '16pt' },
      { id: 'lg', label: '28pt' },
    ],
    defaultOption: 'md',
    actionLabel: 'Pulse glow',
    hasToggle: true,
    toggleLabel: 'Continuous',
  },
  haptic: {
    title: 'Haptic',
    caption: 'Notification, impact, and selection feedback',
    Icon: Smartphone,
    controlLabel: 'Type',
    options: HAPTIC_OPTIONS,
    defaultOption: 'success',
    actionLabel: 'Trigger haptic',
  },
  jump: {
    title: 'Jump',
    caption: 'Spring bounce impulse with settling hops',
    Icon: ArrowUp,
    controlLabel: 'Height',
    options: [
      { id: 'low', label: '12pt' },
      { id: 'mid', label: '28pt' },
      { id: 'high', label: '46pt' },
    ],
    defaultOption: 'mid',
    actionLabel: 'Jump',
  },
  ping: {
    title: 'Ping',
    caption: 'Growing stroked rings behind target',
    Icon: Bell,
    controlLabel: 'Count',
    options: [
      { id: '1', label: '1 ring' },
      { id: '2', label: '2 rings' },
      { id: '3', label: '3 rings' },
    ],
    defaultOption: '2',
    actionLabel: 'Emit ping',
  },
  pulse: {
    title: 'Pulse',
    caption: 'Stroke or fill wave emitted from shape',
    Icon: Radio,
    controlLabel: 'Mode',
    options: [
      { id: 'fill', label: 'Fill' },
      { id: 'stroke', label: 'Stroke' },
      { id: 'double', label: 'Double' },
    ],
    defaultOption: 'fill',
    actionLabel: 'Emit pulse',
  },
  'push-down': {
    title: 'Push Down',
    caption: 'Tactile press-in conditional effect',
    Icon: Touchpad,
    controlLabel: 'State',
    options: [
      { id: 'released', label: 'Up' },
      { id: 'pressed', label: 'Held' },
    ],
    defaultOption: 'pressed',
    actionLabel: 'Hold or tap',
  },
  rise: {
    title: 'Rise',
    caption: 'Drifting particles floating upward',
    Icon: Wind,
    controlLabel: 'Origin',
    options: [
      { id: 'bottom', label: 'Bottom' },
      { id: 'center', label: 'Center' },
      { id: 'top', label: 'Top' },
    ],
    defaultOption: 'center',
    actionLabel: 'Float up',
  },
  shake: {
    title: 'Shake',
    caption: 'Damped horizontal rejection shake',
    Icon: Vibrate,
    controlLabel: 'Rate',
    options: [
      { id: 'default', label: 'Default' },
      { id: 'fast', label: 'Fast' },
    ],
    defaultOption: 'default',
    actionLabel: 'Shake',
  },
  shine: {
    title: 'Shine',
    caption: 'Specular highlight sweeping across view',
    Icon: Sun,
    controlLabel: 'Angle',
    options: [
      { id: '0', label: '0°' },
      { id: '45', label: '45°' },
      { id: '90', label: '90°' },
    ],
    defaultOption: '45',
    actionLabel: 'Sweep shine',
  },
  smoke: {
    title: 'Smoke',
    caption: 'Continuous ambient puff layer',
    Icon: Cloud,
    controlLabel: 'Layer',
    options: [
      { id: 'active', label: 'On' },
      { id: 'idle', label: 'Off' },
    ],
    defaultOption: 'active',
    actionLabel: 'Puff',
  },
  sound: {
    title: 'Sound',
    caption: 'Subtle audio cue paired with motion',
    Icon: Volume2,
    controlLabel: 'Cue',
    options: SOUND_OPTIONS,
    defaultOption: 'ping',
    actionLabel: 'Play cue',
  },
  spin: {
    title: 'Spin',
    caption: '3D spring rotation around X, Y, or Z axis',
    Icon: RotateCw,
    controlLabel: 'Axis',
    options: [
      { id: 'y', label: 'Y-axis' },
      { id: 'x', label: 'X-axis' },
      { id: 'z', label: 'Z-axis' },
    ],
    defaultOption: 'y',
    actionLabel: 'Spin',
  },
  spray: {
    title: 'Spray',
    caption: 'Upward particle burst on value change',
    Icon: Heart,
    controlLabel: 'Origin',
    options: [
      { id: 'bottom', label: 'Bottom' },
      { id: 'center', label: 'Center' },
      { id: 'top', label: 'Top' },
    ],
    defaultOption: 'center',
    actionLabel: 'Spray burst',
  },
  wiggle: {
    title: 'Wiggle',
    caption: 'Playful rotational spring oscillation',
    Icon: Waves,
    controlLabel: 'Rate',
    options: [
      { id: 'default', label: 'Default' },
      { id: 'fast', label: 'Fast' },
    ],
    defaultOption: 'default',
    actionLabel: 'Wiggle',
  },
};

function playTone(option) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(option.freq, now);
    osc.frequency.exponentialRampToValueAtTime(option.endFreq, now + option.dur);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + option.dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + option.dur + 0.02);
    osc.onended = () => ctx.close().catch(() => {});
  } catch {
    // Web Audio unavailable in headless or restricted context
  }
}

function getOriginY(opt) {
  if (opt === 'top') return -24;
  if (opt === 'bottom') return 26;
  return 0;
}

/**
 * Interactive web twin covering all 14 EmergeTools/Pow Effects:
 * glow, haptic, jump, ping, pulse, push-down, rise, shake, shine, smoke,
 * sound, spin, spray, and wiggle.
 */
export default function PowEffectTwin({ effectId = 'jump', platform = 'ios', dark = false }) {
  const meta = EFFECT_META[effectId] || EFFECT_META.jump;
  const Icon = meta.Icon;
  const reduced = useReducedMotion();
  const isIos = platform === 'ios';

  const [option, setOption] = useState(meta.defaultOption);
  const [continuousGlow, setContinuousGlow] = useState(effectId === 'glow');
  const [isPressed, setIsPressed] = useState(false);
  const [trigger, setTrigger] = useState(0);
  const [status, setStatus] = useState(meta.caption);
  const audioOptRef = useRef(SOUND_OPTIONS[0]);
  const targetRef = useRef(null);
  const shadowRef = useRef(null);
  const rafRef = useRef(0);
  const simRef = useRef({
    // Jump (JumpEffect.swift)
    jumpDisp: 0,
    jumpVel: 0,
    jumpBuffered: false,
    jumpHeight: 40,
    // Shake & Wiggle (ShakeEffect.swift / WiggleEffect.swift)
    shakeCount: 0,
    shakeDisp: 0,
    shakeInt: new PowSecondOrderDynamics(3, 0.85, -0.2, 0),
    // Spin (SpinEffect.swift)
    spinAngle: 0,
    spinTarget: 0,
    spinVel: 0,
  });

  const stopRaf = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
  }, []);

  useEffect(() => stopRaf, [stopRaf]);

  /**
   * Direct rAF port of EmergeTools/Pow's TimelineView simulations:
   *  - JumpEffect.swift: Spring(zeta: 1/3, stiffness: 100), hangtime slowdown, SquishOffset
   *  - ShakeEffect.swift: SecondOrderDynamics(f: 3, zeta: 0.85, r: -0.2), phaseLength 0.8/0.3
   *  - WiggleEffect.swift: SecondOrderDynamics(f: 3, zeta: 0.85, r: -0.2), Z rotation
   *  - SpinEffect.swift: Spring(zeta: 1/2, stiffness: 7), friction 0.99 above 240 deg/s
   */
  const runPhysics = useCallback((nextOpt) => {
    if (reduced) return;
    const isPhysics = effectId === 'jump' || effectId === 'shake' || effectId === 'wiggle' || effectId === 'spin';
    if (!isPhysics) return;

    const sim = simRef.current;
    if (effectId === 'jump') {
      const spring = new PowSpring(1 / 3, 100, 1);
      const height = nextOpt === 'low' ? 18 : nextOpt === 'high' ? 56 : 36;
      const peakT = spring.peakTime(0, 1);
      const peakH = spring.valueAt(0, 1, peakT) || 0.05;
      const initVel = -(height / peakH);
      sim.jumpHeight = height;
      if (sim.jumpDisp > -10) {
        sim.jumpVel = clamp(-2 * initVel, -initVel, 2 * initVel);
      } else if (sim.jumpVel < 0) {
        sim.jumpBuffered = true;
      }
    } else if (effectId === 'shake' || effectId === 'wiggle') {
      sim.shakeCount += 2;
      if (sim.shakeCount > 3) sim.shakeCount = 2 + (sim.shakeCount % 1);
    } else if (effectId === 'spin') {
      const isFast = nextOpt === 'fast';
      const initV = isFast ? 900 : 360;
      const maxV = isFast ? 1440 : 720;
      sim.spinVel = sim.spinVel <= 10 ? initV : sim.spinVel + initV;
      sim.spinVel = Math.min(sim.spinVel, maxV);
    }

    if (rafRef.current) return;
    let lastTs = performance.now();

    const tick = (now) => {
      const dt = Math.max(0.001, Math.min((now - lastTs) / 1000, 1 / 30));
      lastTs = now;
      const el = targetRef.current;
      let keepGoing = false;

      if (effectId === 'jump' && el) {
        const spring = new PowSpring(1 / 3, 100, 1);
        const speed = sim.jumpHeight > 32 ? 1 - 0.8 * clamp(0, -sim.jumpDisp / sim.jumpHeight, 1) : 1;
        const [nv, nvel] = spring.step(sim.jumpDisp, 0, sim.jumpVel, dt * speed);
        let finalVel = nvel;
        if (sim.jumpDisp < 0 && nv >= 0 && sim.jumpBuffered) {
          const peakT = spring.peakTime(0, 1);
          const peakH = spring.valueAt(0, 1, peakT) || 0.05;
          finalVel -= -(sim.jumpHeight / peakH);
          sim.jumpBuffered = false;
        }
        sim.jumpDisp = nv;
        sim.jumpVel = finalVel;
        // Exact SquishOffset geometry from JumpEffect.swift
        if (nv < 0) {
          el.style.transformOrigin = '50% 50%';
          el.style.transform = `translate3d(0, ${nv.toFixed(2)}px, 0)`;
        } else if (nv > 0) {
          const h = 78;
          const area = h * h;
          const newH = rubberClamp(h * 0.8, h - nv / 3, h);
          const newW = area / newH;
          el.style.transformOrigin = '50% 100%';
          el.style.transform = `scale(${(newW / h).toFixed(4)}, ${(newH / h).toFixed(4)})`;
        } else {
          el.style.transform = '';
        }
        if (shadowRef.current) {
          const s = clamp(0.42, 1 + nv / 110, 1.12);
          shadowRef.current.style.transform = `scaleX(${s.toFixed(3)})`;
          shadowRef.current.style.opacity = clamp(0.06, 0.24 + nv / 280, 0.28).toFixed(3);
        }
        if (Math.abs(nv) < 0.04 && Math.abs(finalVel) < 0.04) {
          sim.jumpDisp = 0;
          sim.jumpVel = 0;
          el.style.transform = '';
        } else {
          keepGoing = true;
        }
      } else if ((effectId === 'shake' || effectId === 'wiggle') && el) {
        const phaseLen = nextOpt === 'fast' ? 0.3 : 0.8;
        const target = 16 * Math.sin(2 * Math.PI * sim.shakeCount);
        sim.shakeDisp = sim.shakeInt.update(target, dt);
        if (!Number.isFinite(sim.shakeDisp)) sim.shakeDisp = 0;
        sim.shakeCount = clamp(0, sim.shakeCount - 2 * (dt / phaseLen), Infinity);
        if (effectId === 'shake') {
          el.style.transform = `perspective(468px) translate3d(${sim.shakeDisp.toFixed(2)}px, 0, 0) rotateY(${(sim.shakeDisp / 2).toFixed(2)}deg)`;
        } else {
          el.style.transform = `rotate(${(sim.shakeDisp / 2).toFixed(2)}deg)`;
        }
        if (Math.abs(sim.shakeDisp) > 0.05 || sim.shakeCount > 0) {
          keepGoing = true;
        } else {
          sim.shakeDisp = 0;
          el.style.transform = '';
        }
      } else if (effectId === 'spin' && el) {
        const spring = new PowSpring(0.5, 7, 1);
        let na;
        let nvel;
        if (Math.abs(sim.spinVel) > 240) {
          na = sim.spinAngle + sim.spinVel * dt;
          nvel = sim.spinVel * 0.99;
          sim.spinTarget = Math.ceil(sim.spinAngle / 360) * 360;
        } else {
          [na, nvel] = spring.step(sim.spinAngle, sim.spinTarget, sim.spinVel, dt);
        }
        sim.spinAngle = na;
        sim.spinVel = nvel;
        const axis = nextOpt === 'x' ? 'rotateX' : nextOpt === 'z' ? 'rotate' : 'rotateY';
        el.style.transform = `perspective(468px) ${axis}(${na.toFixed(2)}deg)`;
        if (Math.abs(na - sim.spinTarget) < 0.08 && Math.abs(nvel) < 0.15) {
          sim.spinAngle = sim.spinTarget;
          sim.spinVel = 0;
          el.style.transform = '';
        } else {
          keepGoing = true;
        }
      }

      if (keepGoing) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [effectId, reduced]);

  const fire = useCallback((nextOpt = option) => {
    setTrigger((t) => t + 1);
    runPhysics(nextOpt);
    if (effectId === 'sound') {
      const sound = SOUND_OPTIONS.find((s) => s.id === nextOpt) || SOUND_OPTIONS[0];
      audioOptRef.current = sound;
      playTone(sound);
      setStatus(`Played ${sound.label.toLowerCase()} cue`);
    } else if (effectId === 'haptic') {
      const h = HAPTIC_OPTIONS.find((item) => item.id === nextOpt) || HAPTIC_OPTIONS[0];
      setStatus(`${h.desc}: ${h.label}`);
    } else if (effectId === 'push-down') {
      setStatus(nextOpt === 'pressed' ? 'Condition active (0.92x scale)' : 'Condition idle');
    } else if (effectId === 'smoke') {
      setStatus(nextOpt === 'active' ? 'Smoke emitter running' : 'Smoke paused');
    } else {
      setStatus(`${meta.title} fired (${nextOpt})`);
    }
  }, [effectId, meta.title, option, runPhysics]);

  const selectOption = (nextId) => {
    setOption(nextId);
    fire(nextId);
  };

  const targetRadius = isIos ? 'rounded-[26px]' : 'rounded-[28px]';
  const glowRadiusPx = option === 'sm' ? 12 : option === 'lg' ? 32 : 20;
  const isSmokeOn = effectId === 'smoke' && option === 'active';
  const isPushHeld = effectId === 'push-down' && (isPressed || option === 'pressed');
  const usesDirectPhysics = effectId === 'jump' || effectId === 'shake' || effectId === 'wiggle' || effectId === 'spin';

  const getTargetAnimate = () => {
    if (usesDirectPhysics) return undefined;
    if (reduced) return { x: 0, y: 0, scale: isPushHeld ? 0.92 : 1, rotate: 0, rotateX: 0, rotateY: 0 };
    if (effectId === 'push-down') {
      return { scale: isPushHeld ? 0.89 : 1, y: isPushHeld ? 3 : 0 };
    }
    if (trigger === 0) return { x: 0, y: 0, scale: 1, rotate: 0, rotateX: 0, rotateY: 0 };
    if (effectId === 'haptic') {
      if (option === 'error') return { x: [0, -6, 6, -4, 0], scale: [1, 0.96, 1] };
      if (option === 'heavy') return { scale: [1, 0.86, 1.08, 1] };
      return { scale: [1, 0.92, 1.06, 1] };
    }
    return { scale: [1, 0.93, 1.06, 1] };
  };

  const ringCount = effectId === 'ping' ? Number(option) || 2 : option === 'double' ? 2 : 1;
  const originY = getOriginY(option);

  return (
    <PhoneFrame platform={platform} dark={dark} title={meta.title}>
      <div className="flex h-full flex-col justify-between px-3.5 pb-4 pt-1">
        {/* Stage */}
        <div
          className="relative flex flex-1 flex-col items-center justify-center overflow-hidden rounded-[22px] border px-3"
          style={{
            backgroundColor: 'var(--m-bg)',
            borderColor: 'var(--m-border)',
            perspective: 520,
          }}
        >
          {/* Ambient & triggered layers behind target */}
          <div className="relative flex h-44 w-full items-center justify-center">
            {/* Static silhouette cues so every card in the grid reads instantly */}
            {effectId === 'ping' && (
              <>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute h-[96px] w-[96px] border-2 opacity-30 ${targetRadius}`}
                  style={{ borderColor: 'var(--m-accent)' }}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute h-[126px] w-[126px] border opacity-15 ${targetRadius}`}
                  style={{ borderColor: 'var(--m-accent)' }}
                />
              </>
            )}

            {effectId === 'pulse' && (
              <>
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute h-[106px] w-[106px] opacity-20 ${targetRadius} ${option === 'stroke' ? 'border-2' : ''}`}
                  style={option === 'stroke' ? { borderColor: 'var(--m-accent)' } : { backgroundColor: 'var(--m-accent)' }}
                />
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute h-[136px] w-[136px] opacity-10 ${targetRadius} ${option === 'stroke' ? 'border-2' : ''}`}
                  style={option === 'stroke' ? { borderColor: 'var(--m-accent)' } : { backgroundColor: 'var(--m-accent)' }}
                />
              </>
            )}

            {(effectId === 'glow' && (continuousGlow || trigger > 0)) && (
              <motion.span
                key={`glow-${trigger}-${option}`}
                aria-hidden="true"
                initial={false}
                animate={
                  trigger > 0 && !reduced
                    ? { scale: [1, 1.45, continuousGlow ? 1.15 : 1], opacity: [0.55, 0.72, continuousGlow ? 0.38 : 0] }
                    : { scale: continuousGlow ? 1.12 : 0.9, opacity: continuousGlow ? 0.38 : 0 }
                }
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className={`pointer-events-none absolute h-[92px] w-[92px] ${targetRadius}`}
                style={{
                  backgroundColor: 'var(--m-accent)',
                  filter: `blur(${glowRadiusPx}px)`,
                }}
              />
            )}

            {effectId === 'jump' && (
              <span
                ref={shadowRef}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 h-2.5 w-16 rounded-full"
                style={{ backgroundColor: 'var(--m-text)', opacity: 0.2 }}
              />
            )}

            {effectId === 'shake' && (
              <>
                <span aria-hidden="true" className="pointer-events-none absolute left-10 h-10 w-0.5 rounded-full opacity-30" style={{ backgroundColor: 'var(--m-accent)' }} />
                <span aria-hidden="true" className="pointer-events-none absolute left-8 h-6 w-0.5 rounded-full opacity-18" style={{ backgroundColor: 'var(--m-accent)' }} />
                <span aria-hidden="true" className="pointer-events-none absolute right-10 h-10 w-0.5 rounded-full opacity-30" style={{ backgroundColor: 'var(--m-accent)' }} />
                <span aria-hidden="true" className="pointer-events-none absolute right-8 h-6 w-0.5 rounded-full opacity-18" style={{ backgroundColor: 'var(--m-accent)' }} />
              </>
            )}

            {effectId === 'sound' && (
              <>
                <span aria-hidden="true" className="pointer-events-none absolute left-11 h-8 w-1 rounded-full opacity-25" style={{ backgroundColor: 'var(--m-accent)' }} />
                <span aria-hidden="true" className="pointer-events-none absolute right-11 h-8 w-1 rounded-full opacity-25" style={{ backgroundColor: 'var(--m-accent)' }} />
                <span aria-hidden="true" className="pointer-events-none absolute left-8 h-12 w-1 rounded-full opacity-15" style={{ backgroundColor: 'var(--m-accent)' }} />
                <span aria-hidden="true" className="pointer-events-none absolute right-8 h-12 w-1 rounded-full opacity-15" style={{ backgroundColor: 'var(--m-accent)' }} />
              </>
            )}

            {effectId === 'spray' && trigger === 0 && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {SPRAY_PARTICLES.slice(0, 6).map((p) => (
                  <Heart
                    key={p.id}
                    className="absolute"
                    style={{
                      width: 10,
                      height: 10,
                      color: 'var(--m-accent)',
                      opacity: 0.45,
                      transform: `translate(${p.dx * 0.72}px, ${p.dy * 0.72 + originY}px) rotate(${p.rot}deg)`,
                      fill: 'var(--m-accent)',
                    }}
                  />
                ))}
              </div>
            )}

            {effectId === 'rise' && trigger === 0 && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {RISE_PARTICLES.map((p, i) => (
                  <Sparkles
                    key={p.id}
                    className="absolute"
                    style={{
                      width: 11,
                      height: 11,
                      color: 'var(--m-accent)',
                      opacity: 0.52 - i * 0.08,
                      transform: `translate(${p.dx}px, ${-34 - i * 11 + originY * 0.4}px)`,
                    }}
                  />
                ))}
              </div>
            )}

            {isSmokeOn && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {SMOKE_PUFFS.map((p, idx) => (
                  <motion.img
                    key={p.id}
                    src={idx % 2 === 0 ? '/mobile-data/assets/pow/anvil_smoke_gray.png' : '/mobile-data/assets/pow/anvil_smoke_white.png'}
                    alt=""
                    initial={{ y: -14, x: p.dx * 0.4, scale: 0.5, opacity: 0.5 }}
                    animate={
                      reduced
                        ? { y: p.dy, x: p.dx, scale: 0.9, opacity: 0.28 }
                        : {
                            y: [-10, p.dy - 18],
                            x: [p.dx * 0.3, p.dx * 1.15],
                            scale: [0.45, 1.3],
                            rotate: [idx * 20, idx * 20 + 65],
                            opacity: [0.55, 0],
                          }
                    }
                    transition={{
                      duration: 1.9,
                      repeat: Infinity,
                      delay: p.delay,
                      ease: 'easeOut',
                    }}
                    className="pointer-events-none absolute object-contain"
                    style={{ width: p.size + 18, height: p.size + 18 }}
                  />
                ))}
              </div>
            )}

            <AnimatePresence>
              {trigger > 0 && (effectId === 'ping' || effectId === 'pulse') && !reduced && (
                Array.from({ length: ringCount }).map((_, idx) => (
                  <motion.span
                    key={`wave-${trigger}-${idx}`}
                    aria-hidden="true"
                    initial={{ scale: 0.9, opacity: 0.68 }}
                    animate={{ scale: 2.15, opacity: 0 }}
                    transition={{ duration: 0.72, delay: idx * 0.14, ease: 'easeOut' }}
                    className={`pointer-events-none absolute h-[76px] w-[76px] ${targetRadius} ${
                      effectId === 'ping' || option === 'stroke' ? 'border-2' : ''
                    }`}
                    style={
                      effectId === 'ping' || option === 'stroke'
                        ? { borderColor: 'var(--m-accent)' }
                        : { backgroundColor: 'var(--m-accent)' }
                    }
                  />
                ))
              )}

              {trigger > 0 && effectId === 'spray' && !reduced && (
                <div key={`spray-${trigger}`} className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  {SPRAY_PARTICLES.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ x: 0, y: originY, scale: 1, opacity: 1, rotate: 0 }}
                      animate={{ x: p.dx, y: p.dy + originY, scale: 0.2, opacity: 0, rotate: p.rot }}
                      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute"
                    >
                      <Heart
                        style={{
                          width: p.size + 4,
                          height: p.size + 4,
                          color: 'var(--m-accent)',
                          fill: 'var(--m-accent)',
                        }}
                      />
                    </motion.span>
                  ))}
                </div>
              )}

              {trigger > 0 && effectId === 'rise' && !reduced && (
                <div key={`rise-${trigger}`} className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  {RISE_PARTICLES.map((p) => (
                    <motion.span
                      key={p.id}
                      initial={{ x: p.dx * 0.5, y: originY, scale: 0.8, opacity: 0.95 }}
                      animate={{ x: [p.dx * 0.5, p.dx + p.drift, p.dx - p.drift * 0.5], y: originY - 86, scale: 1.1, opacity: 0 }}
                      transition={{ duration: 1.15, delay: p.delay, ease: 'easeOut' }}
                      className="absolute"
                    >
                      <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--m-accent)' }} />
                    </motion.span>
                  ))}
                </div>
              )}

              {trigger > 0 && effectId === 'haptic' && !reduced && (
                <motion.span
                  key={`hap-${trigger}`}
                  aria-hidden="true"
                  initial={{ scale: 0.92, opacity: 0.6 }}
                  animate={{ scale: 1.75, opacity: 0 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className={`pointer-events-none absolute h-[76px] w-[76px] border-2 ${targetRadius}`}
                  style={{ borderColor: 'var(--m-accent)' }}
                />
              )}
            </AnimatePresence>

            {/* Primary interactive target */}
            <motion.button
              ref={targetRef}
              key={usesDirectPhysics ? `target-${effectId}` : `target-${effectId}-${trigger}`}
              type="button"
              onClick={() => fire()}
              onPointerDown={() => effectId === 'push-down' && setIsPressed(true)}
              onPointerUp={() => effectId === 'push-down' && setIsPressed(false)}
              onPointerLeave={() => effectId === 'push-down' && setIsPressed(false)}
              initial={false}
              animate={getTargetAnimate()}
              whileTap={usesDirectPhysics ? undefined : { scale: effectId === 'push-down' ? 0.88 : 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              aria-label={`Trigger ${meta.title} effect`}
              className={`relative z-10 flex h-[78px] w-[78px] cursor-pointer items-center justify-center overflow-hidden border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m-accent)] ${targetRadius}`}
              style={{
                backgroundColor: 'var(--m-accent-fill)',
                borderColor: 'var(--m-accent-fill)',
                color: 'var(--neutral-0)',
                boxShadow: isPushHeld ? 'none' : 'var(--shadow-md)',
                transformStyle: 'preserve-3d',
              }}
            >
              <Icon className="relative z-10 h-7 w-7" strokeWidth={2} aria-hidden="true" />

              {/* Specular streak for Shine */}
              {effectId === 'shine' && (
                <motion.span
                  key={`shine-${trigger}-${option}`}
                  aria-hidden="true"
                  initial={{ x: trigger === 0 ? '-10%' : '-140%', opacity: trigger === 0 ? 0.75 : 0.95 }}
                  animate={trigger > 0 && !reduced ? { x: '160%', opacity: 0.95 } : { x: '-8%', opacity: 0.75 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute -inset-y-8 w-8"
                  style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.68), transparent)',
                    transform: `rotate(${option === '0' ? 0 : option === '90' ? 90 : 28}deg)`,
                  }}
                />
              )}
            </motion.button>
          </div>

          <p className="mt-2 max-w-[200px] truncate text-center text-[11px] font-semibold text-[var(--m-muted)]">
            {status}
          </p>

          {meta.hasToggle && (
            <button
              type="button"
              onClick={() => setContinuousGlow((g) => !g)}
              aria-pressed={continuousGlow}
              className="mt-2 cursor-pointer rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--m-accent)]"
              style={{
                backgroundColor: continuousGlow ? 'var(--m-accent-fill)' : 'var(--m-surface)',
                borderColor: continuousGlow ? 'var(--m-accent-fill)' : 'var(--m-border)',
                color: continuousGlow ? 'var(--neutral-0)' : 'var(--m-text)',
              }}
            >
              {continuousGlow ? 'Ambient on' : 'Ambient off'}
            </button>
          )}
        </div>

        {/* Bottom parameter controls + trigger */}
        <div className="mt-3 flex flex-col gap-2">
          <div className="flex flex-wrap justify-center gap-1">
            {meta.options.slice(0, effectId === 'haptic' ? 4 : 4).map((opt) => {
              const selected = option === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => selectOption(opt.id)}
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

          <button
            type="button"
            onClick={() => {
              if (effectId === 'push-down') {
                const next = option === 'pressed' ? 'released' : 'pressed';
                setOption(next);
                fire(next);
              } else if (effectId === 'smoke') {
                const next = option === 'active' ? 'idle' : 'active';
                setOption(next);
                fire(next);
              } else {
                fire();
              }
            }}
            className={`w-full cursor-pointer border py-2 text-[12px] font-semibold transition-transform active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--m-accent)] ${
              isIos ? 'rounded-2xl' : 'rounded-full'
            }`}
            style={{
              backgroundColor: 'var(--m-accent-fill)',
              borderColor: 'var(--m-accent-fill)',
              color: 'var(--neutral-0)',
            }}
          >
            {meta.actionLabel}
          </button>
        </div>
      </div>
    </PhoneFrame>
  );
}
