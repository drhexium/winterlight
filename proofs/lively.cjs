// Exercise a local installation of Lively's real CEF player using its parent IPC protocol.
const { chromium } = require('playwright-core');
const fs = require('node:fs/promises'),
  path = require('node:path');
const { spawn } = require('node:child_process'),
  net = require('node:net');
const { setTimeout: wait } = require('node:timers/promises');
const assert = require('node:assert/strict');
async function port() {
  const s = net.createServer();
  await new Promise((r) => s.listen(0, '127.0.0.1', r));
  const n = s.address().port;
  await new Promise((r) => s.close(r));
  return n;
}
async function run() {
  const exe = process.env.LIVELY_PLAYER;
  if (!exe) throw Error('Set LIVELY_PLAYER to Lively.Player.CefSharp.exe');
  const dir = path.resolve(__dirname, '..'),
    out = __dirname;
  await fs.mkdir(out, { recursive: true });
  const scratch = await fs.mkdtemp(
    path.join(require('node:os').tmpdir(), 'valley-host-'),
  );
  const properties = JSON.parse(
    await fs.readFile(path.join(dir, 'LivelyProperties.json')),
  );
  properties.snow.value = 44;
  properties.events.value = 2;
  properties.fps.value = 30;
  const settingsPath = path.join(scratch, 'LivelyProperties.json');
  await fs.writeFile(settingsPath, JSON.stringify(properties));
  const runs = [];
  for (let run = 0; run < 2; run++) {
    const n = await port(),
      proc = spawn(
        exe,
        [
          '--wallpaper-url',
          path.join(dir, 'index.html'),
          '--wallpaper-property',
          settingsPath,
          '--wallpaper-type',
          'local',
          '--wallpaper-display',
          'DISPLAY1',
          '--wallpaper-geometry',
          '1920x1080',
          '--wallpaper-debug',
          String(n),
          '--wallpaper-pause-event',
        ],
        { cwd: path.dirname(exe), windowsHide: true },
      );
    proc.stdout.on('data', (d) => process.stdout.write(d));
    proc.stderr.on('data', (d) => process.stderr.write(d));
    const send = (Type, extra = {}) =>
      proc.stdin.write(JSON.stringify({ Type, ...extra }) + '\n');
    try {
      let browser;
      for (let i = 0; i < 60 && !browser; i++) {
        if (proc.exitCode !== null)
          throw Error('Player exited ' + proc.exitCode);
        try {
          const targets = await (
            await fetch('http://127.0.0.1:' + n + '/json/list')
          ).json();
          if (
            !targets.some(
              (t) => t.type === 'page' && t.url.startsWith('localfolder:'),
            )
          ) {
            await wait(300);
            continue;
          }
          browser = await chromium.connectOverCDP('http://127.0.0.1:' + n, {
            timeout: 3000,
          });
        } catch {
          await wait(500);
        }
      }
      if (!browser) throw Error('Player did not expose a page');
      const context = browser.contexts()[0];
      let page;
      for (let i = 0; i < 60 && !page; i++) {
        page = context.pages()[0];
        if (!page) await wait(500);
      }
      // The detached player starts minimized until the Lively shell supplies its display rectangle.
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.waitForFunction(
        () =>
          window.__app?.renderer.info.render.frame > 4 &&
          __app.S.snow === 44 &&
          __app.renderer.domElement.width === 960 &&
          __app.renderer.domElement.height === 540,
      );
      const startup = await page.evaluate(() => ({
        settings: __app.S,
        viewport: [innerWidth, innerHeight],
        frames: __app.renderer.info.render.frame,
      }));
      assert.equal(startup.settings.events, 2);
      assert.equal(startup.settings.fps, 30);
      for (const [Name, Value] of [
        ['people', 40],
        ['cats', 6],
        ['dogs', 5],
      ])
        send(12, { Name, Value, Step: 1 });
      send(12, { Name: 'music', Value: 1, Step: 1 });
      send(12, { Name: 'volume', Value: 22, Step: 1 });
      send(12, { Name: 'snow', Value: 870, Step: 1 });
      send(12, { Name: 'events', Value: 3, Step: 1 });
      send(12, { Name: 'fps', Value: 60, Step: 1 });
      await page.waitForFunction(
        () =>
          __app.S.people === 40 &&
          __app.S.cats === 6 &&
          __app.S.dogs === 5 &&
          __app.S.snow === 870 &&
          __app.S.volume === 22 &&
          __app.S.music &&
          __app.S.events === 3 &&
          __app.S.fps === 60,
      );
      if (run === 0)
        await page.screenshot({ path: path.join(out, 'lively.png') });
      const before = await page.evaluate(
        () => __app.renderer.info.render.frame,
      );
      await wait(1200);
      const frames =
        (await page.evaluate(() => __app.renderer.info.render.frame)) - before;
      assert.ok(frames > 25);
      runs.push({
        startup,
        renderPassesIn1200ms: frames,
        ipcProperties: await page.evaluate(() => __app.S),
      });
    } finally {
      if (proc.exitCode === null) {
        send(5);
        await wait(900);
        if (proc.exitCode === null) proc.kill();
      }
    }
  }
  await fs.writeFile(
    path.join(out, 'lively-test.json'),
    JSON.stringify(runs, null, 2),
  );
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
