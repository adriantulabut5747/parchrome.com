import { createRequire } from 'module'; import fs from 'fs';
const { chromium } = createRequire('C:/Users/adrian/Downloads/parchrome.com/package.json')('playwright-core');
const D='C:/Users/adrian/AppData/Local/Temp/hk-map/', b=await chromium.launch({channel:'chrome'}), out=[]; setTimeout(()=>{fs.writeFileSync(D+'see.txt',out.join('\n')+'\nTIMEOUT');process.exit(1)},85000);
await Promise.all([[1366,768,'hk'],[390,844,'hk']].map(async([w,h,g])=>{ const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:w<900?2:1}); p.on('pageerror',e=>out.push(w+' ERR '+e.message.slice(0,300))); p.on('console',m=>m.type()==='error'&&out.push(w+' con '+m.text().slice(0,200)));
 try{ await p.goto('http://localhost:5174/hollow-knight/map',{timeout:60000}); await p.waitForSelector('.aa-over'); await p.waitForTimeout(5000); await p.screenshot({path:`${D}s${w}.png`});
 await p.evaluate(()=>[...document.querySelectorAll('.aa-all')][0].click()); await p.waitForTimeout(1500); await p.screenshot({path:`${D}s${w}-all.png`});
 for(let i=0;i<2;i++) await p.locator('.aa-zoom button').first().click({delay:20}).then(()=>p.waitForTimeout(700)); await p.waitForTimeout(1500); await p.screenshot({path:`${D}s${w}-zoom.png`}); }catch(e){out.push('FAIL '+w+' '+e.message.slice(0,300))} })); fs.writeFileSync(D+'see.txt',out.join('\n')+'\nend'); process.exit(0);
