// Traditional melodies, arranged for a soft struck keyboard, chimes and bass.
// Durations use eighth notes. Lowercase pitches are in the next octave.
const songs = [
  [
    72,
    6,
    [
      'C G3 A G2',
      'C E6',
      'C G3 A G2',
      'C E6',
      'G d4 d2',
      'G B6',
      'C c4 c2',
      'C G6',
      'F A4 A2',
      'F c3 B A2',
      'C G3 A G2',
      'C E6',
      'F A4 A2',
      'F c3 B A2',
      'C G3 A G2',
      'C E6',
      'G d4 d2',
      'G f3 d B2',
      'C c6',
      'A e6',
      'C c2 G2 E2',
      'G G3 F D2',
      'C C6',
      'C -6',
    ],
  ],
  [
    92,
    8,
    [
      'C G3 F E2 D2',
      'C C2 D2 E2 C2',
      'F D E F D E3 D',
      'C C2 B,2 C4',
      'C G3 F E2 D2',
      'C C2 D2 E2 C2',
      'F D E F D E3 D',
      'C C2 B,2 C4',
      'G D3 E F2 D2',
      'C E3 F G2 D2',
      'D E F G2 A B c2',
      'G B2 A2 G4',
      'C G3 F E2 D2',
      'C C2 D2 E2 C2',
      'F A A A A G3 F',
      'C E2 D2 C4',
    ],
  ],
  [
    90,
    6,
    [
      'G -4 G,2',
      'C C2 C D C B,',
      'F A,2 A,2 A,2',
      'D D2 D E D C',
      'G B,2 G,2 G,2',
      'E E2 E F E D',
      'A C2 A,2 G, G,',
      'F A,2 D2 B,2',
      'C C4 G,2',
      'C C2 C2 C2',
      'G B,4 B,2',
      'A C2 B,2 A,2',
      'G G,4 G,2',
      'C E2 D2 C2',
      'F G2 G,2 G, G,',
      'G A,2 D2 B,2',
      'C C6',
      'C -6',
    ],
  ],
];
const chords = {
  C: [48, 55, 64],
  G: [43, 55, 59],
  F: [41, 53, 57],
  A: [45, 52, 60],
  D: [50, 57, 65],
  E: [40, 55, 59],
};
const score = [];
let duration = 0.3;
for (const [tempo, meter, bars] of songs) {
  const beat = 30 / tempo;
  for (const bar of bars) {
    const [chord, ...notes] = bar.split(' ');
    const [bass, fifth, third] = chords[chord];
    const start = duration;
    if (notes[0][0] !== '-') {
      score.push(
        [start, bass, beat * meter, 0.105],
        [start + 2 * beat, fifth, beat * 3, 0.062],
        [start + beat * (meter - 2), third, beat * 2, 0.058],
      );
    }
    for (const n of notes) {
      const size = Number(n.at(-1)) || 1;
      if (n[0] !== '-') {
        const pitch =
          60 +
          [0, 2, 4, 5, 7, 9, 11]['CDEFGAB'.indexOf(n[0].toUpperCase())] +
          (n.includes(',') ? -12 : n[0] === n[0].toLowerCase() ? 12 : 0);
        score.push([duration, pitch, beat * size, 0.14]);
        if (size >= 3)
          score.push([duration + 0.036, pitch + 12, beat * size, 0.035]);
      }
      duration += size * beat;
    }
  }
  duration += 2.2;
}
score.sort((a, b) => a[0] - b[0]);

export function carols(allowGestures=true) {
  let ctx,
    bus,
    timer,
    next = 0,
    origin,
    enabled = false,
    sleeping = false,
    volume = 0.32;
  function playNote([time, pitch, length, level]) {
    const start = Math.max(ctx.currentTime + 0.008, origin + time);
    const osc = ctx.createOscillator(),
      gain = ctx.createGain();
    osc.setPeriodicWave(wave);
    osc.frequency.value = 440 * 2 ** ((pitch - 69) / 12);
    const end = start + length + 1.6;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + 0.026);
    gain.gain.exponentialRampToValueAtTime(level * 0.32, start + length * 0.95);
    gain.gain.exponentialRampToValueAtTime(0.00001, end);
    osc.connect(gain).connect(bus);
    osc.start(start);
    osc.stop(end);
    osc.onended = () => {
      osc.disconnect();
      gain.disconnect();
    };
  }
  let wave;
  function schedule() {
    while (origin + score[next][0] < ctx.currentTime + 0.65) {
      if (origin + score[next][0] >= ctx.currentTime - 0.05)
        playNote(score[next]);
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
      wave = ctx.createPeriodicWave(
        new Float32Array(7),
        new Float32Array([0, 1, 0.29, 0.095, 0.044, 0.018, 0.009]),
      );
      bus = ctx.createGain();
      bus.connect(ctx.destination);
      const echo = ctx.createDelay(),
        feedback = ctx.createGain();
      echo.delayTime.value = 0.277;
      feedback.gain.value = 0.18;
      bus.connect(echo).connect(feedback).connect(echo);
      feedback.connect(ctx.destination);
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
  if(allowGestures)window.addEventListener('pointerdown', wake);
  if(allowGestures)window.addEventListener('keydown', wake);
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
