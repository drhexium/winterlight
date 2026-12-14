const { chromium } = require('playwright-core');
const fs = require('node:fs'),
  path = require('node:path');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage();
    const source = fs
      .readFileSync(path.join(__dirname, '../src/carols.js'), 'utf8')
      .replace('export function carols', 'function carols');
    await p.addScriptTag({ content: source + '\nwindow.parts=starts' });
    const parts = await p.evaluate(() => window.parts);
    if (!parts) throw Error('Score failed to load');
    const chunks = [];
    for (const [index, start] of parts.entries()) {
      const data = await p.evaluate(
        async ({ start, index }) => {
          const ctx = new OfflineAudioContext(2, 44100 * 12, 44100);
          const bus = ctx.createGain();
          bus.gain.setValueAtTime(0.9, 0);
          bus.gain.setValueAtTime(0.9, 10);
          bus.gain.linearRampToValueAtTime(0, 11.98);
          bus.connect(ctx.destination);
          const play = orchestra(ctx, bus);
          const offset = start - 0.15;
          for (const event of score) {
            if (event.at >= offset && event.at < offset + 11.5)
              play(event, event.at - offset);
          }
          const buf = await ctx.startRendering(),
            l = buf.getChannelData(0),
            r = buf.getChannelData(1);
          const pcm = new Int16Array(2 * l.length);
          let peak = 0,
            sum = 0;
          for (let i = 0; i < l.length; i++) {
            pcm[i * 2] = l[i] * 32767;
            pcm[i * 2 + 1] = r[i] * 32767;
            peak = Math.max(peak, Math.abs(l[i]), Math.abs(r[i]));
            sum += l[i] ** 2 + r[i] ** 2;
          }
          let result = '';
          const bytes = new Uint8Array(pcm.buffer);
          for (let k = 0; k < bytes.length; k += 16384)
            result += String.fromCharCode(...bytes.subarray(k, k + 16384));
          return { data: btoa(result), peak, rms: Math.sqrt(sum / pcm.length) };
        },
        { start, index },
      );
      console.log(index, start, data.peak, data.rms);
      if (!(data.peak < 1 && data.rms > 0.01))
        throw Error('Audio out of range');
      chunks.push(Buffer.from(data.data, 'base64'));
    }
    const result = require('node:child_process').spawnSync(
      'ffmpeg',
      [
        '-v',
        'error',
        '-y',
        '-f',
        's16le',
        '-ar',
        '44100',
        '-ac',
        '2',
        '-i',
        '-',
        '-b:a',
        '192k',
        path.join(__dirname, 'carols.mp3'),
      ],
      { input: Buffer.concat(chunks), windowsHide: true },
    );
    if (result.status) throw Error(result.stderr.toString());
  } finally {
    await b.close();
  }
})();
