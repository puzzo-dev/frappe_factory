"""Connections: the lines between symbols (pipe, chute, belt, duct, power line) and their four states.
The same drawing is used by the layout editor, its preview, the live plant pages, the legend and the symbol library.
State is told by shape first: Running is filled with moving dashes and arrows, Off is hollow, Blocked adds two bars, No data is dotted."""
import re
KINDS = [('pipe', 'Pipe', 'Water, oil, steam, slurry'), ('chute', 'Chute', 'Grain, seed, feed, husk, by gravity or auger'), ('belt', 'Belt', 'Bags, bottles, trays, eggs, cake'), ('duct', 'Air duct', 'Air, dust, husk, exhaust'), ('power', 'Power line', 'Grid, generator, boards')]
KN = {k: n for k, n, _ in KINDS}
STATES = [('run', 'Running', 'Filled. Dashes move the way it flows and arrows point there.'), ('off', 'Off', 'Hollow. What feeds it has stopped, or a valve on the way is closed.'),
          ('blk', 'Blocked', 'Two bars. What feeds it runs, but the next machine tripped or the flow tag reads under its limit.'), ('nod', 'No data', 'Dotted. A tag it depends on is stale, or the edge box is offline.')]
SN = {k: n for k, n, _ in STATES}

def polys(d):
    """M, H and V paths to point lists."""
    out, x, y = [], 0, 0
    for c, a in re.findall(r'([MHVL])\s*([-\d. ,]+)', d):
        v = [float(t) for t in re.split(r'[ ,]+', a.strip())]
        if c == 'M': x, y = v; out.append([[x, y]]); continue
        if c == 'H': x = v[0]
        elif c == 'V': y = v[0]
        else: x, y = v
        out[-1].append([x, y])
    return out
f = lambda v: f'{v:.1f}'.rstrip('0').rstrip('.')
def path(P): return ' '.join('M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in p) for p in P)
def _segs(p): return [(a, b, abs(a[0] - b[0]) + abs(a[1] - b[1])) for a, b in zip(p, p[1:])]
def _tri(a, b, t=.5, s=4.5):
    L = max(1e-6, ((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2) ** .5); u, v = (b[0] - a[0]) / L, (b[1] - a[1]) / L; x, y = a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t
    return f'M{f(x + u * s)} {f(y + v * s)} L{f(x - u * s * .7 - v * s)} {f(y - v * s * .7 + u * s)} L{f(x - u * s * .7 + v * s)} {f(y - v * s * .7 - u * s)} Z'
def arrows(P, s=4.5):
    o = []
    for p in P:
        g = _segs(p); m = max(g, key=lambda q: q[2]) if g else None
        if not m or m[2] < 9: continue
        o.append(_tri(m[0], m[1], .5, s)); e = g[-1]
        if e is not m and e[2] >= 26 and sum(q[2] for q in g) > 220: o.append(_tri(e[0], e[1], .5, s))
    return ' '.join(o)
def bars(P):
    if not P: return ''
    a, b, L = max(_segs(P[-1]), key=lambda q: q[2]); u, v = (b[0] - a[0]) / (L or 1), (b[1] - a[1]) / (L or 1); x, y = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2; o = ''
    for k in (-3, 3): o += f'M{f(x + u * k - v * 7)} {f(y + v * k + u * 7)} L{f(x + u * k + v * 7)} {f(y + v * k - u * 7)} '
    return o.strip()

def conn(d, a='', b='', kind='pipe', st='run', carries='', by='', ret=False):
    """One connection. a and b are the symbols it joins, by is what its state follows."""
    P = polys(d); q = path(P)
    return (f'<g class="cn k-{kind} {"idle" if st == "off" else st}" data-cn="{a}|{b}|{kind}|{st}|{carries}|{by}|{1 if ret else ""}"><path class="cs" d="{q}"/><path class="ci" d="{q}"/><path class="cf flow" d="{q}"/>'
            f'<path class="ca" d="{arrows(P)}"/><path class="cx" d="{bars(P)}"/></g>')
def chain(names, ds, kind='pipe', st='run', carries='', by=None):
    """A row of machines joined one after the other: names has one more entry than ds."""
    return ''.join(conn(d, a, b, kind, st, carries, (by or {}).get(a, '')) for a, b, d in zip(names, names[1:], ds))
def row(xs, y, names, kind='pipe', st='run', carries='', w=60, by=None, rev=False):
    """The same, for symbols standing in a row at x positions xs (each w wide)."""
    e = lambda x, right: x + w - 7 if right else x + 7
    return chain(names, [f'M{e(p, not rev)} {y} H{e(q, rev)}' for p, q in zip(xs, xs[1:])], kind, st, carries, by)
def sample(kind='pipe', st='run', w=26, h=14):
    return f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" aria-hidden="true" style="display:block;flex-shrink:0">{conn(f"M1 {h / 2} H{w - 1}", kind=kind, st=st)}</svg>'.replace(' data-cn="||%s|%s|||"' % (kind, st), '')
def icon48(kind): return conn('M3 24 H45', kind=kind).replace(f' data-cn="||{kind}|run|||"', '')

CSS = '''.cn path{fill:none;stroke-linejoin:round}.cn .cs{stroke:var(--ink-gray-6);stroke-width:var(--cw,5)}.cn .ci{stroke:var(--surface-base);stroke-width:var(--ci,2.6)}.cn .cf{stroke:var(--ink-gray-8);stroke-width:1.6;display:none}.cn .ca{display:none;stroke:none;fill:var(--ink-gray-8)}.cn .cx{display:none;stroke:var(--ink-amber-7);stroke-width:2.4}
.cn.run .ci{stroke:var(--surface-gray-4)}.cn.run .cf,.cn.run .ca,.cn.blk .cx{display:inline}.cn.idle .cs{stroke:var(--ink-gray-5)}.cn.blk .cs{stroke:var(--ink-amber-7)}.cn.nod .cs{stroke:var(--ink-gray-5);stroke-width:2.2;stroke-dasharray:.1 5;stroke-linecap:round}.cn.nod .ci{display:none}
.k-chute{--cw:7;--ci:4.6}.k-chute .cf{stroke-width:2.6;stroke-dasharray:.1 6.5;stroke-linecap:round}.k-belt{--cw:8;--ci:5.6}.k-belt .cf{stroke-width:3.6;stroke-dasharray:4 9}.k-duct{--cw:10;--ci:7.6}.k-duct .cf{stroke-dasharray:8 18}.k-power{--cw:3;--ci:1}.k-power.run .ci{stroke:var(--ink-gray-6)}.k-power .cf{display:none!important}
'''
LEGEND = '<span class="lgc" aria-label="Connections">' + ''.join(f'<span>{sample("pipe", k)}{n}</span>' for k, n, _ in STATES) + '</span>'

MEDIA = {'pipe': 'Water', 'chute': 'Product', 'belt': 'Product', 'duct': 'Air', 'power': 'Power'}
MEDIAL = ['Product', 'Water', 'Treated water', 'Permeate', 'Concentrate', 'Oil', 'Steam', 'Feed', 'Eggs', 'Packs', 'Air', 'Dust', 'Husk', 'Power', 'Diesel']
def inspector():
    """Side panel of a selected connection: what it joins, what it carries, where its state comes from, and its link to Process flow."""
    from ff import ic
    ch = ic('chev-d', 'i s35')
    sel = lambda lab, v, f, c='', hint='': f'<div class="fl"><span class="lab">{lab}</span><button type="button" class="in {c}" aria-haspopup="listbox" aria-label="{lab}" onClick="{{{{ly.cn.{f}}}}}"><span class="grow">{{{{ly.cn.{v}}}}}</span>{ch}</button>{hint}</div>'
    rd = lambda n, t, d: f'<div class="crd" style="display:grid;grid-template-columns:16px minmax(0,1fr);gap:8px;padding:4px 0"><button type="button" class="rd {{{{ly.cn.s{n}}}}}" role="radio" aria-checked="{{{{ly.cn.a{n}}}}}" aria-label="{t}" onClick="{{{{ly.cn.f{n}}}}}" style="margin-top:2px"></button><span style="display:flex;flex-direction:column;gap:2px"><span style="font-size:14px;color:var(--ink-gray-8)">{t}</span><span class="qs">{d}</span></span></div>'
    return f'''<sc-if value="{{{{ly.isc}}}}" hint-placeholder-val="{{{{ false }}}}"><div class="cnp" style="display:flex;flex-direction:column;flex:1;min-height:0">
<div style="padding:14px 16px;display:flex;gap:10px;align-items:center;border-bottom:1px solid var(--outline-gray-1)"><span style="width:36px;height:36px;border-radius:8px;border:1px solid var(--outline-gray-1);display:grid;place-items:center;color:var(--ink-gray-7)">{ic("pipe")}</span><span style="display:flex;flex-direction:column;gap:2px;flex:1;min-width:0"><span style="font-weight:600;color:var(--ink-gray-9);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{{{ly.cn.t}}}}</span><span class="qs">{{{{ly.cn.y}}}}</span></span><button type="button" class="btn ghost ico" aria-label="Remove connection" title="Remove connection" onClick="{{{{ly.rm}}}}">{ic("trash")}</button></div>
<div style="flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:14px">
{sel('Kind', 'k', 'kf')}{sel('From', 'a', 'af', '{{ly.cn.ac}}')}{sel('Feeds', 'b', 'bf', '{{ly.cn.bc}}', '<sc-if value="{{ly.cn.bad}}" hint-placeholder-val="{{ false }}"><span class="errm">Join both ends so it has a state</span></sc-if>')}{sel('Carries', 'w', 'wf')}
<div style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;justify-content:space-between;align-items:center"><h3 class="h3">State</h3><span class="bd {{{{ly.cn.sc}}}}">{{{{ly.cn.sv}}}}</span></div><span class="qs" style="line-height:1.5">{{{{ly.cn.sd}}}}</span>
<div role="radiogroup" aria-label="Where its state comes from">{rd(0, 'Follows the machines', 'What feeds it, and any valve on the way')}{rd(1, 'A flow tag', 'Running above a limit')}{rd(2, 'A running tag', 'On or off, straight from the PLC')}</div>
<sc-if value="{{{{ly.cn.istag}}}}" hint-placeholder-val="{{{{ false }}}}"><button type="button" class="in" aria-haspopup="listbox" aria-label="Tag" onClick="{{{{ly.cn.tf}}}}">{ic("link", "i s35")}<span class="grow tab">{{{{ly.cn.tag}}}}</span>{ch}</button></sc-if>
<sc-if value="{{{{ly.cn.isflow}}}}" hint-placeholder-val="{{{{ false }}}}"><div class="fl"><span class="lab">Running above</span><span class="in" data-done=""><input class="grow tab" type="text" aria-label="Running above" value="{{{{ly.cn.lim}}}}" onChange="{{{{ly.cn.lf}}}}"></span></div></sc-if></div>
<div style="display:flex;flex-direction:column;gap:8px"><h3 class="h3">See it as</h3><div class="cnseg" role="group" aria-label="See it as"><sc-for list="{{{{ly.cn.p}}}}" as="cp" hint-placeholder-count="4"><button type="button" class="{{{{cp.c}}}}" aria-pressed="{{{{cp.s}}}}" onClick="{{{{cp.f}}}}">{{{{cp.l}}}}</button></sc-for></div><span class="qs">Only here in the editor, to check how each state looks.</span></div>
<sc-if value="{{{{ly.cn.join}}}}" hint-placeholder-val="{{{{ true }}}}"><div style="display:flex;flex-direction:column;gap:8px"><h3 class="h3">Process flow</h3>
<sc-if value="{{{{ly.cn.newf}}}}" hint-placeholder-val="{{{{ false }}}}"><label style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;font-size:14px"><span class="qs" style="line-height:1.5">{{{{ly.cn.fn}}}}</span><span class="sw on"></span></label></sc-if>
<sc-if value="{{{{ly.cn.inf}}}}" hint-placeholder-val="{{{{ false }}}}"><span class="qs" style="line-height:1.5">{{{{ly.cn.fl}}}} <a href="AssetFlow.dc.html">Open Process flow</a></span></sc-if><sc-if value="{{{{ly.cn.nf}}}}" hint-placeholder-val="{{{{ false }}}}"><span class="qs" style="line-height:1.5">{{{{ly.cn.fl}}}}</span></sc-if></div></sc-if>
</div></div></sc-if>'''
EDCSS = '''.cn{cursor:pointer;outline:none}.cn .hit{stroke:transparent;stroke-width:16}.cn .hl{stroke:var(--ink-blue-7);stroke-width:calc(var(--cw,5) + 5);opacity:0}.cn:hover .hl,.cn:focus-visible .hl{opacity:.25}.cn.sel .hl{opacity:.45}.cn .le{fill:var(--surface-base);stroke:var(--ink-red-7);stroke-width:2.4}.nopi .cn{display:none}
.wiring .sy{cursor:crosshair}.pt{fill:var(--surface-base);stroke:var(--ink-blue-7);stroke-width:1.6;cursor:crosshair}.pt.on,.pt:hover{fill:var(--ink-blue-7)}.ghost{fill:none;stroke:var(--ink-blue-7);stroke-width:2;stroke-dasharray:5 4;pointer-events:none}
.cnseg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;padding:2px;border-radius:8px;background:var(--surface-gray-2)}.cnseg button{appearance:none;border:0;background:none;font:inherit;font-size:13px;letter-spacing:0;height:24px;border-radius:6px;color:var(--ink-gray-7);cursor:pointer;padding:0;white-space:nowrap}.cnseg button.on{background:var(--surface-elevation-3);box-shadow:var(--shadow-sm);color:var(--ink-gray-9)}
'''
