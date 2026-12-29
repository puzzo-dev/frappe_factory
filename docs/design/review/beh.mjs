// behaviour checks: what a person does, and what must change
import { boot, tick } from './lib.mjs';
import fs from 'fs';
// node beh.mjs DIR [part parts]
const D = process.argv[2] + '/', R = [], K = Number(process.argv[3] || 0), N = Number(process.argv[4] || 1);
const names = fs.readdirSync(D).filter((f) => f.endsWith('.dc.html')).map((f) => f.slice(0, -8)).filter((_, i) => i % N === K);
const ok = (rule, b, v, why) => R.push([rule, b, Boolean(v), v ? '' : String(why || '')]);
for (const n of names) {
  const b = await boot(D + n + '.dc.html'), d = b.doc, W = b.win;
  const one = (q, r) => (r || d).querySelector(q), all = (q, r) => [...(r || d).querySelectorAll(q)];
  const type = async (i, v) => { const p = Object.getOwnPropertyDescriptor(i.tagName === 'TEXTAREA' ? W.HTMLTextAreaElement.prototype : W.HTMLInputElement.prototype, 'value').set; p.call(i, v); i.dispatchEvent(new W.Event('input', { bubbles: true })); await tick(2); };
  const press = async (k) => { const t = d.activeElement && d.activeElement !== d.body ? d.activeElement : one('.kroot'); t.dispatchEvent(new W.KeyboardEvent('keydown', { key: k, bubbles: true })); await tick(2); };
  const scrim = () => one('.kscrim') || one('.menu-scrim');
  const shut = async () => { for (let i = 0; i < 4 && scrim(); i++) { scrim().click(); await tick(2); } };
  const rows = (l) => all('.lr', l).filter((r) => !r.classList.contains('off') && !r.classList.contains('new'));
  for (const l of all('.list')) {
    const rs = rows(l); if (rs.length < 2) continue;
    const s = one('.fbar input[type=search]') || one('input[type=search]');
    if (s && one('.lh .so', l) && !(n === 'Plants' && l.closest('section'))) {
      await type(s, 'zzqx'); ok('List: a search with no match shows an empty state', n, rows(l).length === 0 && one('.empty'), rows(l).length);
      const cl = all('.empty button').find((x) => /clear/i.test(x.textContent)); ok('List: the empty state offers Clear', n, cl); if (cl) { cl.click(); await tick(2); }
      ok('List: clearing brings the rows back', n, rows(l).length === rs.length, rows(l).length + ' of ' + rs.length);
      const w = (((one('.t1', rs[0]) || rs[0].children[0]).textContent.match(/[A-Za-z]{4,}/g)) || ['a'])[0]; await type(s, w); ok('List: search keeps matching rows', n, rows(l).length > 0 && rows(l).length <= rs.length, w); await type(s, '');
    }
    const so = all('.lh .so', l)[0];
    if (so) {
      const od = () => rows(l).map((r) => [Number((/order: ?(\d+)/.exec(r.getAttribute('style') || '') || [0, 0])[1]), r.textContent]).sort((x, y) => x[0] - y[0]).map((x) => x[1]).join('|');
      const a = od(); so.click(); await tick(2); const x = od(), h = so.closest('[aria-sort]'); const h1 = h && h.getAttribute('aria-sort'); so.click(); await tick(2); const y = od();
      ok('List: a header sorts up, then down', n, (x !== y || new Set(rows(l).map((r) => r.textContent.slice(0, 8))).size === 1) && h1 === 'ascending', h1 + ' ' + (x === y)); so.click(); await tick(2); ok('List: a third press returns to the first order', n, od() === a);
    }
    const sel = all('button').find((x) => x.textContent.trim() === 'Select');
    if (sel && l === all('.list')[0]) {
      sel.click(); await tick(2); const c = one('.cb', rows(l)[0]); ok('Selection: Select shows a checkbox on each row', n, c);
      if (c) {
        c.click(); await tick(2); ok('Selection: the count and bulk actions appear', n, /1 selected/.test(d.body.textContent));
        const bk = all('.bulkon button').filter((x) => !/cancel|done|clear/i.test(x.textContent) && !x.classList.contains('cb'))[0];
        if (bk) { bk.click(); await tick(2); const t = one('.ktoast'); ok('Bulk action: a toast says what happened, with Undo', n, t && /Undo/.test(t.textContent)); const u = all('.ktoast button').find((x) => x.textContent.trim() === 'Undo'); if (u) { u.click(); await tick(2); } }
      }
      const dn = all('button').find((x) => x.textContent.trim() === 'Done'); if (dn) { dn.click(); await tick(2); }
    }
  }
  const f = all('button[aria-haspopup=listbox]').find((x) => !x.disabled);
  if (f) {
    f.focus(); f.click(); await tick(3); const p = one('.kpop'); ok('Select: opens a listbox of options', n, p && p.getAttribute('role') === 'listbox' && all('[role=option]', p).length > 0);
    await press('Escape'); ok('Select: Escape closes it and focus returns', n, !one('.kpop') && d.activeElement === f);
    f.click(); await tick(3); const o = all('.kpop [role=option]').find((x) => x.getAttribute('aria-selected') !== 'true');
    if (o) { const v = o.textContent.trim(); o.click(); await tick(3); ok('Select: choosing sets the value', n, !f.isConnected || f.textContent.includes(v.slice(0, 10)), v + ' / ' + f.textContent.trim()); }
    await shut();
  }
  const m = all('button[aria-haspopup=menu]').find((x) => !x.classList.contains('side-head') && !x.classList.contains('si'));
  if (m) {
    m.click(); await tick(3); const p = one('.kpop');
    if (p) {
      const it = all('button,a', p); ok('Menu: every item has the menu item role', n, it.every((x) => x.getAttribute('role') === 'menuitem'));
      it[0].focus(); await press('ArrowDown'); ok('Menu: arrow keys move between items', n, it.length < 2 || d.activeElement === it[1]); await press('Escape'); ok('Menu: Escape closes it', n, !one('.kpop'));
    }
    await shut();
  }
  const sh = one('.side-head');
  if (sh && n !== 'DashboardMenu') { sh.click(); await tick(2); const am = all('.appmenu').find((x) => /Theme/.test(x.textContent)); ok('Sidebar: its menu holds profile, theme and settings', n, am && /Profile/.test(am.textContent) && /ettings/.test(am.textContent)); await shut(); }
  for (const x of all('button').filter((e) => !e.disabled && !e.closest('.side'))) {
    if (!x.isConnected) continue; x.click(); await tick(1); const g = one('.kdlg'); if (!g) { await shut(); continue; }
    const t = x.textContent.trim().slice(0, 30); await tick(3);
    ok('Dialog: named, modal, closable, focus inside', n, g.getAttribute('aria-modal') === 'true' && g.getAttribute('aria-label') && one('[aria-label=Close]', g) && g.contains(d.activeElement), t);
    const go = all('.df button', g).pop(), ins = all('input,textarea', g);
    if (all('.req', g).length && ins.length && go && !go.disabled) { for (const i of ins) await type(i, ''); go.click(); await tick(2); ok('Form: a missing required field is named under the field', n, one('.kdlg') && one('.errm'), t); }
    await press('Escape'); ok('Dialog: Escape closes it', n, !one('.kdlg'), t); await shut(); break;
  }
  if (b.errors.length) ok('No script errors', n, false, b.errors[0]);
  b.win.close();
  const b2 = await boot(D + n + '.dc.html', { storage: { 'ff.theme': 'dark' } }); ok('Dark mode: the choice carries to every screen', n, b2.doc.querySelector('.kroot').getAttribute('data-theme') === 'dark'); b2.win.close();
}
fs.writeFileSync('beh' + K + '.json', JSON.stringify(R)); process.exit(0);
