// Entry point for the packaged, offline desktop-mode renderer.
(() => {
  const fail = () => console.warn('winterlight:fallback');
  const canvas = document.getElementById('c');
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
