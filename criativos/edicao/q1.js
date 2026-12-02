const { chromium } = require('playwright');
const fs=require('fs');
(async()=>{const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
const p=await ctx.newPage();
await p.goto('https://noites-de-sossego.vercel.app/',{waitUntil:'networkidle'});
await p.waitForTimeout(2500);
const cdp=await ctx.newCDPSession(p); const frames=[];
cdp.on('Page.screencastFrame',async f=>{frames.push({t:f.metadata.timestamp,d:f.data}); await cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{});});
await cdp.send('Page.startScreencast',{format:'jpeg',quality:92,maxWidth:780,maxHeight:1688,everyNthFrame:1});
await p.waitForTimeout(1800);
// toque visível: pequeno círculo onde clica
const tap=async(loc)=>{const bb=await loc.boundingBox(); if(!bb) return; await p.evaluate(([x,y])=>{const d=document.createElement('div');d.style.cssText=`position:fixed;left:${x-22}px;top:${y-22}px;width:44px;height:44px;border-radius:50%;background:rgba(142,134,200,.45);z-index:99999;pointer-events:none;transition:all .45s;`;document.body.appendChild(d);setTimeout(()=>{d.style.transform='scale(1.6)';d.style.opacity='0'},60);setTimeout(()=>d.remove(),600)},[bb.x+bb.width/2,bb.y+bb.height/2]); await p.waitForTimeout(220); await loc.click({force:true});};
await tap(p.getByText('6 a 12 meses').first()); await p.waitForTimeout(2600);
await tap(p.getByText(/CONTINUAR MEU TESTE/i).first()); await p.waitForTimeout(2200);
await tap(p.getByText('Só dorme no colo').first()); await p.waitForTimeout(2000);
await tap(p.getByText(/No colo ou sendo embalado/).first()); await p.waitForTimeout(2200);
await cdp.send('Page.stopScreencast');
let i=0; const t0=frames[0].t; const idx=[];
for(const f of frames){const n=`q1/f/${String(i).padStart(4,'0')}.jpg`; fs.writeFileSync(n,Buffer.from(f.d,'base64')); idx.push(`${n} ${(f.t-t0).toFixed(3)}`); i++;}
fs.writeFileSync('q1/idx.txt',idx.join('\n')); console.log(frames.length,'frames',(frames.at(-1).t-t0).toFixed(1),'s');
await b.close();})();
