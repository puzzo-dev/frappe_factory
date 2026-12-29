// node audit.mjs DIR K N  -> audit{K}.json : one entry per screen, one list of failures per rule
import {boot,snap,renderer,tick} from './lib.mjs'; import {cascade,rgb,over,ratio} from './cas.mjs'; import fs from 'fs';
const dir=process.argv[2],K=+process.argv[3],N=+process.argv[4],only=process.argv.slice(5); const names=(only.length?only:fs.readdirSync(dir).filter(f=>f.endsWith('.dc.html')).map(f=>f.slice(0,-8)).filter((_,i)=>i%N==K)); const out={};
const SIZES=new Set([10,11,12,13,14,15,16,17,18,20,24,28,30]);
for(const n of names){ const raw=fs.readFileSync(`${dir}/${n}.dc.html`,'utf8'); const o=out[n]={f:{},n:{}}; const bad=(r,x)=>{(o.f[r]??=[]).push(x)}, cnt=(r,k=1)=>{o.n[r]=(o.n[r]||0)+k};
 const [,w,h]=/"width": ?(\d+), "height": ?(\d+)/.exec(raw).map(Number);
 for(const th of ['light','dark']){ const b=await boot(`${dir}/${n}.dc.html`,{storage:th==='dark'?{'ff.theme':'dark'}:{}}); const d=b.doc, root=d.querySelector('.kroot'); const kind=root.classList.contains('phone')?'phone':root.classList.contains('kio')?'kiosk':'desk'; o.kind=kind;
  const css=[...d.querySelectorAll('style')].map(s=>s.textContent).join('\n'); const C=cascade(d,css,root); const PB=[...css.matchAll(/([^{}]+)::?before\{/g)].map(m=>m[1].trim().split(',').pop()).filter(q=>{try{d.querySelector(q);return 1}catch{return 0}});
  const res=(e,v,i=0)=>{ if(!v||i>6) return v; return v.replace(/var\((--[\w-]+)(?:,([^)]*))?\)/g,(z,a,f)=>res(e,C.inh(e,a)??f??'',i+1)); };
  const hidden=e=>{ for(let x=e;x&&x!==root.parentElement;x=x.parentElement){ if(C.get(x,'display')==='none'||C.get(x,'visibility')==='hidden') return true; } return false; };
  const lab=e=>((e.getAttribute('aria-label')||e.textContent||e.className||'')+'').trim().replace(/\s+/g,' ').slice(0,44);
  const all=[...root.querySelectorAll('*')].filter(e=>!/^(style|script|path|circle|rect|line|g|use|defs|symbol|title)$/i.test(e.tagName));
  const bgOf=e=>{ const st=[]; for(let x=e;x&&x.nodeType===1;x=x.parentElement){ let v=C.get(x,'background-color'), g=C.get(x,'background'); v=res(x,g||v||''); if(v){ const m=/(oklch\([^)]*\)|#[0-9a-f]{3,8}\b|transparent|white)/i.exec(v); const c=m&&rgb(m[1]); if(c&&c[3]>0){ st.push(c); if(c[3]===1) break; } } if(x.tagName==='BUTTON'&&!v) {} } let r=[1,1,1,1]; if(th==='dark') r=rgb('oklch(0.205 0 0)'); for(const c of st.reverse()) r=c[3]===1?c:over(c,r); return r; };
  // layout boxes
  let box=new Map(); { const r=await renderer(); const {html,css:cs}=snap(d,h); const m=await r.measure(html,{width:w,height:h,css:[cs]}); let mp; const kidsOf=el=>[...el.children].flatMap(c=>/^(style|script|br)$/i.test(c.tagName)||C.get(c,'display')==='none'?[]:C.get(c,'display')==='contents'||c.style?.display==='contents'?kidsOf(c):[c]);
   const map=(el,node)=>{ mp.set(el,node); if(el.tagName.toLowerCase()==='svg') return; let ch=kidsOf(el); if(ch.length!==node.children.length){ const nt=[...el.childNodes].filter(t=>t.nodeType===3&&t.textContent.trim()).length; if(nt&&ch.length+nt===node.children.length){ let i=0; for(const t of el.childNodes){ if(t.nodeType===3){ if(t.textContent.trim()) i++; } else if(ch.includes(t)) map(t,node.children[i++]); } return; } const dx=node.children.length-ch.length; if(dx>0&&dx<3&&ch.length){ const pre=PB.some(q=>el.matches(q))?1:0; ch.forEach((c,i)=>map(c,node.children[i+pre])); return; } if(ch.length&&!kidsOf(el).every(c=>/sc-interp/.test(c.className))) miss.push(el.className+' '+ch.length+'/'+node.children.length); return; } ch.forEach((c,i)=>map(c,node.children[i])); };
   let miss; for(const t of [m,m.children[0]]){ if(!t) continue; mp=new Map(); miss=[]; map(root,t); if(mp.size>box.size){ box=mp; o.miss=miss.slice(0,6);} } }
  const B=e=>{ const q=box.get(e); return q&&{w:q.width,h:q.height,x:q.transform[4],y:q.transform[5]}; };
  // 1 text: size and contrast
  const tw=d.createTreeWalker(root,4); const seen=new Set(); while(tw.nextNode()){ const t=tw.currentNode; if(!t.textContent.trim()) continue; const e=t.parentElement; if(seen.has(e)||e.closest('[aria-hidden=true]')||/^(STYLE|SCRIPT|TITLE)$/i.test(e.tagName)||hidden(e)) continue; seen.add(e);
   const svg=e.closest('svg'); let fs_=(parseFloat(C.inh(e,'font-size')||14)||14), col, scale=1; if(svg){ for(let x=e;x&&x!==svg.parentElement;x=x.parentElement){ const v=C.get(x,'font-size')||x.getAttribute('font-size'); if(v){fs_=parseFloat(v);break;} } const vb=(svg.getAttribute('viewBox')||'').split(/\s+/).map(Number), bb=B(svg); if(vb.length===4&&bb) scale=Math.min(bb.w/vb[2],bb.h/vb[3]); for(let x=e;x&&x!==svg.parentElement;x=x.parentElement){ const v=C.get(x,'fill')||x.getAttribute('fill'); if(v&&v!=='none'){col=v;break;} } }
   col=col||C.inh(e,'color'); if(col==='inherit') col=C.inh(e.parentElement,'color'); if(col==='currentColor') col=C.inh(e,'color'); const c=rgb(res(e,col)); const px=fs_*scale; const small=e.closest('.bd,.av,.kbd,.logo,.nb,.mk,.badge')||/^[A-Z0-9?]{1,3}$/.test(e.textContent.trim());
   if(th==='light'){ cnt('text'); if(px<11.95&&!small) bad(svg?'text12svg':'text12',`${px.toFixed(1)} ${lab(e)} .${e.className?.baseVal??e.className}`); if(!svg&&!SIZES.has(fs_)) bad('scale',`${fs_} ${lab(e)}`); const fw=C.inh(e,'font-weight'); if(fw&&!/^(400|420|500|600|normal|inherit)$/.test(fw)) bad('weight',`${fw} ${lab(e)}`); }
   if(c&&!(svg&&/ink-base|surface-base/.test(col))&&!e.closest('[disabled],[aria-disabled=true],.sep')&&!/^[\/·—]$/.test(t.textContent.trim())){ cnt('contrast'); let op=1; for(let x=e;x&&x!==root;x=x.parentElement){ const v=C.get(x,'opacity')||x.getAttribute('opacity'); if(v) op*=parseFloat(v); } const bg=bgOf(e.closest('svg')?.contains(e)&&svg?svg:e); const cc=over([c[0],c[1],c[2],c[3]*op],bg); const r=ratio(cc,bg); const fw=+C.inh(e,'font-weight')||400; const need=px>=24||(px>=18.66&&fw>=600)?3:4.5; if(r<need-.02) bad(svg?'contrastsvg':'contrast',`${th} ${r.toFixed(2)} ${lab(e)} .${e.className?.baseVal??e.className}`); } }
  if(th==='dark'){ b.win.close(); continue; }
  const vis=q=>[...root.querySelectorAll(q)].filter(e=>!hidden(e)); const layer=e=>e.closest('.kdlg')||e.closest('.dialog,.popup,[role=dialog]')||root;
  // 2 colour tokens
  const body=raw.slice(raw.indexOf('</helmet>')); const lit=(body.match(/(?:style|fill|stroke)="[^"]*(?:oklch\(|#[0-9a-f]{3,8}\b|rgb\()[^"]*"/gi)||[]).filter(x=>!/href/.test(x)&&!/#0000|url\(#/.test(x)&&!/^style="width:18px;height:18px;border-radius:4px;background/.test(x)); cnt('tokens'); lit.forEach(x=>bad('tokens',x.slice(0,110)));
  // 3 one primary per layer
  const by=new Map(); vis('.btn.solid').forEach(e=>{ if(e.closest('.empty')||0) {} const l=layer(e); by.set(l,[...(by.get(l)||[]),e]); }); cnt('primary'); for(const [l,x] of by) if(x.length>1) bad('primary',x.map(lab).join(' | '));
  // 4 names
  vis('button,a,input,textarea,[role=button]').forEach(e=>{ cnt('names'); const nm=e.getAttribute('aria-label')||e.textContent.trim()||e.getAttribute('title')||(e.id&&d.querySelector(`label[for=${e.id}]`)?.textContent); if(!nm) bad('names',e.outerHTML.slice(0,120)); });
  // 5 icon-only buttons use one height scale; targets
  vis('.btn').forEach(e=>{ const q=B(e); if(!q) return; cnt('btn'); const ok=kind==='desk'?[24,28,32,36,40]:[40,44,48,52,56,60,64,72]; if(!ok.some(z=>Math.abs(z-q.h)<1)) bad('btnheight',`${q.h} ${lab(e)}`); });
  if(kind!=='desk'){ const min=kind==='kiosk'?47.5:39.5; vis('button,a,input,textarea').forEach(e=>{ if(/scrim|overlay/.test(e.className)||e.disabled||e.closest('[aria-disabled=true]')) return; const f=e.closest('.in')||e.closest('label')||e; const q=B(f); if(!q) {cnt('targetunk'); return;} cnt('target'); if(q.h<min&&!(e.classList.contains('sw')&&e.closest('.divy,.mrow'))) bad('target',`${q.w.toFixed(0)}x${q.h.toFixed(0)} ${lab(e)}`); }); }
  // 6 overflow: text box wider than parent's box / page overflow
  for(const [e,q] of box){ if(!q.runs?.length) continue; const cw=C.get(e,'overflow'); const right=Math.max(...q.runs.map(r=>r.x+r.width)); if(right>q.width+2&&cw!=='hidden'&&C.get(e,'white-space')==='nowrap') bad('overflow',`${right.toFixed(0)}>${q.width.toFixed(0)} ${lab(e)}`); const x=q.transform[4]; if(x+Math.min(right,q.width)>w+1&&!e.closest('[style*=overflow],.scroll,.kan')) bad('offpage',lab(e)); }
  // 7 page header
  if(kind!=='kiosk'){ const p=vis('header.ph,header.mh,.main>.ph'); cnt('header'); if(p.length!==1&&!/^Edge(Login|Pair|Locked)/.test(n)) bad('header',p.length+' headers'); }
  // 8 sidebar
  const s=root.querySelector('nav.side'); if(s){ cnt('sidebar'); o.side=(s.getAttribute('aria-label')+': '+[...s.querySelectorAll('.si .lbl,.slabel')].map(x=>x.textContent.trim()).join('>')); if(s.querySelectorAll('.si.on').length!==1) bad('sidebar','active items '+s.querySelectorAll('.si.on').length); }
  // 9 lists
  vis('.list').forEach(l=>{ if(l.getAttribute('aria-busy')) return; cnt('list'); const hd=l.querySelector('.lh'); if(!hd&&kind==='desk'&&l.children.length>4) bad('listhead',lab(l)); if(hd&&kind==='desk'){ cnt('listdesk'); if(!hd.querySelector('.so')) bad('listsort',lab(hd)); } const c=l.parentElement; });
  // 10 cards of numbers
  cnt('kpi'); vis('.kpi,.ncard,.stat.card').forEach(e=>bad('kpi',lab(e)));
  // 11 alerts
  vis('.alert').forEach(e=>{ if(e.closest('.kdlg')) return; cnt('alert'); if(kind==='desk'&&/red|amber|green|blue/.test(e.className)){ const bg=res(e,C.get(e,'background')||''); const c=rgb(bg); if(c&&(Math.max(...c.slice(0,3))-Math.min(...c.slice(0,3)))>.02) bad('alert',lab(e)); } });
  // 12 dialogs
  vis('.dialog:not([role=region]),[role=dialog]').forEach(e=>{ cnt('dialog'); if(!(e.getAttribute('aria-label')||e.getAttribute('aria-labelledby'))) bad('dialog','no name'); if(e.getAttribute('aria-modal')!=='true') bad('dialog','not modal '+lab(e)); if(e.getAttribute('role')!=='alertdialog'&&![...e.querySelectorAll('button,a')].some(x=>/close/i.test(x.getAttribute('aria-label')||''))) bad('dialog','no close '+lab(e)); const r=/border-radius/.test('')||C.get(e,'border-radius'); if(!/^(12|14|16|20)px/.test(res(e,r||''))) bad('dialog','radius '+r); });
  // 13 tabs
  vis('.tabs,.seg,.tb').forEach(e=>{ const r=e.getAttribute('role')||e.querySelector('[role]')?.getAttribute('role'); cnt('tabs'); if(!r) bad('tabs',lab(e)); const s=[...e.querySelectorAll('[aria-selected=true],[aria-checked=true],[aria-current],[aria-pressed=true],.on')]; if(!s.length) bad('tabs','none selected '+lab(e)); });
  // 14 badges
  vis('.bd').forEach(e=>{ cnt('badge'); (o.badge??=[]).push([lab(e),['red','amber','green','blue','violet','gray','orange'].find(x=>e.classList.contains(x))||'plain']); });
  // 15 empty state text
  vis('.empty').forEach(e=>{ cnt('empty'); if(!e.querySelector('.et,b,h2,h3')) bad('empty',lab(e)); });
  // 16 shells
  if(kind==='phone'){ cnt('nav'); if(!vis('.mn').length&&!vis('.mfoot,.mft,.mbar').length) bad('nav','no bottom bar'); }
  o.box=[box.size,all.length]; o.txt=root.textContent.length; b.win.close(); }
}
fs.writeFileSync(`audit${K}.json`,JSON.stringify(out)); process.exit(0)
