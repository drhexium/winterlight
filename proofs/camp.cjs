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
    p.on('pageerror', (e) => {
      errors.push(e.message);
      console.error(e.message);
    });
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    const wait = () =>
      p.waitForFunction(() => window.__app?.renderer.info.render.frame > 24);
    await p.goto(url('index.html') + '?snow=350&auto=0');
    await wait();
    await p.locator('#u_music').check();
    await p.locator('#u_scene').selectOption('1');
    await p.waitForTimeout(500);
    const bounds = await p.evaluate(() =>
      __app.world.tentBounds.map((b) => [b.min.x, b.max.x]),
    );
    assert.equal(bounds.length, 3);
    for (let i = 1; i < bounds.length; i++)
      assert.ok(bounds[i][0] - bounds[i - 1][1] > 1);
    assert.ok(await p.locator('#u_cats').isHidden());
    const animals = () =>
      p.evaluate(() =>
        __app.world.root.children
          .filter((o) => o.visible && /^(Camp dog|Squirrel )/.test(o.name))
          .map((o) => o.name),
      );
    for (const key of ['campDog', 'squirrels'])
      await p.locator('#u_' + key).press('Home');
    assert.deepEqual(await animals(), []);
    for (const key of ['campDog', 'squirrels'])
      await p.locator('#u_' + key).press('End');
    assert.deepEqual(await animals(), [
      'Camp dog',
      'Squirrel 1',
      'Squirrel 2',
      'Squirrel 3',
    ]);
    await p.locator('#u_campers').press('Home');
    assert.equal(await p.evaluate(() => __app.S.campers), 0);
    await p.locator('#u_campers').press('End');
    assert.equal(await p.evaluate(() => __app.S.campers), 9);
    for (let i = 0; i < 3; i++)
      await p.locator('#u_campers').press('ArrowLeft');
    await p.screenshot({ path: path.join(__dirname, 'camp-controls.png') });
    const memory = [];
    for (let i = 0; i < 3; i++) {
      for (const scene of ['village', 'camp']) {
        await p.locator('#u_scene').selectOption(scene === 'camp' ? '1' : '0');
        await p.waitForTimeout(450);
        const state = await p.evaluate(() => {
          const a = __app;
          return [
            a.S.scene,
            a.S.snow,
            a.S.quality,
            a.S.campers,
            a.S.people,
            a.soundtrack.state,
            a.scene.children.length,
            location.search,
          ];
        });
        assert.deepEqual(state.slice(0, 7), [
          Number(scene === 'camp'),
          350,
          2,
          6,
          36,
          'running',
          1,
        ]);
        assert.ok(state[7].includes('scene=' + scene));
      }
      memory.push(await p.evaluate(() => ({ ...__app.renderer.info.memory })));
    }
    console.log('Switching', memory);
    assert.deepEqual(memory[2], memory[1]);
    await p.locator('#u_music').uncheck();
    await p.keyboard.press('h');
    await p.waitForTimeout(800);
    await p.screenshot({ path: path.join(__dirname, 'camp.png') });
    await p.setViewportSize({ width: 1920, height: 1080 });
    await p.goto(url('wallpaper.html') + '?scene=camp&auto=0&snow=350');
    await wait();
    await p.screenshot({ path: path.join(__dirname, 'camp-1080p.png') });
    await p.evaluate(() => livelyPropertyListener('scene', 0));
    await p.waitForTimeout(600);
    assert.equal(await p.evaluate(() => __app.S.scene), 0);
    await p.evaluate(() =>
      wallpaperPropertyListener.applyUserProperties({
        scene: { value: 1 },
        campers: { value: 4 },
        campDog: { value: 0 },
        squirrels: { value: 1 },
        snow: { value: 474 },
        magnification: { value: 58 },
        horizontal: { value: 24 },
      }),
    );
    await p.waitForTimeout(350);
    assert.deepEqual(
      await p.evaluate(() => [
        __app.S.scene,
        __app.S.campers,
        __app.S.snow,
        __app.S.px,
      ]),
      [1, 4, 474, 1],
    );
    await p.screenshot({ path: path.join(__dirname, 'camp-wide-view.png') });
    assert.deepEqual(await animals(), ['Squirrel 1']);
    console.log('Errors', errors);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
