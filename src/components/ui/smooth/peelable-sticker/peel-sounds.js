let noise = null;
const noiseFor = (context) => {
  if (noise?.sampleRate === context.sampleRate) {
    return noise;
  }
  const length = context.sampleRate * 2;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  noise = buffer;
  return buffer;
};
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const grain = ({ context, master }, {
  at,
  duration,
  frequency,
  gain,
  q,
  type = "bandpass"
}) => {
  const source = context.createBufferSource();
  source.buffer = noiseFor(context);
  const filter = context.createBiquadFilter();
  filter.type = type;
  filter.frequency.value = frequency;
  filter.Q.value = q;
  const amp = context.createGain();
  amp.gain.setValueAtTime(0, at);
  amp.gain.linearRampToValueAtTime(gain, at + 5e-4);
  amp.gain.exponentialRampToValueAtTime(1e-4, at + duration);
  source.connect(filter).connect(amp).connect(master);
  source.start(at, Math.random() * 1.8, duration + 0.01);
};
function createPeelSounds(synthOutput) {
  const playPeelStart = () => {
    const out = synthOutput();
    if (!out) {
      return;
    }
    const now = out.context.currentTime;
    const count = 3 + Math.floor(Math.random() * 4);
    for (let i = 0; i < count; i++) {
      grain(out, {
        at: now + i * (3e-3 + Math.random() * 7e-3),
        duration: 8e-3 + Math.random() * 0.012,
        frequency: 2400 * (0.6 + Math.random() * 0.9),
        gain: 0.2 + Math.random() * 0.3,
        q: 1.3
      });
    }
  };
  const startRasp = () => {
    const out = synthOutput();
    if (!out) {
      return null;
    }
    const { context, master } = out;
    const source = context.createBufferSource();
    source.buffer = noiseFor(context);
    source.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 0.9;
    filter.frequency.value = 1100;
    const amp = context.createGain();
    amp.gain.value = 0;
    source.connect(filter).connect(amp).connect(master);
    source.start();
    return {
      stop: () => {
        const now = context.currentTime;
        amp.gain.setTargetAtTime(0, now, 0.03);
        source.stop(now + 0.2);
      },
      update: (speed) => {
        const now = context.currentTime;
        filter.frequency.setTargetAtTime(
          1300 * (0.8 + clamp(speed / 1500, 0, 0.6)),
          now,
          0.02
        );
        amp.gain.setTargetAtTime(clamp(speed / 900, 0, 1) * 0.3, now, 0.025);
      }
    };
  };
  const playStick = (strength = 1) => {
    const out = synthOutput();
    if (!out) {
      return;
    }
    const { context, master } = out;
    const at = context.currentTime + 1e-3;
    const level = clamp(strength, 0.2, 1.2);
    grain(out, {
      at,
      duration: 0.018,
      frequency: 3400,
      gain: 0.4 * level,
      q: 0.7,
      type: "lowpass"
    });
    const thump = context.createOscillator();
    thump.frequency.setValueAtTime(150, at);
    thump.frequency.exponentialRampToValueAtTime(90, at + 0.03);
    const amp = context.createGain();
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(0.45 * level, at + 2e-3);
    amp.gain.exponentialRampToValueAtTime(1e-4, at + 0.08);
    thump.connect(amp).connect(master);
    thump.start(at);
    thump.stop(at + 0.12);
  };
  const playFlip = () => {
    const out = synthOutput();
    if (!out) {
      return;
    }
    const now = out.context.currentTime + 1e-3;
    grain(out, {
      at: now,
      duration: 0.09,
      frequency: 1400,
      gain: 0.22,
      q: 0.7,
      type: "lowpass"
    });
    grain(out, {
      at: now + 0.01,
      duration: 0.05,
      frequency: 3600,
      gain: 0.06,
      q: 1.1
    });
  };
  const playPop = () => {
    const out = synthOutput();
    if (!out) {
      return;
    }
    const now = out.context.currentTime;
    for (let i = 0; i < 6; i++) {
      grain(out, {
        at: now + i * (2e-3 + Math.random() * 5e-3),
        duration: 6e-3 + Math.random() * 0.01,
        frequency: 2600 * (0.6 + Math.random() * 0.9),
        gain: 0.25 + Math.random() * 0.3,
        q: 1.3
      });
    }
    grain(out, {
      at: now + 4e-3,
      duration: 0.03,
      frequency: 1800,
      gain: 0.5,
      q: 1.4
    });
  };
  const playWhoosh = (level = 0.7, duration = 0.22) => {
    const out = synthOutput();
    if (!out) {
      return;
    }
    const { context, master } = out;
    const now = context.currentTime;
    const source = context.createBufferSource();
    source.buffer = noiseFor(context);
    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 0.8;
    filter.frequency.setValueAtTime(500, now);
    filter.frequency.exponentialRampToValueAtTime(1800, now + duration * 0.5);
    filter.frequency.exponentialRampToValueAtTime(700, now + duration);
    const amp = context.createGain();
    amp.gain.setValueAtTime(0, now);
    amp.gain.linearRampToValueAtTime(0.09 * level, now + duration * 0.35);
    amp.gain.exponentialRampToValueAtTime(1e-4, now + duration);
    source.connect(filter).connect(amp).connect(master);
    source.start(now, Math.random(), duration + 0.02);
  };
  const playTear = (length) => {
    const out = synthOutput();
    if (!out) {
      return;
    }
    const now = out.context.currentTime;
    const duration = clamp(length / 700, 0.07, 0.3);
    const count = Math.round(duration * 240);
    for (let i = 0; i < count; i++) {
      const t = i / count;
      grain(out, {
        at: now + duration * t + Math.random() * 3e-3,
        duration: 4e-3 + Math.random() * 0.01,
        frequency: 2400 * (0.35 + Math.random() * 0.9),
        gain: (0.3 + Math.random() * 0.6) * 0.5 * (1 - t * 0.45),
        q: 0.8 + Math.random() * 1.6
      });
    }
    grain(out, {
      at: now,
      duration: duration * 1.1,
      frequency: 1100,
      gain: 0.16,
      q: 0.6
    });
  };
  return {
    playFlip,
    playPeelStart,
    playPop,
    playStick,
    playTear,
    playWhoosh,
    startRasp
  };
}
export {
  createPeelSounds,
  grain,
  noiseFor
};
