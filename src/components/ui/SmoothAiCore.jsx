import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';

export const AI_STATE_MOTION = {
  done: {
    accent: 'success',
    glow: 0.7,
    hueRotate: 0,
    intensity: 0.4,
    motif: 'ping',
    pulseSeconds: 0.65,
    reactivity: 0,
    saturation: 1,
    scale: 1.1,
    speed: 0.8,
    tumble: 0.02,
    turbulence: 0.08,
  },
  error: {
    accent: 'danger',
    glow: 0.25,
    hueRotate: 0,
    intensity: 0.5,
    motif: 'fault',
    pulseSeconds: 0.9,
    reactivity: 0,
    saturation: 0.3,
    scale: 0.96,
    speed: 1,
    tumble: 0,
    turbulence: 0.55,
  },
  idle: {
    accent: null,
    glow: 0.15,
    hueRotate: 0,
    intensity: 0.3,
    motif: 'breathe',
    pulseSeconds: 4.5,
    reactivity: 0,
    saturation: 0.75,
    scale: 0.94,
    speed: 0.6,
    tumble: 0.012,
    turbulence: 0.14,
  },
  listening: {
    accent: null,
    glow: 0.6,
    hueRotate: 0,
    intensity: 0.75,
    motif: 'receive',
    pulseSeconds: 1.6,
    reactivity: 1,
    saturation: 1.05,
    scale: 1.06,
    speed: 1,
    tumble: 0.03,
    turbulence: 0.42,
  },
  streaming: {
    accent: null,
    glow: 0.45,
    hueRotate: -10,
    intensity: 0.6,
    motif: 'pulse',
    pulseSeconds: 1.25,
    reactivity: 0.6,
    saturation: 1,
    scale: 1.02,
    speed: 1.4,
    tumble: 0.06,
    turbulence: 0.5,
  },
  thinking: {
    accent: null,
    glow: 0.35,
    hueRotate: 18,
    intensity: 1,
    motif: 'scan',
    pulseSeconds: 1.1,
    reactivity: 0.15,
    saturation: 1,
    scale: 1,
    speed: 2.4,
    tumble: 0.14,
    turbulence: 0.95,
  },
};

export const AI_ACCENT_COLORS = {
  danger: 'var(--text-primary)',
  success: 'var(--component-accent)',
};

export const getAIStateAccentColor = (state, fallback) => {
  const accent = AI_STATE_MOTION[state ?? 'idle']?.accent;
  return accent ? AI_ACCENT_COLORS[accent] : fallback;
};

export const getAIStateMotion = (state) =>
  AI_STATE_MOTION[state ?? 'idle'] ?? AI_STATE_MOTION.idle;

const isMotionValue = (value) =>
  typeof value === 'object' && value !== null && 'get' in value;

export const useAmplitudeValue = (amplitude) => {
  const fallback = useMotionValue(0);
  const numeric = typeof amplitude === 'number' ? amplitude : null;

  useEffect(() => {
    if (numeric !== null) {
      fallback.set(numeric);
    }
  }, [numeric, fallback]);

  return isMotionValue(amplitude) ? amplitude : fallback;
};

export const useSimulatedAmplitude = (state = 'idle') => {
  const amplitude = useMotionValue(0);
  const motionPreset = getAIStateMotion(state);

  useAnimationFrame((time) => {
    const t = time / 1000;
    const envelope =
      0.5 +
      0.3 * Math.sin(t * 2.1 * motionPreset.speed) +
      0.14 * Math.sin(t * 5.3 * motionPreset.speed + 1.7) +
      0.06 * Math.sin(t * 11.7 * motionPreset.speed + 0.4);

    amplitude.set(Math.min(1, Math.max(0, envelope * motionPreset.intensity)));
  });

  return amplitude;
};

export const useAudioAmplitude = (options = {}) => {
  const { autoStart = false, smoothing = 0.55, fftSize = 512 } = options;
  const amplitude = useMotionValue(0);
  const [status, setStatus] = useState('idle');
  const contextRef = useRef(null);
  const streamRef = useRef(null);
  const analyserRef = useRef(null);
  const bufferRef = useRef(null);

  const stop = useCallback(() => {
    for (const track of streamRef.current?.getTracks() ?? []) {
      track.stop();
    }
    streamRef.current = null;
    analyserRef.current = null;
    bufferRef.current = null;
    contextRef.current?.close();
    contextRef.current = null;
    amplitude.set(0);
    setStatus('idle');
  }, [amplitude]);

  const start = useCallback(async () => {
    if (analyserRef.current) return;
    const AudioContextCtor =
      typeof window === 'undefined'
        ? undefined
        : window.AudioContext ?? window.webkitAudioContext;

    if (!(AudioContextCtor && navigator.mediaDevices?.getUserMedia)) {
      setStatus('unsupported');
      return;
    }

    setStatus('requesting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const context = new AudioContextCtor();
      const analyser = context.createAnalyser();
      analyser.fftSize = fftSize;
      context.createMediaStreamSource(stream).connect(analyser);
      streamRef.current = stream;
      contextRef.current = context;
      analyserRef.current = analyser;
      bufferRef.current = new Float32Array(analyser.fftSize);
      setStatus('active');
    } catch {
      setStatus('denied');
    }
  }, [fftSize]);

  useEffect(() => {
    if (autoStart) start();
    return stop;
  }, [autoStart, start, stop]);

  useAnimationFrame(() => {
    const analyser = analyserRef.current;
    const buffer = bufferRef.current;
    if (!(analyser && buffer)) return;
    analyser.getFloatTimeDomainData(buffer);
    let sumOfSquares = 0;
    for (const sample of buffer) {
      sumOfSquares += sample * sample;
    }
    const rms = Math.sqrt(sumOfSquares / buffer.length);
    const target = Math.min(1, rms * 3.2);
    const previous = amplitude.get();
    const factor = target > previous ? smoothing * 0.35 : smoothing;
    amplitude.set(previous + (target - previous) * (1 - factor));
  });

  return { amplitude, start, status, stop };
};

/**
 * SmoothAiCore — shared AI state motion contract, hooks, and compact state ring indicator.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiCore({ state = 'idle', className = '' }) {
  const reduced = Boolean(useReducedMotion());
  const preset = getAIStateMotion(state);

  return (
    <div
      className={`inline-flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 ${className}`}
    >
      <motion.span
        animate={
          reduced
            ? { scale: 1 }
            : { scale: [preset.scale * 0.96, preset.scale, preset.scale * 0.96] }
        }
        className="size-3 rounded-full"
        style={{
          backgroundColor:
            state === 'done' || state === 'listening'
              ? 'var(--component-accent)'
              : 'var(--text-primary)',
        }}
        transition={
          reduced
            ? { duration: 0 }
            : {
                duration: preset.pulseSeconds,
                repeat: Number.POSITIVE_INFINITY,
                ease: 'easeInOut',
              }
        }
      />
      <div className="flex flex-col">
        <span className="text-xs font-semibold text-[var(--text-primary)] capitalize">
          {state}
        </span>
        <span className="font-mono text-[11px] text-[var(--text-secondary)]">
          motif: {preset.motif} · speed: {preset.speed}x
        </span>
      </div>
    </div>
  );
}
