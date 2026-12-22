// Plays every carol in the built page and measures the recordings with FFmpeg.
const { chromium } = require('playwright-core');
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const root = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch({ channel: 'chrome', args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio'] });
  try {
    const p = await b.newPage(), problems = [];
    p.on('pageerror', (e) => problems.push(e.message));
    p.on('requestfailed', (r) => r.url().includes('carols/') && !/ABORTED/.test(r.failure().errorText) && problems.push(r.url()));
    await p.goto(pathToFileURL(path.join(root, 'index.html')) + '?music=1&volume=32&quality=0');
    const seen = new Set();
    while (true) {
      await p.waitForFunction(() => __app.soundtrack.playing?.at > 0.2, null, { timeout: 20000 });
      const now = await p.evaluate(() => __app.soundtrack.playing);
      if (seen.has(now.carol)) break;
      seen.add(now.carol);
      const text = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', path.join(root, 'carols', now.carol + '.ogg'), '-af', 'ebur128=peak=true', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
      const last = (re) => Number([...text.matchAll(re)].at(-1)[1]);
      const loudness = last(/^ +I: +(-?[\d.]+)/gm), peak = last(/^ +Peak: +(-?[\d.]+)/gm);
      if (Math.abs(loudness + 20) > 1 || peak > -1) problems.push(now.carol + ' level');
      console.log(now.carol.padEnd(11), now.length.toFixed(1) + ' s', loudness + ' LUFS', peak + ' dB peak');
      const was = now.carol;
      await p.evaluate(() => __app.soundtrack.skip());
      await p.waitForFunction((w) => __app.soundtrack.playing.carol !== w, was);
    }
    if (seen.size !== 9) problems.push('only ' + seen.size + ' carols');
    await p.evaluate(() => { __app.soundtrack.set(true, 80); });
    await p.waitForFunction(() => __app.soundtrack.playing.volume > 0.84);
    await p.evaluate(() => { __app.soundtrack.pause(true); });
    if ((await p.evaluate(() => __app.soundtrack.state)) !== 'suspended') problems.push('pause');
    await p.evaluate(() => { __app.soundtrack.pause(false); });
    await p.waitForFunction(() => __app.soundtrack.state === 'running');
    await p.evaluate(() => { __app.soundtrack.set(false, 80); });
    await p.waitForFunction(() => __app.soundtrack.state === 'suspended');
    await p.evaluate(() => { __app.soundtrack.set(true, 80); __app.soundtrack.set(false, 80); });
    await p.waitForTimeout(1500);
    if ((await p.evaluate(() => __app.soundtrack.state)) !== 'suspended') problems.push('quick off');
    console.log(problems.length ? problems : 'music ok');
    process.exitCode = problems.length ? 1 : 0;
  } finally {
    await b.close();
  }
})();
