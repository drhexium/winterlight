const { chromium } = require('playwright-core');
const path = require('node:path');
const assert = require('node:assert/strict');
const url = (file) =>
  require('node:url').pathToFileURL(path.resolve(__dirname, '..', file)).href;
(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-gpu'],
  });
  try {
    const p = await browser.newPage({ viewport: { width: 960, height: 540 } });
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    const wait = () =>
      p.waitForFunction(() => window.__app?.renderer.info.render.frame > 24);
    const values = () => p.evaluate(() => [__app.S.dof, __app.S.snowCover]);
    const shot = (name) =>
      p.screenshot({ path: path.join(__dirname, name + '.png') });
    await p.goto(url('index.html') + '?auto=0&snow=0');
    await wait();
    assert.deepEqual(await values(), [40, 100]);
    await p.locator('#u_dof').press('Home');
    await p.locator('#u_cover').press('End');
    assert.deepEqual(await values(), [0, 200]);
    await p.locator('#u_scene').selectOption('1');
    assert.ok(await p.locator('#u_cover').isHidden());
    assert.ok(await p.locator('#u_dof').isVisible());
    await p.locator('#u_scene').selectOption('0');
    assert.ok(await p.locator('#u_cover').isVisible());
    assert.deepEqual(await values(), [0, 200]);
    await p.goto(url('wallpaper.html') + '?auto=0&dof=55&cover=150&snow=0');
    await wait();
    assert.deepEqual(await values(), [55, 150]);
    await p.evaluate(() => {
      const mesh = __app.world.root.children.find(
        (o) => o.geometry?.attributes.aSnow,
      );
      window.cover = mesh;
      livelyPropertyListener('snowCover', 0);
      livelyPropertyListener('softFocus', 0);
    });
    await p.waitForFunction(() => !cover.visible);
    assert.deepEqual(await values(), [0, 0]);
    await shot('paving');
    await p.evaluate(() =>
      wallpaperPropertyListener.applyUserProperties({
        snowCover: { value: 100 },
        softFocus: { value: 40 },
      }),
    );
    await p.waitForFunction(
      () =>
        cover.visible &&
        cover.material.uniforms.uTrample.value.image.data.some(Boolean),
    );
    assert.deepEqual(await values(), [40, 100]);
    await shot('village-night');
    await p.evaluate(() => {
      for (const key of ['people', 'cats', 'dogs'])
        livelyPropertyListener(key, 0);
    });
    await p.waitForFunction(
      () => !cover.material.uniforms.uTrample.value.image.data.some(Boolean),
      null,
      { timeout: 15000 },
    );
    await p.evaluate(() => livelyPropertyListener('hour', 17));
    await p.waitForTimeout(600);
    await shot('village-dusk');
    assert.deepEqual(errors, []);
    console.log(
      'Passed both host APIs, controls, scene changes, bare paving and footprint fade.',
    );
  } finally {
    await browser.close();
  }
})();
