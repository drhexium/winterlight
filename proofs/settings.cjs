const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright-core');
const props = require('../LivelyProperties.json');
const engine = require('../project.json').general.properties;
const aliases = {
  px: 'pixelSize',
  dof: 'softFocus',
  auto: 'autoOrbit',
  cover: 'snowCover',
  speed: 'orbitSpeed',
  snd: 'sound',
  winLight: 'windows',
  lampLight: 'lamps',
};
(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-gpu'],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1280, height: 960 } });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    const url = (file) =>
      require('node:url').pathToFileURL(path.resolve(__dirname, '..', file))
        .href;
    await p.goto(url('index.html'));
    await p.waitForSelector('#u_scene');
    await p
      .locator('#ui')
      .screenshot({ path: path.join(__dirname, 'browser-settings.png') });
    const controls = await p
      .locator('#ui input, #ui select')
      .evaluateAll((nodes) =>
        nodes.map((n) => [
          n.id.slice(2),
          n.type,
          +n.min,
          +n.max,
          +(n.step || 1),
        ]),
      );
    for (const [id, type, min, max, step] of controls) {
      const key = aliases[id] || id;
      for (const map of [props, engine]) {
        const row = map[key];
        assert.ok(row, key);
        if (type === 'range')
          assert.deepEqual([row.min, row.max, row.step], [min, max, step], key);
      }
    }
    assert.deepEqual(
      Object.keys(props).sort(),
      [...controls.map(([id]) => aliases[id] || id), 'realTime'].sort(),
    );
    await p.locator('#advancedTab').click();
    await p.locator('[data-t="6.7"]').click();
    assert.equal(await p.evaluate(() => __app.S.hour), 6.7);
    await p.locator('summary').click();
    const lights = await p
      .locator('details input')
      .evaluateAll((nodes) => nodes.map((n) => n.id.slice(2)));
    for (const key of lights) await p.locator('#u_' + key).press('End');
    await p.locator('#u_lreset').click();
    for (const key of lights)
      assert.equal(
        +(await p.locator('#u_' + key).inputValue()),
        props[aliases[key] || key].value,
        key,
      );
    await p.goto(url('wallpaper.html'));
    await p.waitForFunction(() => window.__app);
    for (const key of lights) {
      const host = aliases[key] || key;
      const result = await p.evaluate(
        ([host, key]) => {
          livelyPropertyListener(host, 64);
          const first = __app.S[key];
          wallpaperPropertyListener.applyUserProperties({
            [host]: { value: 76 },
          });
          return [first, __app.S[key]];
        },
        [host, key],
      );
      assert.deepEqual(result, [64, 76], key);
    }
    assert.deepEqual(errors, []);
    console.log(
      controls.length,
      'controls plus live time, both hosts and all lighting defaults passed',
    );
  } finally {
    await browser.close();
  }
})();
