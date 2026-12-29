"""Layout editor boards: symbols on the canvas become selectable, movable and removable; the palette places new ones."""
import re
from tree import *
from ff import ic
import kit_wire as W
def edit(k):
    r = k.root; cv = r.find(lambda x: x.has('grid-bg')); mm = r.find(lambda x: x.a.get('aria-label') == 'Minimap')
    if cv is None or mm is None: return False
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
        x.p.add(N('path', {'d': '{{ly.%s.g}}' % id, 'class': 'mvp'}), x.idx())
    for x in svg.kids():
        if x.tag == 'path': x.a['class'] = (x.a.get('class') or '') + ' pi'
    s0 = near[1]; bs = 'var(--ink-blue-7)'
    sel.swap(parse('<sc-for list="{{ly.made}}" as="md" hint-placeholder-count="0"><g transform="{{md.t}}" class="sy eq" role="button" tabindex="0" aria-label="{{md.n}}" onMouseDown="{{md.d}}" onKeyDown="{{md.k}}"><use href="{{md.u}}"></use><text class="lb" x="24" y="62" text-anchor="middle" font-size="12" font-weight="500" fill="var(--ink-gray-8)">{{md.n}}</text></g></sc-for>').c[0])
    svg.add(parse(f'<sc-if value="{{{{ly.on}}}}" hint-placeholder-val="{{{{ true }}}}"><g transform="{{{{ly.selT}}}}" pointer-events="none" aria-hidden="true"><rect x="0" y="0" width="{{{{ly.w}}}}" height="{{{{ly.h}}}}" fill="none" stroke="{bs}" stroke-width="1.25"></rect><sc-for list="{{{{ly.hs}}}}" as="hd" hint-placeholder-count="8"><rect x="{{{{hd.x}}}}" y="{{{{hd.y}}}}" width="7" height="7" fill="var(--surface-base)" stroke="{bs}" stroke-width="1.25"></rect></sc-for></g></sc-if>').c[0])
    svg.a.update({'width': '100%', 'height': '100%', 'class': '{{ly.cls}}', 'onMouseMove': '{{ly.move}}', 'onMouseUp': '{{ly.up}}', 'onMouseLeave': '{{ly.up}}', 'onClick': '{{ly.up}}'}); svg.a['style'] = 'display:block'
    big.a['style'] = '{{ly.st}}'; cv.a['class'] = '{{ly.bg}}'
    for x in r.all(lambda x: x.has('tab') and x.t() == '125%'): x.c = ['{{ly.zt}}']
    # palette
    L = k.node('L', 'L', r=[], f=[], ct='', h=[]); pal = r.all(lambda x: 'data-pal' in x.a)
    defs = []
    for i, x in enumerate(pal):
        n = x.a.pop('data-pal'); q = k.id('r'); k.n[L]['r'].append(q); k.n[q] = dict(t='w', x=n.lower(), c=[n], nm=n); sv = x.kids()[0]; defs.append(f'<g id="pal{i}">' + ''.join(c if isinstance(c, str) else c.html() for c in sv.c) + '</g>')
        x.a['style'] += ';font:inherit;width:100%'; k.cls(x, f'k.{q}.c'); b = k.node('b', a=[['place', n, f'pal{i}']]); k.button(x, onClick='{{k.%s.f}}' % b); x.a['aria-label'] = f'Add {n}'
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
    ty = (re.search(r'^(.*)$', hd_type) or [''])[0]; S[s0]['y'] = ty
    k.ly = dict(cw=688, ch=852, vw=vb[2], vh=vb[3], x=float(st['left']), y=float(st['top']), mw=mw, sel=s0, s=S, tags=W.KTAGS)
    return True
