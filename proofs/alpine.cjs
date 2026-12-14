const {chromium}=require('playwright-core');
const path=require('path');
(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-gpu']});try{
const p=await b.newPage({viewport:{width:960,height:540}});
p.on('pageerror',console.error);p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(-800))});
await p.goto(require('url').pathToFileURL(path.resolve('winterlight/index.html')).href+'?ui=0');
await p.waitForFunction(()=>window.__app?.renderer.info.render.frame>12);
for(const key of ['village','gate','rink']){await p.evaluate(k=>__app.goView(k),key);await p.waitForTimeout(1400);await p.screenshot({path:path.join(__dirname,'alpine-'+key+'.png')});}
}finally{await b.close()}})()
