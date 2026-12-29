import {JSDOM,VirtualConsole} from 'jsdom'; import fs from 'fs'; import {Renderer} from '@takumi-rs/core';
// dc-runtime.js is the canvas's own runtime; save it beside this file from the canvas before running the checks
const RT=fs.readFileSync(new URL('./dc-runtime.js',import.meta.url),'utf8');
export async function boot(file,{storage}={}){
  let src=fs.readFileSync(file,'utf8').replace(/<link[^>]*fonts\.googleapis[^>]*>/,'');
  const errors=[]; const vc=new VirtualConsole(); vc.on('jsdomError',e=>{ if(!/Could not parse CSS|Not implemented: navigation/.test(e.message)) errors.push('jsdom: '+(e.detail?.stack||e.message).slice(0,300))}); vc.on('error',(...a)=>errors.push(a.map(String).join(' ').slice(0,300)));
  src=src.replace('<script src="./support.js"></script>','');
  const dom=new JSDOM(src,{runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc,url:'https://x.test/'+file.split('/').pop()});
  if(storage) for(const k in storage) dom.window.localStorage.setItem(k,storage[k]);
  dom.window.matchMedia??=()=>({matches:false,addEventListener(){},removeEventListener(){}});
  const dir=file.split('/').slice(0,-1).join('/'); dom.window.fetch=async(u)=>{ const p=dir+'/'+decodeURIComponent(String(u).split('/').pop()); return fs.existsSync(p)?{ok:true,status:200,text:async()=>fs.readFileSync(p,'utf8')}:{ok:false,status:404,text:async()=>''}};
  dom.window.eval(RT); 
  for(let i=0;i<60;i++){ await new Promise(r=>setTimeout(r,10)); if(dom.window.document.querySelector('.ff,.kiosk,main')) break; }
  await new Promise(r=>setTimeout(r,45));
  return {dom,win:dom.window,doc:dom.window.document,errors};
}
export const tick=(n=5)=>new Promise(r=>setTimeout(r,n));
let R; export async function renderer(){ if(R) return R; R=new Renderer(); const d='/usr/share/fonts/opentype/inter/';
  for(const [w,f] of [[400,'Regular'],[500,'Medium'],[600,'SemiBold'],[700,'Bold']]) await R.registerFont({name:'Inter',weight:w,data:fs.readFileSync(d+`Inter-${f}.otf`),generic:'sans-serif'}); return R; }
export function snap(doc,h=900){
  let root=doc.querySelector('.kroot')||doc.querySelector('.ff')||doc.querySelector('.kiosk')||doc.body.firstElementChild; if(root.parentElement&&root.parentElement.querySelectorAll(':scope > .ff').length>1) root=root.parentElement; 
  const css=[...doc.querySelectorAll('style')].map(s=>s.textContent).filter(t=>t.includes('--surface')||t.includes('.ff')).join('\n').replaceAll('100vh',h+'px');
  const c=root.cloneNode(true); 
  c.querySelectorAll('input').forEach(i=>{ if(['checkbox','radio','hidden'].includes(i.type)) return; const s=doc.createElement('span'); s.className=i.className; s.setAttribute('style',(i.getAttribute('style')||'')+';display:block;'+(i.value?'':'opacity:.75')); s.textContent=i.type==='password'?'•'.repeat(i.value.length):(i.value||i.placeholder||'\u00a0'); i.replaceWith(s)});
  const TOK=(css.match(/\[data-theme=dark\]\{([^}]*)\}/)||[])[1]; if(root.getAttribute('data-theme')==='dark'&&TOK){ const m=Object.fromEntries(TOK.split(';').map(x=>{const i=x.indexOf(':');return [x.slice(0,i).trim(),x.slice(i+1)]})); c.querySelectorAll('svg, svg *').forEach(e=>{for(const a of [...e.attributes]) if(a.value.includes('var(')) e.setAttribute(a.name,a.value.replace(/var\((--[\w-]+)\)/g,(z,n)=>m[n]||z))}); }
  c.querySelectorAll('[data-dc-tpl]').forEach(e=>e.removeAttribute('data-dc-tpl')); 
  return {html:c.outerHTML.replaceAll('100vh',h+'px'),css}; }
export async function png(doc,out,w=1440,h=900,scale=1){ const r=await renderer(); const {html,css}=snap(doc,h); const b=await r.render(html,{width:w*scale,height:h*scale,css:[css],format:'png',devicePixelRatio:scale}); fs.writeFileSync(out,b); }
