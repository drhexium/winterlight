const { chromium } = require('playwright-core');
const path = require('path'),
  fs = require('fs'),
  assert = require('assert');
(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-gpu'],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 960, height: 540 } });
    const errors = [];
    p.on('pageerror', (e) => errors.push(String(e)));
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    await p.addInitScript(() => {
      const Original = window.AudioContext;
      window.AudioContext = class extends Original {
        constructor(...args) {
          super(...args);
          window.musicCtx = this;
          window.analyser = this.createAnalyser();
        }
        createGain() {
          const g = super.createGain();
          if (!window.testBus) {
            g.connect(analyser);
            window.testBus = g;
          }
          return g;
        }
      };
    });
    await p.goto(
      require('url').pathToFileURL(path.resolve(__dirname, '../index.html'))
        .href + '?snow=0',
    );
    await p.waitForFunction(
      () => window.__app?.renderer.info.render.frame > 10,
    );
    await p.locator('#u_music').click();
    await p.waitForTimeout(1400);
    const signal = await p.evaluate(() => {
      const data = new Float32Array(analyser.fftSize);
      analyser.getFloatTimeDomainData(data);
      return Math.max(...data.map(Math.abs));
    });
    assert(signal > 0.001);
    await p.evaluate(() => wallpaperPropertyListener.setPaused(true));
    await p.waitForFunction(() => __app.soundtrack.state === 'suspended');
    await p.evaluate(() => wallpaperPropertyListener.setPaused(false));
    await p.waitForFunction(() => __app.soundtrack.state === 'running');
    await p.locator('#u_music').click();
    await p.waitForFunction(() => __app.soundtrack.state === 'suspended');
    await p.evaluate(() => livelyPropertyListener('music', false));
    for (const [name, yawU, elevU, zoom, panX, panY, snow] of [
      ['clear-ice', 0, 0.17, 0.184, -52, -76, 0],
      ['headwater', -0.5, 0.24, 0.31, -310, 338, 0],
      ['outflow', 2.4, 0.21, 0.33, 474, -458, 0],
      ['native', 0.085, -0.07, 0.54, 26, 6, 220],
      ['blizzard', 0.085, -0.07, 0.54, 26, 6, 1100],
      ['footbridge', 0.36, 0.16, 0.21, -41, -178, 100],
    ]) {
      await p.evaluate((v) => Object.assign(__app.S, v), {
        yawU,
        elevU,
        zoom,
        panX,
        panY,
        snow,
      });
      await p.waitForTimeout(420);
      await p.screenshot({ path: path.join(__dirname, name + '.png') });
      assert.equal(
        await p.evaluate(() => __app.world.snow.geometry.drawRange.count),
        Math.round(snow * 39.825),
      );
    }
    const stats = await p.evaluate(() => {
      const w = __app.world,
        a = w.auditState.landActors;
      const pets = a.filter((b) => b.kind !== 'person'),
        rest = new Set(),
        walk = new Set(),
        run = new Set();
      for (let i = 0; i < 1200; i++) {
        w.update(i * 0.05, 0.05);
        for (const b of pets) (b.rest > 0 ? rest : walk).add(b);
        for (const b of a) if (b.sprint > 0) run.add(b);
      }
      return {
        pets: pets.length,
        rested: rest.size,
        roamed: walk.size,
        runners: run.size,
        adultsRunning: [...run].filter((b) => !b.child).length,
      };
    });
    assert.equal(stats.adultsRunning, 0);
    assert.equal(stats.pets, stats.rested);
    assert.equal(stats.pets, stats.roamed);
    const report = { signal, stats, errors };
    console.log(report);
    fs.writeFileSync(
      path.join(__dirname, 'winter.json'),
      JSON.stringify(report, null, 2),
    );
    assert.equal(errors.length, 0);
  } finally {
    await browser.close();
  }
})();
