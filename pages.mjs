import { readFile, mkdir, writeFile, copyFile, cp } from 'node:fs/promises';

const repo = 'https://github.com/drhexium/winterlight';
const home = 'https://drhexium.github.io/winterlight/';
const page = (await readFile('index.html', 'utf8'))
  .replace('<style>', `
  <meta name="description" content="Explore an Alpine Christmas village, gather around a fire at a snowy forest camp or settle in by the hearth on Christmas Eve. Play every scene in 3D or download the Android or Windows wallpaper.">
  <meta property="og:title" content="Winterlight · Alpine village, forest camp and fireside">
  <meta property="og:image" content="${home}preview.png">
  <meta property="og:url" content="${home}">
  <link rel="icon" href="icon.png">
  <style>
    nav {position:fixed;left:30px;top:24px;display:flex;align-items:center;gap:12px;z-index:5;
      border-radius:999px;padding:9px 18px;background:#fbf1dc;border:2px solid #3a2318;
      box-shadow:inset 0 0 0 2px #fbf1dc,inset 0 0 0 3px #b3843a,0 6px 16px rgba(14,6,24,.5);
      font-size:14px;font-weight:800}
    nav a {color:#8f2133;text-decoration:none}
    nav a:last-child {color:#245441;border-left:1px solid #b3843a;padding-left:12px}
    nav a {position:relative}
    nav a::after {content:'';position:absolute;inset:-12px -6px}
    nav a:first-child::after {left:-20px} nav a:last-child::after {right:-20px}
    /* on phones the settings box spans the whole width: let taps through its empty part */
    #hud-wrap {pointer-events:none} #hud-wrap > * {pointer-events:auto}
    nav a:hover, nav a:focus-visible {text-decoration:underline}
    @media(max-width:510px){nav a:last-child{display:none}nav a:first-child::after{right:-20px}nav{font-size:13px;left:20px}}
    @media(max-width:350px){nav{padding:9px 10px;left:14px}nav a:first-child::after{left:-12px;right:-12px}}
    #fallback{display:block;width:100vw;height:100vh;object-fit:cover}
    #fallback[hidden],nav[hidden]{display:none}
  `)
  .replace('<canvas id="c"></canvas>',`<canvas id="c"></canvas>
  <nav aria-label="Winterlight">
    <a href="${repo}/releases/latest" target="_blank" rel="noopener">↓ Get wallpaper</a>
    <a href="${repo}" target="_blank" rel="noopener">GitHub</a>
  </nav>`)
  .replace('<script src="dist/bundle.js"></script>',`
  <script src="bundle.js?v=3.0.1"></script>
  <script>
    const params=new URLSearchParams(location.search);
    if(/Android/i.test(navigator.userAgent)){
      const link=document.querySelector('nav a');
      link.textContent='↓ Android APK';
      link.href='${repo}/releases/download/android-v1.4.1/Winterlight.apk';
    }
    if(params.get('ui')==='0')document.querySelector('nav').hidden=true;
    if(window.__app){
      if(!params.has('panel'))window.__app.setPanelOpen(false);
    }else{
      document.querySelector('#hud-wrap').hidden=true;
      document.querySelector('#hud-wrap').style.display='none';
      document.querySelector('#c').style.display='none';
      const fallback=new Image();
      fallback.id='fallback';
      const [src,alt]={camp:['camp.png','Winterlight forest camp'],fireside:['fireside.png','Winterlight fireside']}[{1:'camp',2:'fireside'}[params.get('scene')]??params.get('scene')]??['preview.png','Winterlight Christmas village'];
      fallback.src=src;
      fallback.alt=alt;
      document.body.append(fallback);
      const hint=document.querySelector('#hint');
      hint.textContent='Still preview · Enable WebGL 2 for the animated scene';
      hint.classList.add('active');
    }
  </script>`);
await mkdir('docs',{recursive:true});
await writeFile('docs/index.html', page);
await writeFile('docs/.nojekyll','');
await copyFile('dist/bundle.js','docs/bundle.js');
await copyFile('proofs/quality-2.png','docs/preview.png');
await copyFile('proofs/camp-1080p.png','docs/camp.png');
await copyFile('proofs/fireside.png','docs/fireside.png');
await copyFile('thumb.png','docs/icon.png');
await copyFile('THIRD-PARTY-NOTICES.txt','docs/THIRD-PARTY-NOTICES.txt');
await cp('carols','docs/carols',{recursive:true});
