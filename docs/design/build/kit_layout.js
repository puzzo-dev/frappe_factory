  /* ---- layout editor: zoom, layers, select, drag on an 8 px grid, place, remove, undo ---- */
  layout() {
    const S = this.state || {}, L = KIT.ly, o = {}, off = (n) => S['st_vis' + n] === 'closed';
    const fit = S.fit, z = fit ? Math.min(L.cw / L.vw, L.ch / L.vh) * 0.94 : S.z || 1.25, w = L.vw * z, h = L.vh * z, r = z / 1.25;
    const left = fit ? (L.cw - w) / 2 : L.cw / 2 - (L.cw / 2 - L.x) * r, top = fit ? (L.ch - h) / 2 : L.ch * 0.45 - (L.ch * 0.45 - L.y) * r;
    o.st = { position: 'absolute', left: left + 'px', top: top + 'px', width: w + 'px', height: h + 'px' }; o.zt = Math.round(z * 100) + '%';
    const m = L.mw / L.vw, vx = Math.max(0, -left / z), vy = Math.max(0, -top / z);
    o.mini = { position: 'absolute', left: vx * m + 'px', top: vy * m + 'px', width: Math.max(4, Math.min(L.vw - vx, L.cw / z) * m) + 'px', height: Math.max(4, Math.min(L.vh - vy, L.ch / z) * m) + 'px', border: '1.5px solid var(--ink-blue-8)', borderRadius: '3px', boxSizing: 'border-box' };
    o.cls = [off('pipes') && 'nopi', off('labels') && 'nolb', off('inst') && 'noin', off('equip') && 'noeq', off('live') && 'nolv'].filter(Boolean).join(' '); o.bg = off('bg') ? 'nobg' : 'grid-bg';
    const sel = S.sel === undefined ? L.sel : S.sel, all = Object.assign({}, L.s); (S.made || []).forEach((n) => { all[n.id] = { n: n.n, y: 'New symbol', x: [n.x, n.y], b: [48, 48] }; });
    const pos = (id) => (S.dg && S.dg.id === id ? S.dg.p : this.val('mv' + id)) || [0, 0], sn = (v) => Math.round(v / 8) * 8;
    const down = (id) => (e) => { e.stopPropagation(); e.preventDefault(); const p = pos(id); this.setState({ sel: id, dg: { id, p, a: p, x: e.clientX, y: e.clientY } }); };
    const keys = (id) => (e) => {
      const d = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] }[e.key];
      if (d) { e.preventDefault(); const p = pos(id); this.put({ ['mv' + id]: [p[0] + d[0], p[1] + d[1]] }, { sel: id }); } else if (e.key === 'Enter') this.setState({ sel: id }); else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); rm(id); }
    };
    const rm = (id) => { const before = S.x, a = all[id]; this.put({ ['rm' + id]: true }, { sel: null }); this.say((this.val('nm' + id) || a.n) + ' removed from this draft', 'ok', () => this.setState({ x: before || {}, sel: id, toast: null })); };
    for (const id in L.s) { const s = L.s[id], p = pos(id), c = [s.x[0] + s.b[0] / 2, s.x[1] + s.b[1] / 2], mv = p[0] || p[1]; o[id] = { t: `translate(${p[0]} ${p[1]})`, d: down(id), k: keys(id), g: mv ? `M${c[0]} ${c[1]} H${c[0] + p[0]} V${c[1] + p[1]}` : 'M0 0', c: this.val('rm' + id) ? 'gone' : '' }; }
    o.made = (S.made || []).filter((n) => !this.val('rm' + n.id)).map((n) => { const p = pos(n.id); return { key: n.id, u: '#' + n.g, t: `translate(${n.x + p[0]} ${n.y + p[1]})`, d: down(n.id), k: keys(n.id), n: this.val('nm' + n.id) || n.n }; });
    o.move = (e) => { const g = S.dg; if (!g) return; const k = e.currentTarget.getBoundingClientRect().width / L.vw || 1, p = [g.a[0] + sn((e.clientX - g.x) / k), g.a[1] + sn((e.clientY - g.y) / k)]; if (p[0] !== g.p[0] || p[1] !== g.p[1]) this.setState({ dg: Object.assign({}, g, { p }) }); };
    o.up = () => { const g = S.dg; if (!g) return; if (g.p[0] !== g.a[0] || g.p[1] !== g.a[1]) this.put({ ['mv' + g.id]: g.p }, { dg: null }); else this.setState({ dg: null }); };
    o.none = () => { if (!S.dg) this.setState({ sel: null }); };
    const a = all[sel], p = a ? pos(sel) : [0, 0], q = a ? a.b : [48, 48], nm = a ? this.val('nm' + sel) || a.n : '', W = q[0] + 8, H = q[1] + 8;
    o.on = !!a && !this.val('rm' + sel); o.off = !o.on; o.first = o.on && sel === L.sel; o.other = o.on && sel !== L.sel; o.tag = nm; o.type = a ? a.y || 'Symbol' : '';
    o.selT = a ? `translate(${a.x[0] + p[0] - 4} ${a.x[1] + p[1] - 4})` : ''; o.w = W; o.h = H; o.hs = [[0, 0], [W / 2, 0], [W, 0], [0, H / 2], [W, H / 2], [0, H], [W / 2, H], [W, H]].map((c, i) => ({ key: i, x: c[0] - 3.5, y: c[1] - 3.5 }));
    o.asset = nm; o.nm = (e) => this.put({ ['nm' + sel]: e.target.value }); o.px = a ? String(Math.round(a.x[0] + p[0])) : ''; o.py = a ? String(Math.round(a.x[1] + p[1])) : '';
    const mv = (i) => (e) => { const v = parseInt(e.target.value, 10); if (isNaN(v)) return; const n = [...p]; n[i] = v - Math.round(a.x[i]); this.put({ ['mv' + sel]: n }); };
    o.fx = mv(0); o.fy = mv(1); o.rm = () => rm(sel);
    o.ports = a ? [['running', 'bool'], ['fault', 'bool']].map((c, i) => ({ key: i, a: c[0], c: c[1], b: this.val('pt' + sel + i) || 'Pick a tag', f: (e) => this.open(e, { items: L.tags.map((t) => ({ l: t, a: [['set', 'pt' + sel + i, t]] })), find: true, w: 260 }) })) : [];
    return o;
  }
