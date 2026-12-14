const {chromium}=require('playwright-core');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 try{
  const p=await b.newPage();
  const source=fs.readFileSync(path.join(__dirname,'../src/carols.js'),'utf8')
    .replace('export function carols','function carols')
    .replace('ctx = new AudioContext();','ctx = window.preview = new OfflineAudioContext(1,44100*7,44100);')
    .replace('ctx.currentTime + 0.65','ctx.currentTime + 7')
    .replace('ctx.resume().catch(()=>{});','')
    .replace('timer = setInterval(schedule, 180);','');
  await p.addScriptTag({content:source});
  const data=await p.evaluate(async()=>{
    carols().set(true,80);
    const samples=(await preview.startRendering()).getChannelData(0);
    return Array.from(samples);
  });
  const result=require('node:child_process').spawnSync('ffmpeg',['-v','error','-y','-f','f32le','-ar','44100','-ac','1','-i','-','-af','afade=t=out:st=5:d=1','-t','6',path.join(__dirname,'carols.m4a')],{input:Buffer.from(Float32Array.from(data).buffer),windowsHide:true});
  if(result.status)throw Error(result.stderr.toString());
 }finally{await b.close()}
})();
