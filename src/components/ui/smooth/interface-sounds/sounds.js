const SOUND_CUES = [
  "press",
  "select",
  "toggle-on",
  "toggle-off",
  "navigate",
  "success",
  "error",
  "drop",
  "drag",
  "slide",
  "notification",
  "progress"
];
const SOUND_VARIATION_RATES = [0.96, 1, 1.04];
function pickSoundVariation(count, previous) {
  if (count < 2) {
    return 0;
  }
  if (previous === void 0 || previous < 0 || previous >= count) {
    return Math.floor(Math.random() * count);
  }
  const index = Math.floor(Math.random() * (count - 1));
  return index < previous ? index : index + 1;
}
const SOUND_COLLECTIONS = {
  arcade: {
    description: "Short pitched ticks and playful retro accents.",
    name: "Arcade"
  },
  glass: {
    description: "Clear, airy signals with a soft crystalline tail.",
    name: "Glass"
  },
  studio: {
    description: "Muted felt clicks and warm, rounded feedback.",
    name: "Studio"
  }
};
const SOUND_DETAILS = {
  drag: { category: "Movement", name: "Drag" },
  drop: { category: "Movement", name: "Drop" },
  error: { category: "Feedback", name: "Error" },
  navigate: { category: "Navigation", name: "Navigate" },
  notification: { category: "Feedback", name: "Notification" },
  press: { category: "Actions", name: "Press" },
  progress: { category: "Feedback", name: "Progress" },
  select: { category: "Selection", name: "Select" },
  slide: { category: "Movement", name: "Slide" },
  success: { category: "Feedback", name: "Success" },
  "toggle-off": { category: "Selection", name: "Toggle off" },
  "toggle-on": { category: "Selection", name: "Toggle on" }
};
const notes = {
  drag: [[175, 340, 0, 0.075, 0.14]],
  drop: [
    [210, 78, 0, 0.081, 0.24],
    [410, 195, 0.024, 0.049, 0.07]
  ],
  error: [
    [270, 245, 0, 0.091, 0.19],
    [205, 169, 0.071, 0.105, 0.14]
  ],
  navigate: [
    [300, 540, 0, 0.072, 0.14],
    [550, 610, 0.049, 0.046, 0.08]
  ],
  notification: [
    [520, 525, 0, 0.13, 0.15],
    [790, 785, 0.05, 0.16, 0.09]
  ],
  press: [[420, 230, 0, 0.045, 0.22]],
  progress: [[390, 590, 0, 0.075, 0.12]],
  select: [
    [550, 690, 0, 0.048, 0.19],
    [850, 795, 0.021, 0.037, 0.09]
  ],
  slide: [[245, 410, 0, 0.13, 0.12]],
  success: [
    [480, 480, 0, 0.084, 0.18],
    [610, 610, 0.055, 0.09, 0.16],
    [820, 820, 0.103, 0.114, 0.14]
  ],
  "toggle-off": [
    [610, 520, 0, 0.05, 0.15],
    [380, 280, 0.034, 0.064, 0.15]
  ],
  "toggle-on": [
    [400, 535, 0, 0.05, 0.16],
    [660, 840, 0.034, 0.068, 0.14]
  ]
};
const tones = {
  arcade: {
    overtone: 0.13,
    pitch: 1.04,
    surface: 0,
    tail: 0.89,
    wave: "triangle"
  },
  glass: {
    overtone: 0.24,
    pitch: 1.32,
    surface: 0.02,
    tail: 1.33,
    wave: "sine"
  },
  studio: { overtone: 0, pitch: 0.78, surface: 0.15, tail: 0.96, wave: "sine" }
};
function isSoundCue(value) {
  return SOUND_CUES.some((cue) => cue === value);
}
function tone(context, target, at, note, voice, partial = 1) {
  const [from, to, start, length, level] = note;
  const time = at + start;
  const end = time + length * voice.tail;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = voice.wave;
  oscillator.frequency.setValueAtTime(from * voice.pitch * partial, time);
  oscillator.frequency.exponentialRampToValueAtTime(
    to * voice.pitch * partial,
    end
  );
  gain.gain.setValueAtTime(1e-4, time);
  gain.gain.exponentialRampToValueAtTime(
    level * (partial === 1 ? 1 : voice.overtone),
    time + 5e-3
  );
  gain.gain.exponentialRampToValueAtTime(1e-4, end);
  oscillator.connect(gain).connect(target);
  oscillator.start(time);
  oscillator.stop(end + 2e-3);
  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };
}
function attack(context, target, at, level) {
  const length = Math.round(context.sampleRate * 0.025);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const pixels = buffer.getChannelData(0);
  let seed = 1649;
  for (let i = 0; i < length; i += 1) {
    seed = seed * 16807 % 2147483647;
    pixels[i] = (2 * (seed / 2147483647) - 1) * (1 - i / length) ** 3;
  }
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.value = 1400;
  gain.gain.value = level;
  source.connect(filter).connect(gain).connect(target);
  source.start(at);
  source.onended = () => {
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
  };
}
function schedule(context, target, collection, cue, at, rate = 1) {
  const base = tones[collection];
  const voice = { ...base, pitch: base.pitch * rate };
  for (const [from, to, start, length, level] of notes[cue]) {
    const note = [from, to, start / rate, length / rate, level];
    tone(context, target, at, note, voice);
    if (voice.overtone) {
      tone(context, target, at, note, voice, collection === "glass" ? 2.63 : 2);
    }
  }
  if (voice.surface) {
    attack(context, target, at, voice.surface);
  }
}
function createSoundPlayer() {
  let context;
  let output;
  let last = Number.NEGATIVE_INFINITY;
  const previous = /* @__PURE__ */ new Map();
  return {
    dispose() {
      output?.disconnect();
      output = void 0;
      context?.close().catch(() => void 0);
      context = void 0;
      last = Number.NEGATIVE_INFINITY;
    },
    play(collection, cue, volume = 0.55, take) {
      if (typeof AudioContext === "undefined" || volume <= 0) {
        return;
      }
      const time = performance.now();
      if (time - last < 65) {
        return;
      }
      try {
        context ??= new AudioContext();
        if (!output) {
          output = context.createGain();
          output.connect(context.destination);
        }
        if (context.state === "suspended") {
          context.resume().catch(() => void 0);
        }
        output.gain.value = Math.min(1, volume);
        const key = `${collection}/${cue}`;
        const next = take ?? pickSoundVariation(SOUND_VARIATION_RATES.length, previous.get(key));
        previous.set(key, next);
        schedule(
          context,
          output,
          collection,
          cue,
          context.currentTime + 8e-3,
          SOUND_VARIATION_RATES[next]
        );
        last = time;
      } catch {
      }
    },
    stop() {
      output?.disconnect();
      output = void 0;
    }
  };
}
async function renderSoundWav(collection, cue, volume = 0.55, take = 1) {
  const sampleRate = 44100;
  const rate = SOUND_VARIATION_RATES[take] ?? 1;
  const context = new OfflineAudioContext(
    1,
    Math.ceil(sampleRate * 0.36 / rate),
    sampleRate
  );
  const gain = context.createGain();
  gain.gain.value = Math.max(0, Math.min(1, volume));
  gain.connect(context.destination);
  schedule(context, gain, collection, cue, 8e-3, rate);
  const samples = (await context.startRendering()).getChannelData(0);
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);
  view.setUint32(0, 1380533830);
  view.setUint32(4, buffer.byteLength - 8, true);
  view.setUint32(8, 1463899717);
  view.setUint32(12, 1718449184);
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  view.setUint32(36, 1684108385);
  view.setUint32(40, samples.length * 2, true);
  for (const [i, sample] of samples.entries()) {
    view.setInt16(
      44 + i * 2,
      Math.round(Math.max(-1, Math.min(1, sample)) * 32767),
      true
    );
  }
  return new Blob([buffer], { type: "audio/wav" });
}
export {
  SOUND_COLLECTIONS,
  SOUND_CUES,
  SOUND_DETAILS,
  SOUND_VARIATION_RATES,
  createSoundPlayer,
  isSoundCue,
  pickSoundVariation,
  renderSoundWav
};
