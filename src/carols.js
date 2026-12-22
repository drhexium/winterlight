// Choral recordings by the U.S. Air Force Band's Singing Sergeants and the U.S. Army Band chorus.
// All are in the public domain; carols/CREDITS.txt lists each source. Files are matched in loudness.
const programme = ['silent', 'tannenbaum', 'bethlehem', 'hark', 'rose', 'wenceslas', 'midnight', 'deck', 'ships'];
const REST = 2400; // quiet between two carols, ms

export function carols(allowGestures = true) {
  let player,
    index = 0,
    enabled = false,
    sleeping = false,
    volume = 0.45,
    failures = 0,
    fader = null,
    rest = null;

  // glide to a level, so carols never start or stop with a jolt
  function fade(to, ms, then) {
    clearInterval(fader);
    const from = player.volume,
      began = performance.now();
    fader = setInterval(() => {
      const t = Math.min(1, (performance.now() - began) / ms);
      player.volume = from + (to - from) * t;
      if (t === 1) {
        clearInterval(fader);
        then?.();
      }
    }, 30);
  }
  function load() {
    player.src = `carols/${programme[index]}.ogg`;
  }
  function next() {
    index = (index + 1) % programme.length;
    load();
    clearTimeout(rest);
    rest = setTimeout(() => {
      rest = null;
      sync();
    }, REST);
  }
  function start() {
    player = new Audio();
    player.preload = 'auto';
    player.volume = 0;
    player.addEventListener('ended', next);
    player.addEventListener('playing', () => (failures = 0));
    player.addEventListener('error', () => {
      if (++failures < programme.length) next();
    });
    load();
  }
  function sync() {
    if (!enabled || sleeping) {
      clearTimeout(rest);
      rest = null;
      if (!player || player.paused) return;
      if (!sleeping) return fade(0, 500, () => player.pause());
      clearInterval(fader);
      player.volume = 0;
      player.pause();
      return;
    }
    if (!player) start();
    if (rest) return;
    if (player.paused) player.play().then(() => enabled && !sleeping && fade(volume, 900), () => {});
    else fade(volume, 150);
  }
  // Standalone browsers may require a gesture for an initially enabled track.
  const wake = () => {
    if (enabled && !sleeping && player?.paused) sync();
  };
  if (allowGestures) window.addEventListener('pointerdown', wake);
  if (allowGestures) window.addEventListener('keydown', wake);
  return {
    set(on, level) {
      enabled = on;
      volume = (Math.min(100, Math.max(0, level)) * 0.01) ** 0.7; // even steps to the ear
      sync();
    },
    pause(value) {
      sleeping = value;
      sync();
    },
    // jump to the end of the current carol
    skip() {
      if (player) player.currentTime = Math.max(0, player.duration - 0.05);
    },
    get state() {
      return !player ? 'off' : player.paused ? 'suspended' : 'running';
    },
    get playing() {
      return player && { carol: programme[index], at: player.currentTime, length: player.duration, volume: player.volume };
    },
  };
}
