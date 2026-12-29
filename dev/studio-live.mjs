// Opens the published live view like a stranger, on both shapes: pictures, frame rate, errors. node dev/studio-live.mjs
import { chromium } from 'playwright-core'; import { lock } from '../tools/browser-lock.mjs';
await lock({maxHoldMs:120000}); const b = await chromium.launch({ channel:'chrome', headless:true, args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist','--mute-audio'] });
for (const [n,w,h] of [['desk',1280,720],['phone',390,844]]) { const c = await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:n==='phone'?2:1}), p = await c.newPage(); const bad=[]; p.on('pageerror',e=>bad.push(e.message)); p.on('response',r=>{if(r.status()>=400)bad.push(r.status()+' '+r.url());});
 await p.goto('https://aidanallman.github.io/tiptoe/studio/'); for (let i=0;i<3;i++){ await p.waitForTimeout(6000); await p.screenshot({path:`.tmp/juno/st-${n}-${i}.png`}); }
 const f = await p.evaluate(()=>new Promise(r=>{let k=0,t=performance.now();const g=()=>{if(++k===120)r(120000/(performance.now()-t));else requestAnimationFrame(g)};requestAnimationFrame(g)})); console.log(n,'fps',f.toFixed(0),'errors',bad); await c.close(); }
await b.close(); process.exit(0);
