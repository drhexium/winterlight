const { chromium } = require('playwright-core'),
  fs = require('fs'),
  path = require('path');
(async () => {
  const browser = await chromium.launch({
    channel: 'chrome',
    args: ['--enable-gpu', '--enable-webgl-developer-extensions'],
  });
  try {
    const p = await browser.newPage({
      viewport: { width: 1920, height: 1080 },
    });
    p.on('pageerror', console.error);
    p.on('console', (m) => {
      if (m.type() === 'error') console.error(m.text());
    });
    const results = [];
    for (const q of process.argv.slice(2)) {
      if (q === 'baseline' && !process.env.WINTERLIGHT_BASELINE)
        throw Error('Set WINTERLIGHT_BASELINE to the old wallpaper.html');
      await p.goto(
        require('url').pathToFileURL(
          q === 'baseline'
            ? process.env.WINTERLIGHT_BASELINE
            : path.resolve(__dirname, '../wallpaper.html'),
        ).href +
          '?px=0&auto=0&quality=' +
          q,
      );
      await p.waitForFunction(
        () => window.__app?.renderer.info.render.frame > 130,
      );
      const data = await p.evaluate(async () => {
        const { renderer: r } = __app,
          gl = r.getContext(),
          ext = gl.getExtension('EXT_disjoint_timer_query_webgl2'),
          debug = gl.getExtension('WEBGL_debug_renderer_info');
        const gpu = debug && gl.getParameter(debug.UNMASKED_RENDERER_WEBGL);
        const times = [],
          queue = [];
        let count = 0,
          tris = 0,
          draws = 0,
          query;
        const old = r.render.bind(r);
        r.render = (scene, cam) => {
          if (ext && !query && queue.length < 30) {
            query = gl.createQuery();
            gl.beginQuery(ext.TIME_ELAPSED_EXT, query);
          }
          old(scene, cam);
          tris += r.info.render.triangles;
          draws += r.info.render.calls;
          if (r.getRenderTarget()) return;
          count++;
          if (query) {
            gl.endQuery(ext.TIME_ELAPSED_EXT);
            queue.push(query);
            query = null;
          }
          if (ext && gl.getParameter(ext.GPU_DISJOINT_EXT)) {
            queue.forEach((q) => gl.deleteQuery(q));
            queue.length = 0;
            times.length = 0;
          }
          while (
            queue.length &&
            gl.getQueryParameter(queue[0], gl.QUERY_RESULT_AVAILABLE)
          ) {
            const q = queue.shift();
            times.push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6);
            gl.deleteQuery(q);
          }
        };
        const t = performance.now();
        await new Promise((done) => setTimeout(done, 6000));
        const seconds = (performance.now() - t) / 1000;
        r.render = old;
        queue.forEach((q) => gl.deleteQuery(q));
        return {
          gpu,
          buffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
          seconds,
          count,
          fps: count / seconds,
          avgTriangles: Math.round(tris / count),
          avgDraws: Math.round(draws / count),
          samples: times.length,
          gpuMs: times.length
            ? times.reduce((a, b) => a + b) / times.length
            : null,
          active: __app.performanceState?.(),
        };
      });
      results.push({ q, ...data });
      console.log(q, data.gpuMs, data.fps);
      fs.writeFileSync(
        path.join(__dirname, 'quality-runs.json'),
        JSON.stringify(results, null, 2),
      );
      fs.writeFileSync(
        path.join(__dirname, 'quality-' + q + '.json'),
        JSON.stringify(data, null, 2),
      );
      await p.screenshot({
        path: path.join(__dirname, 'quality-' + q + '.png'),
      });
    }
  } finally {
    await browser.close();
  }
})();
