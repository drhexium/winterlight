// Rebuild the multi-resolution Windows icon with playwright-core and Chrome.
const fs = require('node:fs');
const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  try {
    const p = await b.newPage();
    const svg = fs.readFileSync(__dirname + '/Winterlight.svg', 'utf8');
    const sizes = [16, 20, 24, 32, 40, 48, 64, 96, 128, 256];
    const head = Buffer.alloc(6 + sizes.length * 16);
    head.writeUInt16LE(1, 2);
    head.writeUInt16LE(sizes.length, 4);
    let offset = head.length;
    const chunks = [head];
    for (const [i, size] of sizes.entries()) {
      await p.setViewportSize({ width: size, height: size });
      await p.setContent('<style>body{margin:0}svg{display:block}</style>' + svg);
      const png = await p.screenshot({ omitBackground: true });
      const entry = 6 + 16 * i;
      head[entry] = head[entry + 1] = size % 256;
      head.writeUInt16LE(1, entry + 4);
      head.writeUInt16LE(32, entry + 6);
      head.writeUInt32LE(png.length, entry + 8);
      head.writeUInt32LE(offset, entry + 12);
      chunks.push(png);
      offset += png.length;
    }
    fs.writeFileSync(__dirname + '/Winterlight.ico', Buffer.concat(chunks));
  } finally { await b.close(); }
})();
