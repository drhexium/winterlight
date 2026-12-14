const { chromium } = require('playwright-core');
const path = require('path'),
  assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-gpu'],
  });
  try {
    const p = await b.newPage({ viewport: { width: 960, height: 540 } });
    const errors = [];
    p.on('pageerror', (e) => {
      errors.push(e.message);
      console.error(e);
    });
    const url = (file) =>
      require('url').pathToFileURL(path.resolve(__dirname, '..', file)).href;
    await p.addInitScript(() => {
      window.handlers = [];
      const add = EventTarget.prototype.addEventListener;
      EventTarget.prototype.addEventListener = function (n, ...args) {
        if (/^(mouse|pointer|wheel|click|dblclick|keydown)/.test(n))
          if (!new Error().stack.includes('addHitTargetInterceptorListeners'))
            window.handlers.push(n);
        return add.call(this, n, ...args);
      };
    });
    await p.goto(url('wallpaper.html'));
    await p.waitForFunction(
      () => window.__app?.renderer.info.render.frame > 10,
    );
    const snapshot = () =>
      p.evaluate(() => {
        const { S, hs } = __app;
        return [
          S.yawU,
          S.zoom,
          S.panX,
          S.panY,
          S.elevU,
          S.uiOpen,
          hs.gust,
          hs.bell,
          hs.party,
          hs.lampOff,
        ];
      });
    const before = await snapshot();
    const handlers = await p.evaluate(() => window.handlers);
    console.log('Desktop handlers', handlers);
    assert.deepEqual(handlers, []);
    await p.mouse.move(350, 180);
    await p.mouse.down();
    await p.mouse.move(560, 320, { steps: 5 });
    await p.mouse.up();
    await p.mouse.wheel(0, 800);
    await p.mouse.dblclick(320, 270);
    await p.keyboard.press('h');
    await p.keyboard.press('4');
    await p.waitForTimeout(500);
    assert.deepEqual(await snapshot(), before);
    await p.evaluate(() => {
      for (const [k, v] of Object.entries({
        pixelSize: 3,
        rotation: 12,
        tilt: 4,
        magnification: 120,
        people: 36,
        snow: 150,
        volume: 0,
      }))
        livelyPropertyListener(k, v);
    });
    await p.waitForTimeout(1300);
    assert.deepEqual(
      await p.evaluate(() => [
        __app.renderer.domElement.width,
        __app.S.rotation,
        __app.S.tilt,
        __app.S.magnification,
      ]),
      [320, 12, 4, 120],
    );
    await p.goto(url('index.html'));
    await p.waitForFunction(
      () => window.__app?.renderer.info.render.frame > 10,
    );
    await p.screenshot({ path: path.join(__dirname, 'controls.png') });
    await p.locator('#u_px').press('End');
    await p.waitForFunction(() => __app.renderer.domElement.width === 160);
    await p.locator('#u_px').press('Home');
    await p.waitForFunction(() => __app.renderer.domElement.width === 960);
    assert.equal(await p.locator('[data-v],[data-action]').count(), 0);
    await p.locator('#advancedTab').click();
    await p.waitForTimeout(230);
    await p.screenshot({ path: path.join(__dirname, 'advanced.png') });
    await p.locator('#u_rotation').press('ArrowRight');
    assert.equal(await p.evaluate(() => __app.S.rotation), 1);
    await p.locator('#resetCam').click();
    await p.keyboard.press('h');
    await p.mouse.wheel(0, -100);
    await p.waitForTimeout(450);
    assert.ok((await snapshot())[1] < 0.54);
    const poses = await p.evaluate(() => {
      const { world } = __app,
        sk = world.auditState.skaters,
        walk = world.auditState.landActors.filter(
          (a) => a.kind === 'person' && !a.child,
        );
      let minLean = 1,
        maxLean = 0,
        maxFloorGap = -100,
        grounded = 0,
        total = 0;
      for (let n = 0; n < 360; n++) {
        world.update(n / 60, 1 / 60);
        for (const a of sk) {
          minLean = Math.min(minLean, a.chest.rotation.x);
          maxLean = Math.max(maxLean, a.chest.rotation.x);
        }
        for (const a of walk) {
          if (a.visit || !a.animMoving) continue;
          const feet = a.p.legs.map(
            (l) =>
              l.ankle.localToWorld(
                l.ankle.position.clone().set(0, -1.15, -2.49),
              ).z - a.p.group.position.z,
          );
          const gap = Math.min(...feet);
          maxFloorGap = Math.max(maxFloorGap, gap);
          grounded += Math.abs(gap) < 0.2;
          total++;
        }
      }
      return {
        minLean,
        maxLean,
        maxFloorGap,
        grounded: grounded / total,
        total,
      };
    });
    console.log(poses);
    assert.ok(
      poses.minLean > 0.05 && poses.maxLean < 0.55 && poses.grounded > 0.97,
    );
    assert.deepEqual(errors, []);
    require('fs').writeFileSync(
      path.join(__dirname, 'desktop-check.json'),
      JSON.stringify({ handlers, poses, errors }, null, 2),
    );
  } finally {
    await b.close();
  }
})();
