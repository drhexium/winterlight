// Entry point for the packaged, offline desktop-mode renderer.
(() => {
  const fail = () => console.warn('winterlight:fallback');
  const canvas = document.getElementById('c');
  const shade = document.createElement('div');
  shade.style.cssText = 'position:fixed;inset:0;pointer-events:none;background:linear-gradient(#1d143359, #1d143300 13%, #1d143300 71%, #1d143375);transition:opacity .32s';
  document.body.append(shade);
  canvas.style.transition = 'filter .32s';
  window.applyLook = (brightness,contrast,saturation,show,sway) => {
    canvas.style.filter = 'saturate('+saturation+'%) contrast('+contrast+'%) brightness('+brightness+'%)';
    shade.style.opacity = show ? '0' : '1';
    if (window.__app) {
      __app.S.auto = sway;
      __app.S.autoSpeed = show ? 55 : 100;
    }
  };
  canvas.addEventListener('webglcontextlost', fail, { once:true });
  const gl = canvas.getContext('webgl2', { antialias:false, powerPreference:'low-power' });
  if (!gl || !gl.getExtension('EXT_color_buffer_float')) return fail();
  const bundle = document.createElement('script');
  bundle.src = 'dist/bundle.js';
  bundle.onerror = fail;
  bundle.onload = () => {
    if (!window.__app) return fail();
    // The fireside paints its materials first, so wait until a frame is really on screen.
    let frames = 0;
    const check = () => {
      const shown = __app.renderer.info.render.frame && (!__app.world.isRoom || __app.world.ready);
      if (shown && ++frames > 2) return console.info('winterlight:ready');
      requestAnimationFrame(check);
    };
    requestAnimationFrame(check);
  };
  document.body.appendChild(bundle);
})();
