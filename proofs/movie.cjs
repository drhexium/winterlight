const { chromium } = require('playwright-core');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
(async () => {
  const camp = process.argv.includes('--camp');
  const shops = process.argv.includes('--shops');
  const rink = process.argv.includes('--rink');
  const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-gpu'],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 960, height: 540 },
    });
    page.on('pageerror', console.error);
    await page.addInitScript(() => {
      let draw, clock;
      const nativeFrame = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (fn) => {
        if (!draw) {
          draw = fn;
          return 1;
        }
        if (fn === draw) return 1;
        return nativeFrame(fn);
      };
      window.advance = () => {
        clock = (clock ?? performance.now()) + 1000 / 24;
        draw(clock);
        return document
          .querySelector('#c')
          .toDataURL('image/png')
          .split(',')[1];
      };
    });
    await page.goto(
      require('node:url').pathToFileURL(
        path.resolve(__dirname, '../index.html'),
      ).href +
        (camp
          ? '?scene=camp&ui=0&t=5&snow=350'
          : rink
            ? '?zoom=.158&yaw=.12&elev=.14&panx=-56&pany=-81&snow=45&ui=0'
            : shops
              ? '?view=shops&ui=0&t=1'
              : '?t=5&ui=0'),
    );
    // Start just before the first full shop visit in this seeded scene.
    if (shops)
      await page.evaluate(() => {
        const shopper = __app.world.auditState.landActors.find(
          (a) => a.door?.x < -65 && a.door.x > -75,
        );
        for (let i = 0; i < 24 * 150; i++) {
          __app.world.update(1 + i / 24, 1 / 24);
          if (shopper.visit && shopper.visit.t < 0.05) return;
        }
        throw Error('Merchant Row visitor did not arrive');
      });
    const movie = spawn(
      'ffmpeg',
      [
        '-v',
        'error',
        '-y',
        '-f',
        'image2pipe',
        '-framerate',
        '24',
        '-i',
        '-',
        '-c:v',
        'libx264',
        '-pix_fmt',
        'yuv420p',
        '-crf',
        '15',
        '-movflags',
        '+faststart',
        path.join(
          __dirname,
          camp
            ? 'camp.mp4'
            : rink
              ? 'glide.mp4'
              : shops
                ? 'shops.mp4'
                : 'winterlight.mp4',
        ),
      ],
      { windowsHide: true, stdio: ['pipe', 'inherit', 'inherit'] },
    );
    for (let i = 0; i < (camp ? 288 : shops ? 432 : 144); i++) {
      const bytes = await page.evaluate(() => advance());
      if (!movie.stdin.write(Buffer.from(bytes, 'base64')))
        await once(movie.stdin, 'drain');
    }
    movie.stdin.end();
    if ((await once(movie, 'exit'))[0] !== 0) throw Error('Encoding failed');
  } finally {
    await browser.close();
  }
})();
