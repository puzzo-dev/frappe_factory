import {boot,png} from './lib.mjs'; // node render.mjs DIR OUT names…
const dir=process.argv[2], out=process.argv[3]; const names=process.argv.slice(4);
for(const n of names){ const t=Date.now(); const b=await boot(`${dir}/${n}.dc.html`); console.log(n,b.errors.length?b.errors:'ok',b.doc.querySelectorAll('*').length,Date.now()-t); const k=/"width": ?(\d+), "height": ?(\d+)/.exec((await import('fs')).readFileSync(`${dir}/${n}.dc.html`,'utf8')); await png(b.doc,`${out}/${n}.png`,+k[1],+k[2],+k[1]<600?2:1); console.log(Date.now()-t); b.win.close(); }
process.exit(0)
