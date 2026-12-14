const { chromium } = require('playwright-core');
const path = require('path'),
  fs = require('fs');
const out = __dirname;
const entry = require('url').pathToFileURL(
  path.resolve(out, '../index.html'),
).href;
(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-gpu'],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: 960, height: 540 },
    });
    page.on('pageerror', console.error);
    page.on('console', (m) => {
      if (m.type() === 'error') console.log(m.text().slice(-800));
    });
    await page.goto(entry + '?ui=0');
    await page.waitForFunction(
      () => window.__app?.renderer.info.render.frame > 12,
      null,
      { timeout: 60000 },
    );
    await page.waitForTimeout(5000);
    const speed = await page.evaluate(
      () =>
        new Promise((resolve) => {
          const start = performance.now(),
            initial = __app.renderer.info.render.frame;
          const intervals = [];
          let previous = start,
            last = initial;
          function tick(now) {
            const f = __app.renderer.info.render.frame;
            if (f !== last) {
              intervals.push(now - previous);
              previous = now;
              last = f;
            }
            if (now - start < 30000) requestAnimationFrame(tick);
            else
              resolve({
                elapsed: now - start,
                fps: (intervals.length * 1000) / (now - start),
                frames: intervals.length,
              });
          }
          requestAnimationFrame(tick);
        }),
    );
    fs.writeFileSync(
      path.join(out, 'warmed.json'),
      JSON.stringify(speed, null, 2),
    );
    console.log(speed);
    for (const [name, width, height] of [
      ['native', 960, 540],
      ['1080p', 1920, 1080],
      ['wide', 3440, 1440],
      ['1440p', 2560, 1440],
      ['4k', 3840, 2160],
    ]) {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(out, name + '.png') });
      console.log(
        name,
        await page.evaluate(() => [
          __app.renderer.domElement.width,
          __app.renderer.domElement.height,
        ]),
      );
    }
    await page.setViewportSize({ width: 960, height: 540 });
    await page.keyboard.press('h');
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(out, 'controls.png') });
    await page.keyboard.press('h');
    await page.evaluate(() => wallpaperPropertyListener.setPaused(true));
    const first = await page.evaluate(() => __app.renderer.info.render.frame);
    await page.waitForTimeout(500);
    if ((await page.evaluate(() => __app.renderer.info.render.frame)) !== first)
      throw Error('Pause failed');
    await page.evaluate(() => {
      wallpaperPropertyListener.applyUserProperties({
        snow: { value: 83 },
        events: { value: 5 },
      });
      livelyPropertyListener('fps', 30);
      wallpaperPropertyListener.setPaused(false);
    });
    await page.waitForFunction(
      (n) => __app.renderer.info.render.frame > n + 4,
      first,
    );
    console.log(
      'Resumed',
      await page.evaluate(() => [__app.S.snow, __app.S.events, __app.S.fps]),
    );
    for (const key of ['rink', 'market', 'alley', 'church', 'gate', 'shops']) {
      await page.evaluate((k) => __app.goView(k), key);
      await page.waitForTimeout(1900);
      await page.screenshot({ path: path.join(out, key + '.png') });
    }
  } finally {
    await browser.close();
  }
})();
