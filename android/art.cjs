// Run from the repository root after npm run build, with Chrome and playwright-core.
const { chromium } = require('playwright-core');
const path = require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-gpu']});
 try{
 const p=await b.newPage();
 for(const [scene,cam] of [['village','&zoom=.67&panx=31&pany=3&yaw=.05&elev=-.03'],['camp','&zoom=.365&panx=14&pany=-5&yaw=0&elev=-.065'],['fireside','&zoom=1.667']]){
 for(const wide of [false,true]){
 await p.setViewportSize(wide?{width:1280,height:720}:{width:720,height:1600});
 await p.goto(require('url').pathToFileURL(path.resolve('wallpaper.html')).href+'?auto=0&snow=0&dof=20&scene='+scene+(wide?'':cam));
 await p.waitForFunction(()=>window.__app?.renderer.info.render.frame>15&&(!__app.world.isRoom||__app.world.ready));
 for(const hour of [22,12,18]){
 await p.evaluate(h=>livelyPropertyListener('hour',h),hour);
 await p.waitForTimeout(600);
 await p.screenshot({path:__dirname+'/src/main/res/drawable-nodpi/'+scene+'_'+hour+(wide?'_wide':'')+'.jpg',quality:92});
 }
 }
 }
 const icon=require('node:fs').readFileSync('installer/Winterlight.ico');
 const offset=icon.readUInt32LE(6+16*(icon.readUInt16LE(4)-1)+12);
 require('node:fs').writeFileSync(__dirname+'/src/main/res/drawable-nodpi/chalet.png',icon.subarray(offset));
 }finally{await b.close()}
})();
