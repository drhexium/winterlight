import { readFile, mkdir, writeFile, copyFile } from 'node:fs/promises';

const repo = 'https://github.com/drhexium/winterlight';
const home = 'https://drhexium.github.io/winterlight/';
const page = (await readFile('index.html', 'utf8'))
  .replace('<style>', `
  <meta name="description" content="Explore a snowy Christmas market, skating pond and candlelit Alpine village. Watch the night unfold in 3D or download the Windows wallpaper.">
  <meta property="og:title" content="Winterlight · An Alpine Christmas">
  <meta property="og:image" content="${home}preview.png">
  <meta property="og:url" content="${home}">
  <link rel="icon" href="icon.png">
  <style>
    nav {position:fixed;left:14px;top:14px;display:flex;align-items:center;gap:12px;
      border-radius:24px;padding:7px 14px;background:#09112ace;border:1px solid #ffffff35;
      backdrop-filter:blur(10px);font-size:13px;font-weight:600;z-index:5}
    nav a {color:#ffd978;text-decoration:none}
    nav a:last-child {color:#e6efff;border-left:1px solid #ffffff35;padding-left:12px}
    nav a:hover, nav a:focus-visible {text-decoration:underline}
    @media(max-width:510px){nav a:last-child{display:none}nav{font-size:12px}}
    #fallback{display:block;width:100vw;height:100vh;object-fit:cover}
    #fallback[hidden],nav[hidden]{display:none}
  `)
  .replace('<canvas id="c"></canvas>',`<canvas id="c"></canvas>
  <nav aria-label="Winterlight">
    <a href="${repo}/releases/latest" target="_blank" rel="noopener">↓ Get wallpaper</a>
    <a href="${repo}" target="_blank" rel="noopener">GitHub</a>
  </nav>`)
  .replace('<script src="dist/bundle.js"></script>',`
  <script src="bundle.js"></script>
  <script>
    const params=new URLSearchParams(location.search);
    if(params.get('ui')==='0')document.querySelector('nav').hidden=true;
    if(window.__app){
      if(!params.has('panel'))window.__app.setPanelOpen(false);
    }else{
      document.querySelector('#hud-wrap').hidden=true;
      document.querySelector('#hud-wrap').style.display='none';
      document.querySelector('#c').style.display='none';
      const fallback=new Image();
      fallback.id='fallback';
      fallback.src='preview.png';
      fallback.alt='Winterlight Christmas village';
      document.body.append(fallback);
      const hint=document.querySelector('#hint');
      hint.textContent='Still preview · Enable WebGL 2 for the animated village';
      hint.classList.add('active');
    }
  </script>`);
await mkdir('docs',{recursive:true});
await writeFile('docs/index.html', page);
await writeFile('docs/.nojekyll','');
await copyFile('dist/bundle.js','docs/bundle.js');
await copyFile('proofs/quality-2.png','docs/preview.png');
await copyFile('thumb.png','docs/icon.png');
await copyFile('THIRD-PARTY-NOTICES.txt','docs/THIRD-PARTY-NOTICES.txt');
