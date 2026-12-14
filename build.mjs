import {readFile,writeFile} from 'node:fs/promises';
import { build, context } from 'esbuild';

const watch = process.argv.includes('--watch');
const opts = {
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  outfile: 'dist/bundle.js',
  minify: true,
  sourcemap: false,
  target: 'es2020',
  logLevel: 'info',
};

if (watch) {
  const ctx = await context(opts);
  await ctx.watch();
  console.log('Watching src/ for changes...');
} else {
  await build(opts);
}

const standalone=await readFile('index.html','utf8');
await writeFile('wallpaper.html',standalone.replace('<body>', '<body data-wallpaper>'));
