// Compare identical frames with and without snow. readPixels starts at the bottom.
const {chromium}=require('playwright-core');
const path=require('path'),fs=require('fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu']});
 try{
 const page=await browser.newPage({viewport:{width:960,height:540}});
 page.on('pageerror',console.error);
 page.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(-800))});
 await page.addInitScript(()=>{window.requestAnimationFrame=fn=>{window.frameFn=fn;return 1}});
 await page.goto(require('url').pathToFileURL(path.resolve(__dirname,'../index.html')).href+'?ui=0');
 const report=await page.evaluate(()=>{
 const {world,renderer:r,cam,scene,S}=__app;
 let now=performance.now(),hdr;
 const gl=r.getContext(),render=r.render.bind(r);
 const pixels=()=>{const p=new Uint8Array(960*540*4);gl.readPixels(0,0,960,540,gl.RGBA,gl.UNSIGNED_BYTE,p);return p};
 const rows={};let sum;
 r.render=(s,c)=>{
    if(s===scene&&c===cam)hdr=r.getRenderTarget();
    render(s,c);
    if(r.getRenderTarget()||!sum)return;
    const wet=pixels();
    world.snow.visible=false;
    r.setRenderTarget(hdr);r.setClearColor(0,0);r.clear();render(scene,cam);
    r.setRenderTarget(null);r.setClearColor(0,1);r.clear();render(s,c);
    world.snow.visible=true;
    const dry=pixels();
    for(let i=0;i<wet.length;i+=4){
      if(wet[i+1]-dry[i+1]>24)sum[2-Math.floor(i/(4*960*180))]++;
    }
 };
 for(const [name,zoom,yawU,elevU,panX,panY,snow] of [
 ['town',.54,.085,-.07,26,6,220],['storm',.54,.085,-.07,26,6,1100],
 ['rink',.31,.41,-.021,-50,20,220],['shops',.155,.1,-.1,-56,50,220],['clear',.54,.085,-.07,26,6,0]]){
   Object.assign(S,{zoom,yawU,elevU,panX,panY,snow});
   sum=[0,0,0];
   for(let j=0;j<8;j++){world.snow.material.uniforms.uWind.value.x+=4;window.frameFn(now+=80)}
   rows[name]=sum.map(n=>Math.round(n/8));
 }
 return rows;
 });
 console.log(report);
 fs.writeFileSync(path.join(__dirname,process.argv[2]==='before'?'snow-before.json':'snow-after.json'),JSON.stringify(report,null,2));
 }finally{await browser.close()}
})();
