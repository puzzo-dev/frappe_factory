  /* ---- shared screen behaviour, after the frappe-ui components it stands for: List, Tabs, TabButtons, Select, Dropdown, Dialog, Toast, Switch, Checkbox, Radio (build/kit.js) ---- */
  val(id) { const x = (this.state || {}).x || {}; return id in x ? x[id] : KIT.d[id]; }
  put(o, more) { this.setState((p) => ({ x: Object.assign({}, p.x, o), ...(KIT.ly ? { past: [...(p.past || []), p.x || {}].slice(-40), next: [] } : {}), ...more })); }
  store(k, v) { try { if (v === undefined) return window.localStorage.getItem(k); window.localStorage.setItem(k, v); } catch (e) { return null; } }
  saved(k, d) { this.sv = this.sv || {}; if (!(k in this.sv)) this.sv[k] = this.store('ff.' + k) || d; return this.sv[k]; }
  keepv(k, v) { this.store('ff.' + k, v); this.sv = Object.assign({}, this.sv, { [k]: v }); this.setState((p) => ({ n: (p.n || 0) + 1 })); }
  theme() { return this.props.theme === 'Dark' || this.props.theme === 'Light' ? this.props.theme.toLowerCase() : this.saved('theme', 'light'); }
  /* a toast says what happened; the same id replaces the last one; at most one action */
  say(m, kind, undo) { clearTimeout(this.tt); this.setState({ toast: { m, kind: kind || 'ok', undo } }); this.tt = setTimeout(() => this.setState({ toast: null }), undo ? 8000 : 5000); }
  componentDidMount() { if (KIT.open && !this.state?.dlg) this.run([['dlg', KIT.open]]); }
  componentDidUpdate() {
    const s = this.state || {}, was = this.pv || {}; this.pv = { dlg: s.dlg, pop: s.pop };
    if (s.dlg && s.dlg !== was.dlg) this.focus('.kdlg input:not([disabled]),.kdlg textarea,.kdlg .df .solid,.kdlg .df .red,.kdlg button');
    if (s.pop && !was.pop) this.focus(s.pop.find ? '.kpop input' : '.kpop [aria-selected=true],.kpop button,.kpop a');
    if (!s.pop && was.pop && this.from) { try { this.from.focus({ preventScroll: true }); } catch (e) { /* gone */ } }
  }
  focus(q) { const e = document.querySelector(q); if (e && e.focus) e.focus({ preventScroll: true }); }
  componentWillUnmount() { clearTimeout(this.tt); }
  run(list, f = [], row) {
    const s = (v) => typeof v === 'string' ? v.replace(/\$(\d)/g, (_, n) => f[n] === undefined ? '' : f[n]).replace(/\$n/g, row ? (KIT.n[row].nm || '') : '') : v, before = (this.state || {}).x;
    const undo = () => this.setState({ x: before || {}, toast: null });
    for (const a of list || []) {
      const op = a[0], p = s(a[1]), q = s(a[2]);
      if (op === 'toast') this.say(p.replace(/\$u/g, this.chrome().un), a[2], a[3] ? undo : null);
      else if (op === 'login') { const e = String(this.val(p) || '').toLowerCase(), t = KIT.login.find((x) => e.includes(x[0])) || KIT.login[0]; this.store('ff.who', JSON.stringify({ v: t[2], t: Date.now() })); this.run([['go', t[1]]]); }
      else if (op === 'set') this.put({ [p]: Array.isArray(a[2]) ? a[2].map(s) : q });
      else if (op === 'st' && row) this.put({ [row + 's']: [p, q], ...(a[3] ? { [row + 't']: a[3] } : {}) });
      else if (op === 'rm' && row) this.put({ [row + 'x']: true });
      else if (op === 'dlg') this.setState({ dlg: p, dr: row, df: p === 'profile' ? [this.chrome().un, this.chrome().ue, '+234 803 000 0001', 'English'] : (KIT.dlg[p].f || []).map((x) => x.v || ''), bad: null, pop: null, menu: false, apps: false });
      else if (op === 'add') { const L = KIT.at[p] || p; this.setState((o) => ({ more: Object.assign({}, o.more, { [L]: [a[2].map(s), ...((o.more || {})[L] || [])] }) })); }
      else if (op === 'theme') { this.keepv('theme', this.theme() === 'dark' ? 'light' : 'dark'); }
      else if (op === 'feed') this.setState((o) => ({ feed: [{ t: p, w: '08:47' }, ...(o.feed || [])] }));
      else if (op === 'go') { const e = document.querySelector(`a[href="${p}"]`); if (e) e.click(); }
      else if (op === 'place') { const id = 'n' + (((this.state || {}).made || []).length + 1); this.setState((o) => ({ sel: id, fit: false, made: [...(o.made || []), { id, g: a[2], n: p, x: KIT.ly.vw / 2 + ((o.made || []).length % 5) * 32 - 40, y: KIT.ly.vh / 2 + 16 }] })); this.say(p + ' placed. Drag it, or use the arrow keys', 'ok'); }
      else if (op === 'wire') this.setState({ wire: { k: p }, tool: 'Connect' });
      else if (op === 'lyrm') this.layout().rm();
      else if (op === 'zoom') this.setState((o) => ({ z: Math.min(2, Math.max(0.5, (o.z || 1.25) + p)), fit: false }));
      else if (op === 'fit') this.setState({ z: 1, fit: true });
      else if (op === 'undo') this.setState((o) => (o.past || []).length ? { x: o.past[o.past.length - 1], past: o.past.slice(0, -1), next: [o.x || {}, ...(o.next || [])] } : { toast: { m: 'Nothing to undo', kind: 'info' } });
      else if (op === 'redo') this.setState((o) => (o.next || []).length ? { x: o.next[0], next: o.next.slice(1), past: [...(o.past || []), o.x || {}] } : { toast: { m: 'Nothing to redo', kind: 'info' } });
    }
  }
  /* popover under the control that opened it, in the screen's own pixels */
  open(e, pop) {
    this.from = e.currentTarget;
    const el = e.currentTarget, top = el.closest('.kroot') || el, r = el.getBoundingClientRect(), b = top.getBoundingClientRect(), z = b.width / (top.offsetWidth || b.width || 1) || 1;
    const W = top.offsetWidth || KIT.w[0], H = KIT.w[1], big = W < 1200, ih = big ? 44 : 28, w = Math.min(W - 16, Math.max(pop.w || 180, Math.min(420, r.width / z)));
    const n = pop.items.length, h = Math.min(340, n * ih + 8 + (pop.find ? 36 : 0)), y = (r.bottom - b.top) / z + 4, up = y + h > H - 8;
    const x = Math.min(Math.max(8, pop.end ? (r.right - b.left) / z - w : (r.left - b.left) / z), W - w - 8);
    this.setState({ pop: Object.assign({ x, y: up ? Math.max(8, (r.top - b.top) / z - h - 4) : y, w, q: '' }, pop) });
  }
  menu(e, items, row, end) { if (e.stopPropagation) e.stopPropagation(); this.open(e, { items: items.map((i) => i === '-' ? { sep: 1, l: '' } : { l: i[0], a: i[1], red: i[2] === 'red' }), role: 'menu', row, end }); }
  key(e) {
    const s = this.state || {}, k = e.key;
    if (k === 'Escape') {
      if (KIT.ly && !s.pop && !s.dlg && this.layout().wiring) { this.setState({ wire: null, tool: 'Select' }); return; }
      if (s.pop) this.setState({ pop: null }); else if (s.dlg) this.setState({ dlg: null }); else if (s.menu || s.apps) this.setState({ menu: false, apps: false });
      else if (KIT.ov && !s['closed_' + KIT.ov]) this.setState({ ['closed_' + KIT.ov]: true }); else { const a = document.querySelector('a.overlay'); if (a) a.click(); }
      return;
    }
    if (s.pop && (k === 'ArrowDown' || k === 'ArrowUp')) {
      const l = [...document.querySelectorAll('.kpop button,.kpop a')], i = l.indexOf(document.activeElement); e.preventDefault();
      if (l.length) l[(i + (k === 'ArrowDown' ? 1 : -1) + l.length) % l.length].focus();
    }
    if (s.dlg && !s.pop && k === 'Tab') {
      const l = [...document.querySelectorAll('.kdlg button:not([disabled]),.kdlg input,.kdlg textarea,.kdlg a[href]')], i = l.indexOf(document.activeElement);
      if (l.length && ((e.shiftKey && i <= 0) || (!e.shiftKey && i === l.length - 1))) { e.preventDefault(); l[e.shiftKey ? l.length - 1 : 0].focus(); }
    }
  }
  /* does a list row pass the scope tab, the filters and the search? */
  hit(id, L) {
    const c = KIT.n[id], tab = String(this.val(id + 't') || c.tab || ''), x = c.x + ' ' + ((this.val(id + 's') || [''])[0]).toLowerCase();
    if (this.val(id + 'x')) return false;
    for (const f of L.f) {
      const n = KIT.n[f], v = this.val(f);
      if (n.t === 'i') { if (v && !String(v).toLowerCase().split(/\s+/).every((w) => x.includes(w))) return false; }
      else if (v !== n.o[0]) { const m = String((n.m && n.m[v]) || v).toLowerCase().replace(/[.*+?^${}()[\]\\]/g, '\\$&'); if (!new RegExp('(^|[^a-z0-9])(' + m + ')(?![a-z0-9])').test(x)) return false; }
    }
    if (L.g) { const v = this.val(L.g), m = L.gm[v] === undefined ? v : L.gm[v]; if (m) { const has = m.replace(/^!/, '').split('|').some((w) => tab.includes(w)); if (m[0] === '!' ? has : !has) return false; } }
    return true;
  }
  clear(L) { const o = {}; for (const f of KIT.n[L].f) o[f] = KIT.n[f].t === 'i' ? '' : KIT.n[f].o[0]; this.put(o); }
  kit() {
    const S = this.state || {}, k = {}, N = KIT.n, vis = {}, more = S.more || {};
    const num = (t) => { const m = String(t).replace(/,/g, '').match(/^[^\d-]*(-?\d+(\.\d+)?)/); return m ? parseFloat(m[1]) : NaN; };
    const one = (id) => {
      const c = N[id], o = {}, v = this.val(id);
      if (c.t === 'g') { const on = this.val(c.g) === c.v; o.c = on ? 'on' : ''; o.s = String(on); o.i = on ? '0' : '-1'; o.f = () => { this.put({ [c.g]: c.v }); if (c.a) this.run(c.a); }; }
      else if (c.t === 'p') { const w = this.val(c.g); o.v = c.b ? !!w : c.in[0] === '!' ? !c.in.slice(1).split('|').includes(w) : c.in.split('|').includes(w); }
      else if (c.t === 't') { o.c = v ? 'on' : ''; o.s = String(!!v); o.f = () => { this.put({ [id]: !v }); if (c.a) this.run(c.a[v ? 1 : 0] || []); }; }
      else if (c.t === 'i') { o.v = v; o.f = (e) => this.put({ [id]: e.target.value }); }
      else if (c.t === 's') { o.v = v; o.c = (c.ph && v === c.o[0]) || (c.ph && !v) ? 'ph' : c.flt && v !== c.o[0] ? 'set' : ''; o.f = (e) => this.open(e, { items: c.o.map((i) => ({ l: i, on: i === v, p: i })), id, find: c.o.length > 10, role: 'listbox' }); }
      else if (c.t === 'm') { o.v = v.join(', ') || 'None'; o.f = (e) => this.open(e, { items: c.o.map((i) => ({ l: i, p: i })), id, many: true, role: 'listbox', find: c.o.length > 10 }); }
      else if (c.t === 'b') { o.f = (e) => { if (c.mn) this.menu(e, c.mn, c.row, c.end); else { if (e && e.stopPropagation) e.stopPropagation(); if (c.hide) this.put({ [c.hide]: true }); this.run(c.a, [], c.row); } }; }
      else if (c.t === 'x') { const w = Array.isArray(v) ? v : [v]; o.v = w[0]; o.c = w[1] || ''; }
      else if (c.t === 'h') o.v = !v;
      else if (c.t === 'mp') o.v = c.m[this.val(c.g)] ?? c.d;
      else if (c.t === 'n') { const w = String(this.val(c.g) ?? ''), n = c.k; o.f = () => this.put({ [c.g]: n === 'back' ? w.slice(0, -1) : n === 'clear' ? '' : n === '.' && w.includes('.') ? w : (w === '0' && n !== '.' ? n : w + n).slice(0, c.n) }); }
      else if (c.t === 'nd') { o.c = String(this.val(c.g) ?? '').length > c.i ? 'on' : ''; }
      else if (c.t === 'sp') o.f = () => this.put({ [c.g]: Math.max(0, (parseInt(this.val(c.g), 10) || 0) + c.by) });
      return o;
    };
    for (const id in N) if (!'Lwacq'.includes(N[id].t)) k[id] = one(id);
    for (const L in N) if (N[L].t === 'L') {
      const c = N[L], rows = c.r, on = rows.filter((r) => this.hit(r, c)), so = (S.so || {})[L], ord = {}, sm = !!this.val(L + 'm'), ex = more[L] || [];
      if (so) on.slice().sort((a, b) => { const p = (N[a].c || [])[so[0]] || '', q = (N[b].c || [])[so[0]] || '', m = num(p), n = num(q); return so[1] * (isNaN(m) || isNaN(n) ? p.localeCompare(q) : m - n || p.localeCompare(q)); }).forEach((r, i) => { ord[r] = i + 1; });
      const vs = new Set(on), picked = sm ? on.filter((r) => this.val(r + 'k')) : [];
      rows.forEach((r) => {
        const pk = !!this.val(r + 'k'), t = () => this.put({ [r + 'k']: !pk }); vis[r] = vs.has(r); const w = this.val(r + 's');
        k[r] = { c: (vs.has(r) ? '' : 'off') + (sm && pk ? ' sel' : ''), o: ord[r] || 0, pc: pk ? 'on' : '', ps: String(pk), pf: (e) => { e.stopPropagation(); t(); }, rf: (e) => { if (sm) { e.preventDefault(); t(); } }, sv: w ? w[0] : '', sc: w ? w[1] : '' };
      });
      const n = on.length + ex.length;
      k[L] = {
        c: sm ? 'sm' : '', none: rows.length > 0 && !n, n: !ex.length && c.f.every((f) => this.val(f) === (N[f].t === 'i' ? '' : N[f].o[0])) && (!c.g || this.val(c.g) === KIT.d[c.g]) ? c.ct || '' : n + (n === 1 ? ' result' : ' results'), clr: () => this.clear(L),
        x: ex.map((r, i) => ({ key: i, g: c.gc, cells: r.map((t, j) => { const m = /^\[(\w+)\](.*)$/.exec(t); return { key: j, x: m ? m[2] : t, c: m ? m[1] : '', bd: !!m, tx: !m, hd: j ? '' : 't1' }; }) })),
        h: (c.h || []).map((_, i) => ({ c: so && so[0] === i ? (so[1] > 0 ? 'up' : 'dn') : '', s: so && so[0] === i ? (so[1] > 0 ? 'ascending' : 'descending') : 'none', f: () => this.setState((p) => { const q = (p.so || {})[L]; return { so: Object.assign({}, p.so, { [L]: q && q[0] === i ? (q[1] > 0 ? [i, -1] : null) : [i, 1] }) }; }) })),
        sl: sm ? 'Done' : 'Select', sf: () => { this.put(Object.assign({ [L + 'm']: !sm }, Object.fromEntries(rows.map((r) => [r + 'k', false])))); }, off: !sm, on: sm && picked.length > 0, sn: picked.length + ' selected',
        ac: picked.length && picked.length === on.length ? 'on' : picked.length ? 'mix' : '', as: picked.length && picked.length === on.length ? 'true' : picked.length ? 'mixed' : 'false', af: () => { const all = picked.length === on.length; this.put(Object.fromEntries(on.map((r) => [r + 'k', !all]))); },
        b: (c.b || []).map((b) => ({ f: () => { const before = S.x, o = Object.assign({ [L + 'm']: false }, Object.fromEntries(rows.map((r) => [r + 'k', false]))); picked.forEach((r) => { if (b.st) o[r + 's'] = b.st; if (b.tab) o[r + 't'] = b.tab; }); this.put(o); this.say(picked.length + ' ' + b.say, 'ok', () => this.setState({ x: before || {}, toast: null })); } })),
      };
    }
    return Object.assign({ k, ui: this.chrome(), ...this.plant(), feed: (S.feed || []).map((f, i) => ({ key: i, t: f.t, w: f.w })) }, KIT.ly ? { ly: this.layout() } : {});
  }
  /* inside another plant, a sidebar link opens that plant's own records */
  ctx() { if (this.cx === undefined) { let c = null; try { c = JSON.parse(this.store('ff.plant') || 'null'); } catch (e) { c = null; } this.cx = c && KIT.pl && KIT.pl[c.p] && Date.now() - c.t < 10000 ? c.p : ''; } return this.cx; }
  /* who is signed in: it decides the level. It travels with a click from screen to screen; a board opened on its own shows its own person */
  who() {
    const f = { 'Operations manager': 'm', 'Operations executive': 'x', 'Plant head': 'h', 'Shift supervisor': 's' }[this.props.who]; if (f) return f;
    if (this.wh === undefined) { let c = null; try { c = JSON.parse(this.store('ff.who') || 'null'); } catch (e) { c = null; } const ok = c && Date.now() - c.t < 10000 && (KIT.lv === 'm' && KIT.co ? 'mx' : 'mxhs').includes(c.v); this.wh = ok ? c.v : KIT.lv || 'h'; } return this.wh;
  }
  plant() {
    if (!KIT.ph && !KIT.me) return {};
    const c = this.ctx(), p = c ? KIT.pl[c] : KIT.ph, S = this.state || {}, o = { keep: () => this.store('ff.plant', JSON.stringify({ p: KIT.me || c, t: Date.now() })) };
    if (!p) return { pl: o };
    Object.assign(o, { b: p.b, n: p.n, h: p.h, l: p.l, c: p.c, home: !c, away: !!c });
    if (c) { const q = (S.aq || '').toLowerCase(), r = p.r.filter((x) => !q || x.join(' ').toLowerCase().includes(q)); Object.assign(o, { t: p.t, g: { gridTemplateColumns: p.g }, hd: p.hd.map((l, i) => ({ key: i, l })), q: S.aq || '', qf: (e) => this.setState({ aq: e.target.value }), qc: () => this.setState({ aq: '' }), cnt: r.length + (r.length === 1 ? ' record' : ' records'), none: !r.length && !!p.r.length, nil: !p.r.length, some: r.length > 0,
      r: r.map((x, i) => ({ key: i, cells: x.map((t, j) => { const m = /^\[(\w+)\](.*)$/.exec(t); return { key: j, x: m ? m[2] : t, c: m ? m[1] : '', bd: !!m, tx: !m, hd: j ? '' : 't1' }; }) })) }); }
    return { pl: o };
  }
  chrome() {
    const S = this.state || {}, th = this.theme(), p = S.pop, u = {}, mini = this.saved('mini', '') === '1';
    const w = this.who(), pb = (KIT.pl && this.ctx()) ? KIT.pl[this.ctx()].b : KIT.me || 'K1', me = w === 'h' ? KIT.head[pb] || KIT.head.K1 : KIT.ppl[w];
    Object.assign(u, { m: w === 'm', x: w === 'x', h: w === 'h', s: w === 's', co: 'mx'.includes(w), pl: 'hs'.includes(w), full: 'mh'.includes(w), act: w !== 'x', runs: pb !== 'PF', ui: me[0], un: me[1], ur: { m: 'Operations Manager', x: 'Operations Executive', h: 'Factory Manager', s: 'Floor Supervisor' }[w], ue: me[2], ro: w === 'x' ? 'ro' : '' });
    u.went = () => this.store('ff.who', JSON.stringify({ v: this.who(), t: Date.now() }));
    u.theme = th; u.themeName = th === 'dark' ? 'Dark' : 'Light'; u.setTheme = () => this.run([['theme']]); u.key = (e) => this.key(e); u.dens = this.props.density === 'Relaxed' ? 'relaxed' : '';
    u.mini = mini ? 'mini' : ''; u.miniL = mini ? 'Expand' : 'Collapse'; u.miniF = () => this.keepv('mini', mini ? '' : '1');
    const q = p ? (p.q || '').toLowerCase() : '';
    u.popOpen = !!p; u.closePop = () => this.setState({ pop: null });
    u.pop = p ? {
      st: { left: p.x + 'px', top: p.y + 'px', width: p.w + 'px' }, role: p.role, find: !!p.find, q: p.q, qf: (e) => { const v = e.target.value; this.setState((o) => ({ pop: Object.assign({}, o.pop, { q: v }) })); },
      items: p.items.filter((i) => !q || i.l.toLowerCase().includes(q)).map((i, n) => {
        const on = p.many ? this.val(p.id).includes(i.p) : !!i.on, href = typeof i.a === 'string' ? i.a : '';
        return { key: n, l: i.l, h: href, isA: !!href, isB: !href && !i.sep, sep: !!i.sep, on, r: p.role === 'listbox' ? 'option' : 'menuitem', s: p.role === 'listbox' ? String(on) : undefined, c: (on ? 'on' : '') + (i.red ? ' red' : ''), f: () => {
          if (p.cb) { p.cb(i.p); this.setState({ pop: null }); } else if (p.many) { const l = this.val(p.id); this.put({ [p.id]: on ? l.filter((x) => x !== i.p) : [...l, i.p] }); }
          else if (p.id) { this.put({ [p.id]: i.p }, { pop: null }); const c = KIT.n[p.id]; if (c && c.a) this.run(c.a, [i.p]); } else { this.setState({ pop: null }); this.run(i.a, [], p.row); } } };
      }),
    } : {};
    u.popNone = !!p && !u.pop.items.length;
    const d = S.dlg ? KIT.dlg[S.dlg] : null, df = S.df || [], bad = S.bad || {};
    u.dlgOpen = !!d; u.closeDlg = () => this.setState({ dlg: null });
    const tx = (t) => (t || '').replace(/\$n/g, S.dr ? KIT.n[S.dr].nm || '' : '');
    u.dlg = d ? {
      t: tx(d.t), m: tx(d.m), hasM: !!d.m, rows: (d.r || []).map((r, i) => ({ key: i, a: r[0], b: r[1] })), hasR: !!(d.r || []).length, nt: d.n || '', hasN: !!d.n, x: d.x || 'Cancel', ok: d.ok, hasOk: !!d.ok && !d.go, go: d.go || '', hasGo: !!d.go, okc: d.red ? 'red' : 'solid', dis: !!d.dis, hasF: !!(d.f || []).length,
      f: (d.f || []).map((x, i) => {
        const set = (v) => this.setState((o) => { const n = [...(o.df || [])]; n[i] = v; return { df: n, bad: Object.assign({}, o.bad, { [i]: false }) }; });
        return { key: i, l: x.l, req: !!x.req, v: df[i] ?? '', isT: !x.o && !x.area, isA: !!x.area, isS: !!x.o, ty: x.ty || 'text', ph: x.ph || '', c: bad[i] ? 'err' : '', w: x.area ? 'full' : '', err: bad[i] || '', hasE: !!bad[i], f: (e) => set(e.target.value), of: (e) => this.open(e, { items: (x.o || []).map((l) => ({ l, on: l === df[i], p: l })), cb: set, role: 'listbox', find: x.o.length > 10 }) };
      }),
      go2: () => { const e = {}; (d.f || []).forEach((x, j) => { if (x.req && !String(df[j] || '').trim()) e[j] = 'Enter ' + x.l.toLowerCase(); }); if (Object.keys(e).length) { this.setState({ bad: e }); return; } if (d.go) { const g = document.querySelector('.kgo'); if (g) g.click(); return; } this.setState({ dlg: null, bad: null }); this.run(d.a, df, S.dr); },
    } : {};
    const t = S.toast; u.toastOpen = !!t; u.toast = t ? { m: t.m, ok: t.kind === 'ok', bad: t.kind === 'bad', info: t.kind === 'info', undo: !!t.undo, uf: t.undo } : {}; u.closeToast = () => this.setState({ toast: null });
    return u;
  }
