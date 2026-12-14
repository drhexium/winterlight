// Traditional melodies, arranged for a winter chamber ensemble.
// Durations use eighth notes. Lowercase pitches are in the next octave.
const songs = [
  [
    76,
    6,
    [
      'C G3 A G2',
      'CE E6',
      'C6 G3 A G2',
      'A E6',
      'G d4 d2',
      'GB B6',
      'C c4 c2',
      'CE G6',
      'F A4 A2',
      'FA c3 B A2',
      'CG G3 A G2',
      'CE E6',
      'F6 A4 A2',
      'F c3 B A2',
      'C G3 A G2',
      'A E6',
      'D d4 d2',
      'G7 f3 d B2',
      'C c6',
      'CE e6',
      'CG c2 G2 E2',
      'G7 G3 F D2',
      'C C6',
      'C -6',
    ],
  ],
  [
    104,
    8,
    [
      'C G3 F E2 D2',
      'CE C2 D2 E2 C2',
      'D D E F D E3 D',
      'G7 C2 B,2 C4',
      'C G3 F E2 D2',
      'A C2 D2 E2 C2',
      'F6 D E F D E3 D',
      'G7 C2 B,2 C4',
      'G D3 E F2 D2',
      'CE E3 F G2 D2',
      'D E F G2 A B c2',
      'G B2 A2 G4',
      'C G3 F E2 D2',
      'CE C2 D2 E2 C2',
      'F A A A A G3 F',
      'C E2 D2 C4',
    ],
  ],
  [
    96,
    6,
    [
      'G -4 G,2',
      'C C2 C D C B,',
      'F A,2 A,2 A,2',
      'D D2 D E D C',
      'G B,2 G,2 G,2',
      'E E2 E F E D',
      'A C2 A,2 G, G,',
      'G7 A,2 D2 B,2',
      'C C4 G,2',
      'C C2 C2 C2',
      'G B,4 B,2',
      'A C2 B,2 A,2',
      'G G,4 G,2',
      'CE E2 D2 C2',
      'F G2 G,2 G, G,',
      'G7 A,2 D2 B,2',
      'C C6',
      'C -6',
    ],
  ],
];
// Chord voicings ordered for the harp. The first note is the cello line.
// Slash chords let the bass move by step under repeated phrases.
const voicings = {
  C: [36, 48, 55, 60, 64, 67, 72],
  C6: [36, 48, 55, 57, 64, 67, 72],
  CE: [40, 48, 55, 60, 64, 67, 72],
  CG: [43, 48, 55, 60, 64, 67, 72],
  G: [43, 50, 55, 59, 62, 67, 71],
  G7: [43, 50, 55, 59, 65, 67, 74],
  GB: [35, 50, 55, 59, 62, 67, 71],
  F: [41, 48, 53, 57, 60, 65, 69],
  FA: [45, 48, 53, 57, 60, 65, 69],
  F6: [41, 48, 53, 57, 62, 65, 69],
  A: [45, 52, 55, 60, 64, 69, 72],
  D: [38, 50, 53, 57, 62, 65, 69],
  E: [40, 47, 55, 59, 64, 67, 71],
};

// Each movement has its own key, phrase shapes and accompaniment.
const keys = [3, 0, 5];
const score = [];
const starts = [];
let duration = 0.22;
function note(at, voice, pitch, length, level) {
  score.push({ at, voice, pitch, length, level });
}
for (const [movement, [tempo, meter, bars]] of songs.entries()) {
  const shift = keys[movement];
  starts.push(duration);
  for (const [bar, text] of bars.entries()) {
    const last = bars.length - 1 - bar;
    const [symbol, ...melody] = text.split(' ');
    const chord = voicings[symbol].map((p) => p + shift);
    const cadence = movement === 1 && (bar === 3 || bar === 7);
    const tonic = voicings.C.map((p) => p + shift);
    const beat =
      (30 / tempo) *
      (1 +
        0.018 * Math.sin(bar * 1.6) +
        (last < 3 ? 0.065 * (3 - last) : bar % 4 === 3 ? 0.035 : 0));
    const span = beat * meter;
    const phrase = 0.83 + 0.17 * Math.sin((Math.PI * ((bar % 4) + 0.5)) / 4);
    const swell =
      (movement === 1 ? 1.26 : 1) *
      phrase *
      (0.78 + 0.23 * Math.sin((Math.PI * bar) / bars.length));
    const at = duration;
    const play = (offset, voice, pitch, count, gain) =>
      note(at + offset * beat, voice, pitch, count * beat, gain * swell);
    // Bass & divided strings swell through each phrase. The central movement
    // uses short bowed upbeats instead of a continuous pad.
    if (last > 0) {
      play(0, 'cello', chord[0], movement === 1 ? 3.5 : meter * 0.97, 0.114);
      if (movement === 1) {
        play(4, 'cello', cadence ? tonic[0] : chord[1], 2.65, 0.085);
        for (const count of [2, 6]) {
          const bow = cadence && count === 6 ? tonic : chord;
          play(count, 'viola', bow[2], 1.22, 0.056);
          play(count + 0.035, 'violin', bow[3], 1.18, 0.05);
        }
      } else {
        play(0.04, 'viola', chord[2], meter - 0.12, 0.063);
        play(0.12, 'violin', chord[3], meter - 0.1, 0.047);
        if (bar >= 4) play(0.17, 'viola', chord[4], meter - 0.3, 0.034);
      }
    }
    const pattern =
      last === 0
        ? [1, 2, 3, 4, 5, 6]
        : movement === 0
          ? bar % 2
            ? [1, 3, 4, 5, 4, 2]
            : [1, 2, 3, 4, 5, 3]
          : movement === 1
            ? [1, 3, 4, 2, 1, 3, 5, 4]
            : [1, 2, 4, 3, 5, 4];
    pattern.forEach((v, i) => {
      const time = i + (i % 2 ? 0.025 : 0);
      const arpeggio = cadence && i >= 4 ? tonic : chord;
      play(
        time,
        'harp',
        arpeggio[v] + (last === 0 ? 12 : 0),
        2.65,
        (i === 0 ? 0.092 : 0.062) * (last === 0 ? 1 - i * 0.125 : 1),
      );
    });
    let cursor = 0;
    for (const n of melody) {
      const size = Number(n.at(-1)) || 1;
      if (n[0] !== '-') {
        const pitch =
          60 +
          shift +
          [0, 2, 4, 5, 7, 9, 11]['CDEFGAB'.indexOf(n[0].toUpperCase())] +
          (n.includes(',') ? -12 : n[0] === n[0].toLowerCase() ? 12 : 0);
        const accent = cursor === 0 ? 1.08 : cursor % 2 === 0 ? 1 : 0.87;
        const lead =
          movement === 0
            ? bar < 8
              ? 'flute'
              : 'solo'
            : movement === 1
              ? bar < 8
                ? 'celesta'
                : 'flute'
              : 'solo';
        play(
          cursor,
          lead,
          pitch,
          size * (movement === 1 ? 0.83 : 0.99),
          0.155 * accent,
        );
        // Let the woodwind answer the soloist at the crest of Silent Night.
        if (movement === 0 && bar >= 16 && bar < 20)
          play(cursor + 0.055, 'flute', pitch + 12, size * 0.91, 0.039);
        if (
          lead !== 'celesta' &&
          (cursor === 0 || size >= 3 || (movement === 2 && bar % 4 === 1))
        )
          play(cursor + 0.038, 'celesta', pitch + 12, 1.9, 0.05 * accent);
        if (lead === 'celesta')
          play(cursor + 0.04, 'flute', pitch, size * 0.82, 0.069);
        if (size >= 4 && last > 1) {
          // A quiet answering figure above the held note.
          [6, 5, 4].forEach((v, i) =>
            play(
              cursor + size - 2 + i * 0.6,
              'bell',
              chord[v] + 12,
              1.6,
              0.027 - i * 0.004,
            ),
          );
        }
      }
      cursor += size;
    }
    if (cursor !== meter) throw Error('Incorrect bar length: ' + text);
    duration += span;
  }
  duration += 1.35;
}
score.sort((a, b) => a.at - b.at);

// Relative partial amplitudes, onset, release, stereo position, vibrato in cents.
const voices = {
  cello: [
    [1, 0.65, 0.49, 0.28, 0.21, 0.17, 0.12, 0.08, 0.04, 0.055, 0.02],
    0.15,
    0.42,
    0.26,
    6,
  ],
  viola: [
    [1, 0.47, 0.36, 0.25, 0.13, 0.095, 0.074, 0.05, 0.024],
    0.22,
    0.47,
    -0.36,
    8,
  ],
  violin: [[1, 0.53, 0.42, 0.22, 0.13, 0.09, 0.06, 0.035], 0.24, 0.55, 0.44, 9],
  solo: [
    [1, 0.49, 0.31, 0.16, 0.12, 0.077, 0.045, 0.02],
    0.084,
    0.24,
    -0.14,
    12,
  ],
  flute: [[1, 0.18, 0.065, 0.037, 0.012], 0.059, 0.19, 0.12, 6],
  harp: [[1, 0.48, 0.21, 0.135, 0.052, 0.025, 0.012], 0.008, 0.78, -0.42, 0],
  celesta: [[1, 0.22, 0.028, 0.13, 0.009, 0.023], 0.007, 1.25, 0.25, 0],
  bell: [[1, 0.038, 0.02, 0.1], 0.005, 1.7, -0.19, 0],
};

function orchestra(ctx, bus) {
  const dry = ctx.createGain();
  dry.connect(bus);
  // A deterministic stereo hall with a short pre-delay and a dark tail.
  const room = ctx.createConvolver();
  const impulse = ctx.createBuffer(
    2,
    Math.floor(ctx.sampleRate * 2.7),
    ctx.sampleRate,
  );
  let seed = 217;
  for (let ear = 0; ear < 2; ear++) {
    const a = impulse.getChannelData(ear);
    let filtered = 0;
    for (let i = Math.floor(ctx.sampleRate * 0.026); i < a.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      filtered = 0.72 * filtered + 0.28 * (seed / 2147483648 - 1);
      a[i] = filtered * (1 - i / a.length) ** 3.7;
    }
  }
  room.buffer = impulse;
  const send = ctx.createGain();
  send.gain.value = 0.29;
  dry.connect(room).connect(send).connect(bus);
  const parts = {};
  for (const [name, [partials, attack, tail, pan, vibrato]] of Object.entries(
    voices,
  )) {
    const out = ctx.createStereoPanner();
    out.pan.value = pan;
    out.connect(dry);
    const wave = ctx.createPeriodicWave(
      new Float32Array(partials.length + 1),
      new Float32Array([0, ...partials]),
    );
    parts[name] = { out, wave, attack, tail, vibrato };
  }
  return function play({ voice, pitch, length, level }, start) {
    const { out, wave, attack, tail, vibrato } = parts[voice];
    const bow = !!vibrato;
    const ensemble = voice === 'violin' || voice === 'viola';
    const peak = start + Math.min(length * 0.34, attack);
    const release = start + length;
    const end = release + tail;
    const env = ctx.createGain();
    env.connect(out);
    const vol = level * (ensemble ? 0.65 : 1);
    env.gain.setValueAtTime(0, start);
    env.gain.linearRampToValueAtTime(vol, peak);
    if (bow) {
      env.gain.linearRampToValueAtTime(
        vol * 1.09,
        peak + (release - peak) * 0.42,
      );
      env.gain.linearRampToValueAtTime(vol * 0.69, release);
    } else {
      env.gain.exponentialRampToValueAtTime(vol * 0.39, peak + 0.115);
      env.gain.exponentialRampToValueAtTime(vol * 0.13, release);
    }
    env.gain.exponentialRampToValueAtTime(0.00001, end);
    for (const cents of ensemble ? [-5, 5] : [0]) {
      const osc = ctx.createOscillator();
      osc.setPeriodicWave(wave);
      osc.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
      osc.detune.setValueAtTime(cents, start);
      if (bow) {
        const rate = 4.6 + 0.44 * Math.sin(pitch * 0.82 + start);
        for (let dt = 0; dt < length + 0.1; dt += 0.036)
          osc.detune.linearRampToValueAtTime(
            cents +
              vibrato * Math.min(1, dt * 3.5) * Math.sin(dt * rate * 6.283),
            start + dt,
          );
      }
      osc.connect(env);
      osc.start(start);
      osc.stop(end);
      osc.onended = () => {
        osc.disconnect();
        env.disconnect();
      };
    }
  };
}
export function carols(allowGestures = true) {
  let ctx,
    bus,
    timer,
    next = 0,
    origin,
    enabled = false,
    sleeping = false,
    volume = 0.32;
  let playNote;
  function schedule() {
    while (origin + score[next].at < ctx.currentTime + 0.65) {
      if (origin + score[next].at >= ctx.currentTime - 0.05)
        playNote(
          score[next],
          Math.max(ctx.currentTime + 0.008, origin + score[next].at),
        );
      if (++next === score.length) {
        next = 0;
        origin += duration;
      }
    }
  }
  function sync() {
    if (!enabled || sleeping) {
      clearInterval(timer);
      timer = null;
      if (ctx) ctx.suspend();
      return;
    }
    if (!ctx) {
      ctx = new AudioContext();
      bus = ctx.createGain();
      bus.gain.value = 0;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -10;
      limiter.ratio.value = 5;
      limiter.knee.value = 6;
      bus.connect(limiter).connect(ctx.destination);
      playNote = orchestra(ctx, bus);
      origin = ctx.currentTime;
    }
    bus.gain.setTargetAtTime(volume, ctx.currentTime, 0.045);
    ctx.resume().catch(() => {});
    if (!timer) {
      schedule();
      timer = setInterval(schedule, 180);
    }
  }
  // Standalone browsers may require a gesture for an initially enabled track.
  const wake = () => {
    if (enabled && !sleeping && ctx?.state === 'suspended') sync();
  };
  if (allowGestures) window.addEventListener('pointerdown', wake);
  if (allowGestures) window.addEventListener('keydown', wake);
  return {
    set(on, level) {
      enabled = on;
      volume = Math.min(100, Math.max(0, level)) * 0.01;
      sync();
    },
    pause(value) {
      sleeping = value;
      sync();
    },
    get state() {
      return ctx?.state ?? 'off';
    },
  };
}
