"""Layout editor boards: symbols on the canvas become selectable, movable and removable; the palette places new ones."""
import re, json
import conn as C
from tree import *
from ff import ic
import kit_wire as W
def edit(k):
    r = k.root
    for x in r.all(lambda x: 'data-ly' in x.a): opt = json.loads(x.a.pop('data-ly').replace('&quot;', '"').replace('&amp;', '&'))
    cv = r.find(lambda x: x.has('grid-bg')); mm = r.find(lambda x: x.a.get('aria-label') == 'Minimap')
    if cv is None or mm is None:
        for x in r.all(lambda x: x.has('cn')): x.a.pop('data-cn', None)
        for x in r.all(lambda x: x.a.get('data-gk') == 'tool'): pass
        return False
    big = next((x for x in cv.kids() if x.tag == 'div' and 'left:' in x.a.get('style', '') and x.kids() and x.kids()[0].tag == 'svg' and x is not mm and 'width' in x.kids()[0].a and x.kids()[0].a.get('viewBox')), None)
    if big is None: return False
    st = dict(re.findall(r'(left|top|width|height):(-?[\d.]+)px', big.a['style'])); svg = big.kids()[0]; vb = [float(v) for v in svg.a['viewBox'].split()]
    for x in mm.all(lambda x: x.has('sy')): x.a = {}
    mw = float(re.search(r'width:([\d.]+)px', mm.a['style'])[1]); mm.kids()[1].a['style'] = '{{ly.mini}}'
    sel = svg.find(lambda x: (x.a.get('aria-label') or '').startswith('Selected')); rc = sel.kids()[0].a; cx, cy = float(rc['x']) + float(rc['width']) / 2, float(rc['y']) + float(rc['height']) / 2
    S, near = {}, (1e9, None)
    for i, x in enumerate(svg.all(lambda x: x.has('sy'))):
        id = f'a{i}'; px, py, z = [float(v) for v in x.a.pop('data-p').split(',')]; b = [float(v) for v in x.a.pop('data-b').split(',')] if 'data-b' in x.a else [48 * z, 48 * z]
        n = x.a.pop('data-sy') or f'Symbol {i+1}'; S[id] = dict(n=n, y=x.a.pop('data-st'), x=[px, py], b=b); d = abs(px + b[0] / 2 - cx) + abs(py + b[1] / 2 - cy); near = min(near, (d, id))
        inst = re.match(r'(AT|LT|FT|EM|DP)-\d', n) and 'ins' or 'eq'
        for t in x.kids():
            if t.tag == 'text': t.a['class'] = 'lb'
        x.a = {'class': f'sy {inst} {{{{ly.{id}.c}}}}', 'transform': '{{ly.%s.t}}' % id, 'onMouseDown': '{{ly.%s.d}}' % id, 'onKeyDown': '{{ly.%s.k}}' % id, 'tabindex': '0', 'role': 'button', 'aria-label': f'{n}. Arrow keys move it'}
    for x in svg.kids():
        if x.tag == 'path': x.a['class'] = (x.a.get('class') or '') + ' pi'
    s0 = near[1]; cons = {}; ids = {v['n']: i for i, v in S.items()}
    def near_(i, p):
        v = S[i]; return v['x'][0] - 14 <= p[0] <= v['x'][0] + v['b'][0] + 14 and v['x'][1] - 14 <= p[1] <= v['x'][1] + v['b'][1] + 14
    cns = svg.all(lambda x: x.has('cn'))
    for x in mm.all(lambda x: x.has('cn')): x.a.pop('data-cn', None)
    body = lambda q, cls, a: f'<g class="cn {cls}" role="button" tabindex="0" aria-label="{a}" onMouseDown="{{{{{q}.d}}}}" onKeyDown="{{{{{q}.f}}}}">' + ''.join(f'<path class="{c}" d="{{{{{q}.{h}}}}}"></path>' for c, h in (('hl', 'p'), ('hit', 'p'), ('cs', 'p'), ('ci', 'p'), ('cf flow', 'p'), ('ca', 'r'), ('cx', 'b'), ('le', 'l'))) + '</g>'
    for i, x in enumerate(cns):
        a_, b_, kd, st0, w_, by_, _ = x.a['data-cn'].split('|'); P = C.polys(x.kids()[0].a['d']); id = f'c{i}'; A, B = ids.get(a_, ''), ids.get(b_, '')
        if A and not near_(A, P[0][0]): A = ''
        if B and not near_(B, P[0][-1]): B = ''
        cons[id] = dict(a=a_, b=b_, k=kd, s=st0, w=w_, by=by_, P=P, at=A, bt=B)
        x.swap(parse(body(f'ly.{id}', '{{ly.%s.c}}' % id, f'{C.KN[kd]} from {a_} to {b_}')).c[0])
    last = svg.all(lambda x: x.has('cn'))[-1]; last.p.add(parse('<sc-for list="{{ly.wires}}" as="mw" hint-placeholder-count="0">' + body('mw', '{{mw.c}}', '{{mw.lab}}') + '</sc-for>').c[0], last.idx() + 1)
    wires = opt.get('wires') or []; k.d['wr'] = wires; s1 = opt.get('sel')
    if s1 and '|' in s1: s1 = next(i for i, c in cons.items() if f"{c['a']}|{c['b']}" == s1)
    wire = opt.get('wire')
    if wire: wire['a'] = ids[wire['a']]
    for w in wires: w['a'] = ids[w['a']]
    bs = 'var(--ink-blue-7)'
    sel.swap(parse('<sc-for list="{{ly.made}}" as="md" hint-placeholder-count="0"><g transform="{{md.t}}" class="sy eq" role="button" tabindex="0" aria-label="{{md.n}}" onMouseDown="{{md.d}}" onKeyDown="{{md.k}}"><use href="{{md.u}}"></use><text class="lb" x="24" y="62" text-anchor="middle" font-size="12" font-weight="500" fill="var(--ink-gray-8)">{{md.n}}</text></g></sc-for>').c[0])
    svg.add(parse(f'<sc-if value="{{{{ly.on}}}}" hint-placeholder-val="{{{{ true }}}}"><g transform="{{{{ly.selT}}}}" pointer-events="none" aria-hidden="true"><rect x="0" y="0" width="{{{{ly.w}}}}" height="{{{{ly.h}}}}" fill="none" stroke="{bs}" stroke-width="1.25"></rect><sc-for list="{{{{ly.hs}}}}" as="hd" hint-placeholder-count="8"><rect x="{{{{hd.x}}}}" y="{{{{hd.y}}}}" width="7" height="7" fill="var(--surface-base)" stroke="{bs}" stroke-width="1.25"></rect></sc-for></g></sc-if>').c[0])
    svg.a.update({'width': '100%', 'height': '100%', 'class': '{{ly.cls}}', 'onMouseMove': '{{ly.move}}', 'onMouseUp': '{{ly.up}}', 'onMouseLeave': '{{ly.up}}', 'onClick': '{{ly.tap}}'}); svg.a['style'] = 'display:block'
    svg.add(parse('<sc-if value="{{ly.wiring}}" hint-placeholder-val="{{ false }}"><path class="ghost" d="{{ly.ghost}}"></path><sc-for list="{{ly.pts}}" as="po" hint-placeholder-count="0"><circle class="{{po.c}}" cx="{{po.x}}" cy="{{po.y}}" r="4" onMouseDown="{{po.f}}"></circle></sc-for></sc-if>').c[0])
    tb = r.all(lambda x: x.a.get('data-gk') == 'tool')
    for x in tb:
        n = x.a.pop('data-v'); x.a.pop('data-gk'); q = n.split(' ')[0]; x.a['class'] = re.sub(r'\bon\b', '', x.a['class']).strip() + ' {{ly.tl.%s.c}}' % q; x.a.update({'onClick': '{{ly.tl.%s.f}}' % q, 'role': 'radio', 'aria-checked': '{{ly.tl.%s.s}}' % q})
    tb[0].p.a.update({'role': 'radiogroup', 'aria-label': 'Tools'})
    cv.add(parse('<sc-if value="{{ly.wiring}}" hint-placeholder-val="{{ false }}"><div class="wbar" style="position:absolute;left:50%;top:68px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:6px 6px 6px 8px;border-radius:12px;background:var(--surface-elevation-2);box-shadow:var(--shadow-2xl);font-size:13px;white-space:nowrap;max-width:calc(100% - 32px)"><button type="button" class="in" style="width:116px" aria-haspopup="listbox" aria-label="Kind of connection" onClick="{{ly.wf}}"><span class="grow">{{ly.wk}}</span>' + ic('chev-d', 'i s35') + '</button><span class="qs" role="status">{{ly.wh}}</span><button type="button" class="btn ghost" onClick="{{ly.wx}}">Cancel</button></div></sc-if>').c[0])
    # problems: loose ends join the ones the draft already has
    pr = next((x for x in cv.kids() if x.tag == 'div' and 'bottom:20px' in x.a.get('style', '')), None)
    if pr is not None:
        own = [x for x in pr.kids() if x.tag != 'button']; w = N('sc-if', {'value': '{{ly.nl}}', 'hint-placeholder-val': '{{ true }}'}); i = own[0].idx()
        for x in own: x.drop(); w.add(x)
        pr.add(w, i); pr.add(parse('<sc-if value="{{ly.lo}}" hint-placeholder-val="{{ false }}"><span style="color:var(--ink-amber-8);display:flex">' + ic('alert-t', 'i s35') + '</span><span style="color:var(--ink-gray-8)">{{ly.pb}}</span><span class="qs">{{ly.pd}}</span></sc-if>').c[0], i + 1)
    big.a['style'] = '{{ly.st}}'; cv.a['class'] = '{{ly.bg}}'
    for x in r.all(lambda x: x.has('tab') and x.t() == '125%'): x.c = ['{{ly.zt}}']
    # palette
    L = k.node('L', 'L', r=[], f=[], ct='', h=[]); pal = r.all(lambda x: 'data-pal' in x.a)
    defs = []
    for i, x in enumerate(pal):
        n = x.a.pop('data-pal'); q = k.id('r'); k.n[L]['r'].append(q); k.n[q] = dict(t='w', x=n.lower(), c=[n], nm=n); sv = x.kids()[0]; defs.append(f'<g id="pal{i}">' + ''.join(c if isinstance(c, str) else c.html() for c in sv.c) + '</g>')
        x.a['style'] += ';font:inherit;width:100%'; k.cls(x, f'k.{q}.c'); kk = next((q for q, m, _ in C.KINDS if m == n), None); b = k.node('b', a=[['wire', kk] if kk else ['place', n, f'pal{i}']]); k.button(x, onClick='{{k.%s.f}}' % b); x.a['aria-label'] = f'Draw: {n}' if kk else f'Add {n}'; x.a['title'] = x.a['aria-label']
    k.pal = L; svg.add(parse('<defs>' + ''.join(defs) + '</defs>').c[0], 0)
    # inspector: header, label, position follow the selection
    hd_type = ''; asd = r.find(lambda x: x.tag == 'aside'); hd = asd.kids()[0]
    if len(hd.kids()) >= 2 and len(hd.kids()[1].kids()) == 2: hd.kids()[1].kids()[0].c = ['{{ly.tag}}']; hd_type = hd.kids()[1].kids()[1].t(); hd.kids()[1].kids()[1].c = ['{{ly.type}}']
    mo = hd.find(lambda x: x.a.get('aria-label') == 'More')
    if mo is not None: k.act(mo, {'mn': [['Replace symbol', 'Symbols.dc.html'], ['Bring to front', [W.T('Moved to the front of its layer')]], '-', ['Remove', [['lyrm']], 'red']]})
    for f in asd.all(lambda x: x.has('fl')):
        lb = f.find(lambda x: x.has('lab')); t = lb.t() if lb else ''; box = f.find(lambda x: x.has('in'))
        h = {'Label': ('nm', 'tag'), 'X': ('fx', 'px'), 'Y': ('fy', 'py')}.get(t)
        if h and box is not None: box.c = [N('input', {'class': 'grow tab', 'type': 'text', 'aria-label': t, 'value': '{{ly.%s}}' % h[1], 'onChange': '{{ly.%s}}' % h[0]})]; box.a['data-done'] = ''
    st_ = next((x for x in asd.all(lambda x: x.tag == 'h3') if x.t() == 'States'), None)
    if st_ is not None:
        blk = st_.p.p; own = [x for x in blk.kids() if x.has('fl')]; w = N('sc-if', {'value': '{{ly.first}}', 'hint-placeholder-val': '{{ true }}'}); i = own[0].idx()
        for x in own: x.drop(); w.add(x)
        blk.add(w, i); blk.add(parse('<sc-if value="{{ly.other}}" hint-placeholder-val="{{ false }}"><sc-for list="{{ly.ports}}" as="pt" hint-placeholder-count="0"><div class="fl"><span class="lab" style="display:flex;justify-content:space-between"><span>{{pt.a}}</span><span class="qs" style="font-size:12px">{{pt.c}}</span></span><button type="button" class="in" aria-haspopup="listbox" aria-label="{{pt.a}}" onClick="{{pt.f}}">' + ic('link', 'i s35') + '<span class="grow tab">{{pt.b}}</span>' + ic('chev-d', 'i s35') + '</button></div></sc-for></sc-if>').c[0])
    kids = asd.kids(); w = N('sc-if', {'value': '{{ly.on}}', 'hint-placeholder-val': '{{ true }}'})
    for x in kids: x.drop(); w.add(x)
    asd.add(w); [asd.add(x) for x in parse(C.inspector()).c if isinstance(x, N)]
    asd.add(parse('<sc-if value="{{ly.isn}}" hint-placeholder-val="{{ false }}"><div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:24px;text-align:center"><span style="color:var(--ink-gray-6);display:flex">' + ic('pointer') + '</span><h3 class="h3">Nothing selected</h3><p class="ps">Select a symbol or a connection to set its tags and states.</p></div></sc-if>').c[0])
    ty = (re.search(r'^(.*)$', hd_type) or [''])[0]; S[s0]['y'] = ty
    k.ly = dict(cw=688, ch=852, vw=vb[2], vh=vb[3], x=float(st['left']), y=float(st['top']), mw=mw, sel=s1 or (None if wire else s0), s0=s0, s=S, c=cons, tags=W.KTAGS, wire=wire, pr=[list(x) for x in opt.get('problems', [])], fv=opt.get('flow', ''), kinds=[[a, b, c, C.MEDIA[a]] for a, b, c in C.KINDS], states=[list(x) for x in C.STATES], media=C.MEDIAL)
    return True
