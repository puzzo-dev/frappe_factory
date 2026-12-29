// node click.mjs DIR part parts  -> click{part}.json: presses every control, checks every link
import {boot,tick} from './lib.mjs'; import fs from 'fs'; const dir=process.argv[2],K=+process.argv[3],N=+process.argv[4]; const only=process.argv.slice(5);
const names=only.length?only:fs.readdirSync(dir).filter(f=>f.endsWith('.html')).map(f=>f.slice(0,-8)); const have=new Set(fs.readdirSync(dir)); const out={};
for(const n of names.filter((_,i)=>only.length||i%N==K)){ const b=await boot(`${dir}/${n}.dc.html`); const d=b.doc,W=b.win; const o=out[n]={errs:[],dead:[],badlink:[],nested:[],n:0,links:0};
 const lab=e=>(e.getAttribute('aria-label')||e.textContent.trim()||e.className||'').replace(/\s+/g,' ').slice(0,50); const snap=()=>d.querySelector('.kroot').outerHTML+[...d.querySelectorAll('input,textarea')].map(i=>i.value).join('|');
 const clean=async()=>{ for(let i=0;i<4;i++){ const s=d.querySelector('.kscrim')||d.querySelector('.menu-scrim'); if(!s) break; s.click(); await tick(1);} const t=d.querySelector('.ktoast button[aria-label=Dismiss]'); if(t){t.click(); await tick(1);} };
 await clean();
 [...d.querySelectorAll('a[href]')].filter(a=>!a.classList.contains('kgo')).forEach(a=>{ o.links++; const h=a.getAttribute('href'); if(!have.has(h)) o.badlink.push(h+'|'+lab(a)); if(a.querySelector('button,input,a')) o.nested.push(lab(a)); });
 d.querySelectorAll('button button,button a,button input').forEach(a=>o.nested.push('b:'+lab(a)));
 const els=[...d.querySelectorAll('button,[role=button]')]; 
 for(const e of els){ if(!e.isConnected||e.disabled||e.closest('a[href]')) continue; o.n++; const l=lab(e); if(/^\d$/.test(l)){ for(const x of ['Clear','Backspace','Delete last digit','Delete','Back']){ const q=[...d.querySelectorAll('button')].find(z=>lab(z)===x&&z.classList.contains('key')); if(q) for(let i=0;i<6;i++){q.click(); await tick(1);} } } const before=snap();
   try{ if(e.namespaceURI.includes('svg')){ e.dispatchEvent(new W.KeyboardEvent('keydown',{key:e.classList.contains('cn')?'Enter':'ArrowRight',bubbles:true})); } else e.click(); await tick(1);}catch(x){o.errs.push(l+': '+x.message)}
   if(!b.nav&&snap()===before&&!(e.classList.contains('on')||e.classList.contains('sel')||e.getAttribute('aria-selected')==='true')) o.dead.push(l);
   if(/Publish|sidebar/.test(l)&&0) {}
   await clean(); }
 for(const i of d.querySelectorAll('input,textarea')){ const p=Object.getOwnPropertyDescriptor(i.tagName==='TEXTAREA'?W.HTMLTextAreaElement.prototype:W.HTMLInputElement.prototype,'value').set; o.n++; p.call(i,'zz9'); i.dispatchEvent(new W.Event('input',{bubbles:true})); await tick(1); if(i.isConnected&&i.value!=='zz9'&&!/^[XY]$/.test(i.getAttribute('aria-label'))) o.dead.push('input '+lab(i)); }
 o.errs.push(...b.errors); b.win.close(); }
fs.writeFileSync(`click${K}.json`,JSON.stringify(out)); process.exit(0)
