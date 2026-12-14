const assert = require('node:assert/strict');
const { chromium } = require('playwright-core');
const path = require('node:path');
(async () => {
  const { Governor } = await import('../src/quality.js');
  const gov = new Governor();
  let t = 0;
  function feed(fps, target, seconds) {
    for (let i = 0; i < fps * seconds; i++)
      gov.sample((t += 1000 / fps), target, gov.limit);
  }
  feed(40, 60, 7);
  assert.equal(gov.limit, 2);
  feed(60, 60, 20);
  assert.equal(gov.limit, 2);
  feed(60, 60, 9);
  assert.equal(gov.limit, 3);
  feed(28, 60, 7);
  assert.equal(gov.limit, 2);
  assert.equal(gov.retry, 48000);
  const b = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-gpu'],
  });
  try {
    const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    const url = (file) =>
      require('url').pathToFileURL(path.resolve(__dirname, '..', file)).href;
    await p.addInitScript(() => {
      const battery = new EventTarget();
      battery.charging = true;
      navigator.getBattery = async () => battery;
      window.power = (state) => {
        battery.charging = state;
        battery.dispatchEvent(new Event('chargingchange'));
      };
    });
    await p.goto(url('wallpaper.html'));
    await p.waitForFunction(
      () => window.__app?.renderer.info.render.frame > 30,
    );
    const at = (q) =>
      p.waitForFunction((q) => __app.performanceState().active === q, q, {
        timeout: 5000,
      });
    const get = () =>
      p.evaluate(() => [
        __app.performanceState().target,
        __app.renderer.domElement.width,
        __app.S.people,
        __app.S.snow,
      ]);
    await at(2);
    assert.deepEqual(await get(), [60, 1920, 36, 220]);
    assert.equal(await p.evaluate(() => __app.S.auto), true);
    await p.evaluate(() => livelyPropertyListener('pixelSize', 0));
    await p.evaluate(() => power(false));
    await at(1);
    await p.evaluate(() => livelyPropertyListener('batterySaver', 'false'));
    await at(2);
    await p.evaluate(() => power(true));
    for (const q of [0, 1, 2, 3, 0, 3]) {
      await p.evaluate(
        (v) =>
          wallpaperPropertyListener.applyUserProperties({
            quality: { value: v },
          }),
        q,
      );
      await at(q);
      assert.deepEqual(await get(), [
        q < 2 ? 30 : 60,
        q === 0 ? 640 : 960,
        36,
        220,
      ]);
    }
    await p.evaluate(() => {
      livelyPropertyListener('pixelSize', 2);
      livelyPropertyListener('quality', 0);
      livelyPropertyListener('fps', 20);
    });
    await at(0);
    assert.deepEqual(await get(), [20, 960, 36, 220]);
    const n = await p.evaluate(() => {
      livelyWallpaperPlaybackChanged({ IsPaused: true });
      return __app.renderer.info.render.frame;
    });
    await p.waitForTimeout(500);
    assert.equal(await p.evaluate(() => __app.renderer.info.render.frame), n);
    await p.evaluate(() => livelyWallpaperPlaybackChanged({ IsPaused: false }));
    await p.waitForFunction((n) => __app.renderer.info.render.frame > n, n);
    await p.goto(url('index.html'));
    await p.locator('#u_quality').press('Home');
    await at(0);
    await p.locator('#u_quality').press('End');
    await at(3);
    await p.locator('#advancedTab').click();
    await p.locator('#u_adaptive').check();
    assert.equal(await p.evaluate(() => __app.S.adaptive), true);
    await p.locator('#u_fps').press('Home');
    assert.equal((await get())[0], 15);
    assert.deepEqual(errors, []);
    console.log(
      'Passed adaptive recovery, retry delay, battery simulation, all levels, manual scaling, FPS caps, Lively pause and resume, browser controls and shader checks.',
    );
  } finally {
    await b.close();
  }
})();
