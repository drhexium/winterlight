// Entry point for the packaged, offline desktop-mode renderer.
(() => {
  const fail = () => console.warn('winterlight:fallback');
  const canvas = document.getElementById('c');
  const shade = document.createElement('div');
  shade.style.cssText = 'position:fixed;inset:0;pointer-events:none;background:linear-gradient(#07142c59, #07142c00 13%, #07142c00 71%, #07142c75);transition:opacity .32s';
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
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!__app.renderer.info.render.frame) return fail();
      console.info('winterlight:ready');
    }));
  };
  document.body.appendChild(bundle);
})();
