  /* ---- layout editor: zoom, layers, select, drag on an 8 px grid, place, connect port to port, remove, undo ---- */
  layout() {
    const S = this.state || {}, L = KIT.ly, o = {}, off = (n) => S['st_vis' + n] === 'closed';
    const fit = S.fit, z = fit ? Math.min(L.cw / L.vw, L.ch / L.vh) * 0.94 : S.z || 1.25, w = L.vw * z, h = L.vh * z, r = z / 1.25;
    const left = fit ? (L.cw - w) / 2 : L.cw / 2 - (L.cw / 2 - L.x) * r, top = fit ? (L.ch - h) / 2 : L.ch * 0.45 - (L.ch * 0.45 - L.y) * r;
    o.st = { position: 'absolute', left: left + 'px', top: top + 'px', width: w + 'px', height: h + 'px' }; o.zt = Math.round(z * 100) + '%';
    const m = L.mw / L.vw, vx = Math.max(0, -left / z), vy = Math.max(0, -top / z);
    o.mini = { position: 'absolute', left: vx * m + 'px', top: vy * m + 'px', width: Math.max(4, Math.min(L.vw - vx, L.cw / z) * m) + 'px', height: Math.max(4, Math.min(L.vh - vy, L.ch / z) * m) + 'px', border: '1.5px solid var(--ink-blue-8)', borderRadius: '3px', boxSizing: 'border-box' };
    const wire = S.wire === undefined ? L.wire || null : S.wire, tool = S.tool || (wire ? 'Connect' : 'Select'), kn = (k) => (L.kinds.find((x) => x[0] === k) || L.kinds[0])[1];
    o.cls = [off('pipes') && 'nopi', off('labels') && 'nolb', off('inst') && 'noin', off('equip') && 'noeq', off('live') && 'nolv', wire && 'wiring'].filter(Boolean).join(' '); o.bg = off('bg') ? 'nobg' : 'grid-bg';
    const sel = S.sel === undefined ? L.sel : S.sel, all = Object.assign({}, L.s); (S.made || []).forEach((n) => { all[n.id] = { n: n.n, y: 'New symbol', x: [n.x, n.y], b: [48, 48] }; });
    const pos = (id) => (S.dg && S.dg.id === id ? S.dg.p : this.val('mv' + id)) || [0, 0], sn = (v) => Math.round(v / 8) * 8, name = (id) => this.val('nm' + id) || (all[id] || {}).n || '';
    const down = (id) => (e) => { e.stopPropagation(); e.preventDefault(); this.hitt = true; if (wire) { pick(id); return; } const p = pos(id); this.setState({ sel: id, dg: { id, p, a: p, x: e.clientX, y: e.clientY } }); };
    const keys = (id) => (e) => {
      const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
      if (wire && e.key === 'Enter') { e.preventDefault(); pick(id); } else if (d) { e.preventDefault(); const p = pos(id); this.put({ ['mv' + id]: [p[0] + d[0], p[1] + d[1]] }, { sel: id }); } else if (e.key === 'Enter') this.setState({ sel: id }); else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); rm(id); }
    };
    const rm = (id) => {
      const before = S.x, a = all[id], c = cs[id]; if (!a && !c) return; this.put({ ['rm' + id]: true }, { sel: null });
      this.say(c ? c.t + ' removed from the drawing.' + (c.nw || !L.fv ? '' : ' Process flow is unchanged') : name(id) + ' removed from this draft', 'ok', () => this.setState({ x: before || {}, sel: id, toast: null }));
    };
    /* ---- connections: geometry follows the symbols they join */
    const box = (id) => { const a = all[id]; if (!a || this.val('rm' + id)) return null; const p = pos(id); return [a.x[0] + p[0], a.x[1] + p[1], a.b[0], a.b[1]]; };
    const port = (b, s) => ({ l: [b[0] + b[2] * 0.1, b[1] + b[3] / 2], r: [b[0] + b[2] * 0.9, b[1] + b[3] / 2], t: [b[0] + b[2] / 2, b[1] + b[3] * 0.08], b: [b[0] + b[2] / 2, b[1] + b[3] * 0.92] })[s];
    const best = (A, B) => { const x = B[0] + B[2] / 2 - A[0] - A[2] / 2, y = B[1] + B[3] / 2 - A[1] - A[3] / 2; return Math.abs(x) >= Math.abs(y) ? (x > 0 ? ['r', 'l'] : ['l', 'r']) : y > 0 ? ['b', 't'] : ['t', 'b']; };
    const flat = (s) => s === 'l' || s === 'r';
    const route = (p, u, q, v) => {
      if (Math.abs(p[0] - q[0]) < 1 || Math.abs(p[1] - q[1]) < 1) return [p, q];
      if (flat(u) && flat(v)) { const x = (p[0] + q[0]) / 2; return [p, [x, p[1]], [x, q[1]], q]; }
      if (!flat(u) && !flat(v)) { const y = (p[1] + q[1]) / 2; return [p, [p[0], y], [q[0], y], q]; }
      return [p, flat(u) ? [q[0], p[1]] : [p[0], q[1]], q];
    };
    const shift = (P, d) => {
      if (!d[0] && !d[1]) return P; const n = P.map((p) => [...p]), hz = Math.abs(n[0][1] - n[1][1]) < 0.5; n[0] = [n[0][0] + d[0], n[0][1] + d[1]];
      if (n.length === 2) { if (hz && d[1]) { const x = (n[0][0] + n[1][0]) / 2; n.splice(1, 0, [x, n[0][1]], [x, n[1][1]]); } else if (!hz && d[0]) { const y = (n[0][1] + n[1][1]) / 2; n.splice(1, 0, [n[0][0], y], [n[1][0], y]); } } else if (hz) n[1][1] = n[0][1]; else n[1][0] = n[0][0];
      return n;
    };
    const str = (P) => P.map((p) => 'M' + p.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' L')).join(' ');
    const legs = (p) => p.slice(1).map((b, i) => ({ a: p[i], b, n: Math.abs(p[i][0] - b[0]) + Math.abs(p[i][1] - b[1]) }));
    const tri = (g) => { const u = (g.b[0] - g.a[0]) / (g.n || 1), v = (g.b[1] - g.a[1]) / (g.n || 1), x = (g.a[0] + g.b[0]) / 2, y = (g.a[1] + g.b[1]) / 2, s = 4.5, q = (a, b) => a.toFixed(1) + ' ' + b.toFixed(1); return `M${q(x + u * s, y + v * s)} L${q(x - u * s * 0.7 - v * s, y - v * s * 0.7 + u * s)} L${q(x - u * s * 0.7 + v * s, y - v * s * 0.7 - u * s)} Z`; };
    const long = (p) => legs(p).reduce((a, b) => (b.n > a.n ? b : a));
    const arr = (P) => P.map((p) => { const g = legs(p), k = long(p), e = g[g.length - 1]; return k.n < 9 ? '' : tri(k) + (e !== k && e.n >= 26 && g.reduce((t, x) => t + x.n, 0) > 220 ? ' ' + tri(e) : ''); }).join(' ');
    const bar = (P) => { const g = long(P[P.length - 1]), u = (g.b[0] - g.a[0]) / (g.n || 1), v = (g.b[1] - g.a[1]) / (g.n || 1), x = (g.a[0] + g.b[0]) / 2, y = (g.a[1] + g.b[1]) / 2; return [-3, 3].map((k) => `M${(x + u * k - v * 7).toFixed(1)} ${(y + v * k + u * 7).toFixed(1)} L${(x + u * k + v * 7).toFixed(1)} ${(y + v * k - u * 7).toFixed(1)}`).join(' '); };
    const ring = (p) => `M${p[0] - 6} ${p[1]} a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0`;
    const cs = {}, made = this.val('wr') || [], list = Object.keys(L.c).map((id) => Object.assign({ id }, L.c[id])).concat(made.map((n) => Object.assign({ nw: 1, at: n.a, bt: n.b, s: n.b ? 'off' : 'nod' }, n)));
    for (const c of list) {
      const id = c.id, ea = this.val('ca' + id), eb = this.val('cb' + id), A = ea || c.at, B = eb || c.bt, ba = A && box(A), bb = B && box(B), la = !!A && !ba, lb = (!!B && !bb) || (c.nw && !B);
      let P = c.P && c.P.map((p) => p.map((q) => [...q]));
      if ((ea || eb || !P) && ba && bb) { const s = c.nw && !ea && !eb && c.ap && c.bp ? [c.ap, c.bp] : best(ba, bb); P = [route(port(ba, s[0]), s[0], port(bb, s[1]), s[1])]; }
      else if (!P) { const s = c.ap || 'r', p = ba ? port(ba, s) : c.e; P = [ba ? route(p, s, c.e, flat(s) ? 't' : 'l') : [c.e, [c.e[0] + 24, c.e[1]]]]; }
      else { if (ba && !ea) P[0] = shift(P[0], pos(A)); if (bb && !eb) { const n = P[0]; P[0] = shift([...n].reverse(), pos(B)).reverse(); } }
      const k = this.val('ck' + id) || c.k, an = A ? name(A) : c.a, bn = B ? name(B) : c.b, st = this.val('cp' + id) || (la || lb ? 'nod' : c.s), end = P[0], t = la || lb ? kn(k) + (la ? ' into ' + bn : ' from ' + an) : an + ' → ' + bn;
      cs[id] = { id, k, an, bn, la, lb, st, t, nw: !!c.nw, by: ea || eb || !c.by ? `Running while ${an} runs.` : c.by, w: this.val('cw' + id) || c.w || 'Product', p: str(P), r: arr(P), b: bar(P), l: la ? ring(end[0]) : lb ? ring(end[end.length - 1]) : '', gone: !!this.val('rm' + id), A, B };
    }
    for (const id in cs) { const c = cs[id]; c.c = `k-${c.k} ${c.st === 'off' ? 'idle' : c.st}${sel === id ? ' sel' : ''}${c.gone ? ' gone' : ''}`; c.d = (e) => { if (wire) return; e.stopPropagation(); this.hitt = true; this.setState({ sel: id }); }; c.f = (e) => { if (e.key === 'Enter') this.setState({ sel: id }); else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); rm(id); } }; c.key = id; c.lab = `${kn(c.k)}, ${c.t}`; if (L.c[id]) o[id] = c; }
    o.wires = made.map((n) => cs[n.id]).filter((c) => !c.gone);
    const loose = Object.values(cs).filter((c) => (c.la || c.lb) && !c.gone), n0 = L.pr.length; o.nl = !loose.length; o.lo = !!loose.length;
    if (loose.length) { const n = n0 + loose.length; o.pb = n + (n === 1 ? ' problem' : ' problems'); o.pd = loose[0].t + ', loose end' + (n > 1 ? ` · ${n - 1} more` : ''); }
    if (KIT.dlg.problems) { const r = loose.map((c) => [c.t, 'Has a loose end']).concat(L.pr); KIT.dlg.problems = Object.assign({}, KIT.dlg.problems, { r, m: r.length ? 'You can publish with problems; they show on the live layout as missing states.' : 'Every symbol has its tags and every connection joins two symbols.' }); }
    /* ---- drawing one: a port, then the next port; empty space leaves a loose end */
    const done = (x, e) => { const id = 'w' + (made.length + 1), n = Object.assign({ id, k: wire.k, a: wire.a, ap: wire.p, w: (L.kinds.find((q) => q[0] === wire.k) || [])[3] }, x); this.put({ wr: [...made, n] }, { wire: null, tool: 'Select', sel: id }); this.say(x.b ? `${kn(wire.k)} drawn from ${name(wire.a)} to ${name(x.b)}` : `${kn(wire.k)} left with a loose end. Pick what it feeds on the right`, x.b ? 'ok' : 'info'); if (e) e.stopPropagation(); };
    const pick = (id, p) => { if (!wire.a) this.setState({ wire: Object.assign({}, wire, { a: id, p }), sel: null }); else if (wire.a !== id) done({ b: id, bp: p }); };
    o.wiring = !!wire; o.ghost = ''; o.pts = [];
    if (wire) {
      const A = wire.a && box(wire.a); if (A && wire.e) { const s = wire.p || best(A, [wire.e[0], wire.e[1], 0, 0])[0]; o.ghost = str([route(port(A, s), s, wire.e, flat(s) ? 't' : 'l')]); }
      for (const id in all) { const b = box(id); if (b) for (const s of ['l', 'r', 't', 'b']) { const p = port(b, s); o.pts.push({ key: id + s, x: p[0], y: p[1], c: 'pt' + (wire.a === id && (!wire.p || wire.p === s) ? ' on' : ''), f: (e) => { e.stopPropagation(); e.preventDefault(); this.hitt = true; pick(id, s); } }); } }
      o.wk = kn(wire.k); o.wh = wire.a ? `From ${name(wire.a)}. Click the port it feeds, or empty space for a loose end.` : 'Click the port it starts from.';
      o.wf = (e) => this.open(e, { items: L.kinds.map((x) => ({ l: x[1], p: x[0], on: x[0] === wire.k })), cb: (k) => this.setState({ wire: Object.assign({}, wire, { k }) }), role: 'listbox', w: 180 }); o.wx = () => this.setState({ wire: null, tool: 'Select' });
    }
    o.tl = {}; ['Select', 'Connect', 'Text', 'Move canvas'].forEach((n) => { o.tl[n.split(' ')[0]] = { c: tool === n ? 'on' : '', s: String(tool === n), f: () => this.setState({ tool: n, wire: n === 'Connect' ? { k: (wire && wire.k) || L.kinds[0][0] } : null }) }; });
    const at = (e) => { const b = e.currentTarget.getBoundingClientRect(), k = b.width / L.vw || 1; return [sn((e.clientX - b.left) / k), sn((e.clientY - b.top) / k)]; };
    for (const id in L.s) { const p = pos(id); o[id] = { t: `translate(${p[0]} ${p[1]})`, d: down(id), k: keys(id), c: this.val('rm' + id) ? 'gone' : '' }; }
    o.made = (S.made || []).filter((n) => !this.val('rm' + n.id)).map((n) => { const p = pos(n.id); return { key: n.id, u: '#' + n.g, t: `translate(${n.x + p[0]} ${n.y + p[1]})`, d: down(n.id), k: keys(n.id), n: name(n.id) }; });
    o.move = (e) => {
      if (wire) { if (wire.a) { const p = at(e); if (!wire.e || p[0] !== wire.e[0] || p[1] !== wire.e[1]) this.setState({ wire: Object.assign({}, wire, { e: p }) }); } return; }
      const g = S.dg; if (!g) return; const k = e.currentTarget.getBoundingClientRect().width / L.vw || 1, p = [g.a[0] + sn((e.clientX - g.x) / k), g.a[1] + sn((e.clientY - g.y) / k)]; if (p[0] !== g.p[0] || p[1] !== g.p[1]) this.setState({ dg: Object.assign({}, g, { p }) });
    };
    o.up = () => { const g = S.dg; if (!g) return; if (g.p[0] !== g.a[0] || g.p[1] !== g.a[1]) this.put({ ['mv' + g.id]: g.p }, { dg: null }); else this.setState({ dg: null }); };
    o.tap = (e) => { if (this.hitt) { this.hitt = false; o.up(); return; } if (wire && wire.a) done({ e: at(e) }); else o.up(); };
    const a = all[sel], p = a ? pos(sel) : [0, 0], q = a ? a.b : [48, 48], nm = a ? name(sel) : '', W = q[0] + 8, H = q[1] + 8, cn = cs[sel];
    o.on = !!a && !this.val('rm' + sel); o.off = !o.on; o.first = o.on && sel === L.s0; o.other = o.on && sel !== L.s0; o.tag = nm; o.type = a ? a.y || 'Symbol' : ''; o.isc = !!cn && !cn.gone; o.isn = !o.on && !o.isc;
    o.selT = a ? `translate(${a.x[0] + p[0] - 4} ${a.x[1] + p[1] - 4})` : ''; o.w = W; o.h = H; o.hs = [[0, 0], [W / 2, 0], [W, 0], [0, H / 2], [W, H / 2], [0, H], [W / 2, H], [W, H]].map((c, i) => ({ key: i, x: c[0] - 3.5, y: c[1] - 3.5 }));
    o.asset = nm; o.nm = (e) => this.put({ ['nm' + sel]: e.target.value }); o.px = a ? String(Math.round(a.x[0] + p[0])) : ''; o.py = a ? String(Math.round(a.x[1] + p[1])) : '';
    const mv = (i) => (e) => { const v = parseInt(e.target.value, 10); if (isNaN(v)) return; const n = [...p]; n[i] = v - Math.round(a.x[i]); this.put({ ['mv' + sel]: n }); };
    o.fx = mv(0); o.fy = mv(1); o.rm = () => rm(sel);
    o.ports = a ? [['running', 'bool'], ['fault', 'bool']].map((c, i) => ({ key: i, a: c[0], c: c[1], b: this.val('pt' + sel + i) || 'Pick a tag', f: (e) => this.open(e, { items: L.tags.map((t) => ({ l: t, a: [['set', 'pt' + sel + i, t]] })), find: true, w: 260 }) })) : [];
    o.cn = cn ? this.conn(cn, sel, all, name, kn) : {};
    return o;
  }
  /* the side panel of a selected connection */
  conn(c, id, all, name, kn) {
    const L = KIT.ly, syms = Object.keys(all).filter((k) => !this.val('rm' + k)), src = this.val('cs' + id) || 0, prev = this.val('cp' + id), list = (key, v) => (e) => this.open(e, { items: syms.map((k) => ({ l: name(k), p: k, on: k === v })), cb: (k) => this.put({ [key + id]: k }), role: 'listbox', find: true, w: 240 });
    const pick = (key, v, items) => (e) => this.open(e, { items: items.map((x) => (Array.isArray(x) ? { l: x[1], p: x[0], on: x[0] === v } : { l: x, p: x, on: x === v })), cb: (k) => this.put({ [key + id]: k }), role: 'listbox', find: items.length > 10, w: 240 });
    const st = L.states.find((x) => x[0] === c.st) || L.states[0], tag = this.val('ct' + id), noflow = !L.fv || c.k === 'power';
    return {
      t: c.t, y: `${kn(c.k)} · ${c.w.toLowerCase()}`, k: kn(c.k), kf: pick('ck', c.k, L.kinds), a: c.la ? 'Pick a symbol' : c.an, af: list('ca', c.A), ac: c.la ? 'err' : '', b: c.lb ? 'Pick what it feeds' : c.bn, bf: list('cb', c.B), bc: c.lb ? 'err' : '', bad: c.la || c.lb, join: !c.la && !c.lb, w: c.w, wf: pick('cw', c.w, L.media),
      sv: st[1], sc: { run: 'green', off: 'gray', blk: 'amber', nod: 'gray' }[c.st], sd: c.la || c.lb ? 'It gets a state once both ends join a symbol.' : prev ? st[2] : src === 0 ? c.by : st[2],
      s0: src === 0 ? 'on' : '', s1: src === 1 ? 'on' : '', s2: src === 2 ? 'on' : '', a0: String(src === 0), a1: String(src === 1), a2: String(src === 2), f0: () => this.put({ ['cs' + id]: 0 }), f1: () => this.put({ ['cs' + id]: 1 }), f2: () => this.put({ ['cs' + id]: 2 }), istag: src > 0, isflow: src === 1,
      tag: tag || (src === 1 ? 'Pick a flow tag' : 'Pick a running tag'), tf: pick('ct', tag, L.tags), lim: this.val('cl' + id) || '0.1 m³/h', lf: (e) => this.put({ ['cl' + id]: e.target.value }),
      p: L.states.map((x) => ({ key: x[0], l: x[1], c: (prev || c.st) === x[0] ? 'on' : '', s: String((prev || c.st) === x[0]), f: () => this.put({ ['cp' + id]: x[0] }) })),
      nf: noflow, inf: !noflow && !c.nw, newf: !noflow && c.nw && !c.la && !c.lb, fl: noflow ? 'Power and fuel stay out of Process flow, so this line is only drawn here.' : `${c.an} feeds ${c.bn} in Process flow ${L.fv}. Removing this line from the drawing leaves that link in place.`, fn: `${c.an} → ${c.bn} is not in Process flow ${L.fv}. Publishing this layout adds it there as the next version.`,
    };
  }
