const { chromium } = require('playwright-core');
const path = require('path');
(async () => {
  const b = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-gpu'],
  });
  try {
    const p = await b.newPage({ viewport: { width: 960, height: 540 } });
    p.on('pageerror', console.error);
    await p.goto(
      require('url').pathToFileURL(path.resolve(__dirname, '../index.html'))
        .href,
    );
    await p.waitForFunction(
      () => window.__app?.renderer.info.render.frame > 10,
    );
    await p.screenshot({ path: path.join(__dirname, 'street-controls.png') });
    const result = await p.evaluate(() => {
      const { world } = __app,
        state = world.auditState;
      const counts = () =>
        ['person', 'cat', 'dog'].map(
          (k) =>
            state.landActors.filter((a) => a.kind === k).length +
            (k === 'person' ? state.skaters.length : 0),
        );
      const defaults = counts();
      for (const key of ['people', 'cats', 'dogs']) {
        const input = document.querySelector('#u_' + key);
        input.value = 0;
        input.dispatchEvent(new Event('input'));
      }
      const empty = counts();
      world.update(0, 0.04);
      wallpaperPropertyListener.applyUserProperties({
        people: { value: 48 },
        dogs: { value: 9 },
      });
      livelyPropertyListener('cats', 9);
      const full = counts();
      const shoppers = state.landActors.filter((a) => a.door);
      const shops = shoppers.map((a) => [
        a.door.x,
        a.door.y,
        ...a.path[0],
        0,
        0,
      ]);
      const inside=shoppers.map(a=>!!a.visit);
      const idle = new Map(),
        stopped = new Map();
      for (let i = 0; i < 2400; i++) {
        world.update(i * 0.05, 0.05);
        shoppers.forEach((a, j) => {
          if(a.visit)shops[j][4]++;
          if(inside[j]&&!a.visit)shops[j][5]++;
          inside[j]=!!a.visit;
        });
        for (const a of state.landActors) {
          const t = a.kind==="person" && !a.visit && !a.animMoving ? (idle.get(a) || 0) + 0.05 : 0;
          idle.set(a, t);
          stopped.set(a, Math.max(t, stopped.get(a) || 0));
        }
      }
      const delays = [...stopped]
        .filter(([a, t]) => t > 4)
        .map(([a, t]) => [a.kind, ...a.path[0], t.toFixed(1)]);
      return { defaults, empty, full, shops, delays };
    });
    console.log(JSON.stringify(result));
    require('fs').writeFileSync(
      path.join(__dirname, 'streets.json'),
      JSON.stringify(result, null, 2),
    );
    if (
      String(result.empty) !== '0,0,0' ||
      String(result.full) !== '48,9,9' ||
      result.delays.some(([kind])=>kind==='person') ||
      result.shops.some((s) => !s[5])
    )
      throw Error('Check routes and sliders');
  } finally {
    await b.close();
  }
})();
