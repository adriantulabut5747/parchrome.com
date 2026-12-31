import { createRequire } from 'module';
const { chromium } = createRequire('C:/Users/adrian/Downloads/parchrome.com/package.json')('playwright-core'); setTimeout(()=>{console.log('TIMEOUT');process.exit(1)},58000);
const b=await chromium.launch({channel:'chrome'}), p=await b.newPage({viewport:{width:1366,height:768}}); p.on('pageerror',e=>console.log('ERR',e.message.slice(0,300)));
await p.goto('http://localhost:5174/hollow-knight/map?pin=bench-basin-toll',{timeout:40000,waitUntil:'domcontentloaded'}); await p.waitForSelector('.aa-pin'); await p.waitForTimeout(1500); await p.getByRole('button',{name:'Real rooms'}).click(); await p.waitForTimeout(3000);
const frames=l=>p.evaluate(async l=>{ const c=document.querySelector('.aa-stage canvas'); const t=[]; let a=performance.now(); for(let i=0;i<40;i++){ if(l==='zoom') c.dispatchEvent(new WheelEvent('wheel',{deltaY:i<20?-60:60,clientX:900,clientY:400,bubbles:true,cancelable:true})); await new Promise(r=>requestAnimationFrame(r)); const n=performance.now(); t.push(n-a); a=n; } t.sort((x,y)=>x-y); return [l,'middle',t[20].toFixed(0),'worst',t[39].toFixed(0)].join(' '); },l);
console.log(await frames('still')); console.log(await frames('zoom'));
const got=[]; p.on('response',r=>{ if(/avif/.test(r.url())) got.push(r.status()+' '+r.url().split('/').slice(-2).join('/')); });
for(let i=0;i<4;i++){ const t=Date.now(); await p.evaluate(()=>document.querySelector('.aa-zoom button').click()); await p.waitForTimeout(700); console.log('click',Date.now()-t); }
console.log(got.join(' | ')); await p.waitForTimeout(5000); console.log('later',got.length); await p.screenshot({path:'C:/Users/adrian/AppData/Local/Temp/hk-map/r-pc3.png'}); process.exit(0);
