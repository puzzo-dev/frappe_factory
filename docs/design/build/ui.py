"""frappe-ui page archetypes used by every desktop screen: list page, record page, dashboard strip.
One helper per component, so a company list and a plant list can't drift apart."""
import json
from ff import *

E_ = lambda s: s.replace('"', '&quot;')
PLANT_OPTS = ['All plants', 'Koyo 1', 'Plant B', 'Plant D', 'Oil mill', 'Rice mill', 'Poultry farm']
PL = {'Koyo 1': 'Main.dc.html', 'Oil mill': 'OilMill.dc.html', 'Rice mill': 'RiceMill.dc.html', 'Poultry farm': 'PoultryFarm.dc.html', 'Plant B': 'PlantB.dc.html', 'Plant D': 'PlantD.dc.html'}
KC = (('Plants', 'Plants.dc.html'), ('Koyo 1', 'Main.dc.html'))
KM = {"$preview": {"width": 1440, "height": 900}}

# ---- small pieces
def tabbtn(*opts, on=0, group='view', show=False, attrs=''):
    """frappe-ui TabButtons. opts: 'Label' or (label, count) or (label, count, match)."""
    o = ''
    for i, x in enumerate(opts):
        l, n, m = (list(x) + [None, None])[:3] if isinstance(x, tuple) else (x, None, None)
        c = f' <span class="n">{n}</span>' if n not in (None, '') else ''
        o += f'<span class="{"on" if i == on else ""}" data-v="{E_(l)}"{f" data-m={chr(34)}{E_(m)}{chr(34)}" if m is not None else ""}>{l}{c}</span>'
    return f'<div class="seg" data-g="{group}"{attrs}>{o}</div>'
def fsel(label, opts, match=None):
    """Filter bar Select, variant ghost: the first option means no filter."""
    m = f' data-match="{E_(json.dumps(match))}"' if match else ''
    return f'<span class="fsel" data-label="{E_(label)}" data-o="{E_("|".join(opts))}"{m}>{opts[0]}{ic("chev-d", "i s35")}</span>'
def search(ph, w=200): return f'<span class="in muted" style="width:{w}px" data-ph="{E_(ph)}">{ic("search")}<span class="grow">{ph}</span></span>'
VR = '<span class="vr" aria-hidden="true"></span>'
def bar(tabs='', filters=(), ph='Search', count='', more=''):
    """Filter bar: scope, then filters, then the count and search on the right (frappe-ui Tasks recipe)."""
    f = ''.join(filters)
    return f'<div class="fbar">{tabs}{VR if tabs and f else ""}{f}<span class="sp"></span>{more}<span class="qs" data-count>{count}</span>{search(ph)}</div>'
def sect(title, body='', right='', sub='', gap=12, cls=''):
    s = f'<span class="qs">{sub}</span>' if sub else ''
    return f'<section class="sec {cls}" style="gap:{gap}px"><div class="sh"><div class="sl"><h2 class="h2">{title}</h2>{s}</div>{right}</div>{body}</section>'
def per(now, week, month, w='This week', m='This month'):
    """A figure that follows the period tabs."""
    return f'<span data-mp="period" data-vals="{E_(json.dumps({w: week, m: month}, ensure_ascii=False))}">{now}</span>'
def strip(*items):
    """KPI strip: one row, thin dividers, no card per figure (frappe-ui Accounting recipe). (label, value, note[, ink[, href]])"""
    o = ''
    for it in items:
        k, v, d, ink, href = (list(it) + ['', ''])[:5]
        t = 'a' if href else 'div'
        o += f'<{t} class="stat"{f" href={chr(34)}{href}{chr(34)}" if href else ""}><span class="k">{k}</span><span class="v"{f" style={chr(34)}color:{ink}{chr(34)}" if ink else ""}>{v}</span><span class="d">{d}</span></{t}>'
    return f'<div class="strip" style="grid-template-columns:repeat({len(items)},minmax(0,1fr))">{o}</div>'
def alert(tone, icon, title, body='', actions='', layout='banner'):
    """frappe-ui Alert: the container stays gray; only the icon carries the colour."""
    b = f'<span class="tx">{body}</span>' if body else ''
    a = f'<span class="ac">{actions}</span>' if actions else ''
    return f'<div class="alert {tone}" role="status"><span class="ai">{ic(icon)}</span><span class="at"><span class="ttl">{title}</span>{b}</span>{a}</div>'
def empty(icon, title, text='', actions='', h=0):
    a = f'<span class="ea">{actions}</span>' if actions else ''
    t = f'<span class="es">{text}</span>' if text else ''
    return f'<div class="empty"{f" style={chr(34)}min-height:{h}px{chr(34)}" if h else ""}><span class="eic">{ic(icon, "i s6")}</span><span class="et">{title}</span>{t}{a}</div>'
def link(label, href): return f'<a class="lnk" href="{href}">{label}</a>'
def go(label, href, icon=None, kind='', attrs=''): return f'<a href="{href}" class="btn {kind}"{attrs}>{ic(icon) if icon else ""}{label}</a>'
def solid(label, icon=None, attrs=''): return f'<button type="button" class="btn solid"{attrs}>{ic(icon) if icon else ""}{label}</button>'
def person(ini, name): return f'<span class="who"><span class="av">{ini}</span><span class="c">{name}</span></span>'
INI = {'Uche N.': 'UN', 'Ngozi E.': 'NE', 'Adaeze K.': 'AK', 'Ifeoma D.': 'ID', 'Zainab U.': 'ZU', 'Musa A.': 'MA', 'Tunde B.': 'TB', 'Grace O.': 'GO', 'Bola N.': 'BN', 'Ibrahim K.': 'IK', 'Kemi E.': 'KE', 'Sani I.': 'SI', 'Femi A.': 'FA', 'Halima S.': 'HS', 'Chidi O.': 'CO', 'Amaka F.': 'AF', 'Sule M.': 'SM', 'Funmi T.': 'FT', 'Ade O.': 'AO', 'Yusuf B.': 'YB', 'Kunle A.': 'KA'}
def who(name): return person(INI.get(name, name[:2].upper()), name) if name and name in INI else f'<span class="qs c">{name or "—"}</span>'

# ---- list
def prio(p): return f'<span class="bd {({"1": "red", "2": "amber", "3": "gray"})[str(p)]}" style="min-width:26px;justify-content:center">P{p}</span>'
def two(a, b, cls=''): return f'<span class="c"><div class="t1 {cls}">{a}</div><div class="m">{b}</div></span>'
def one(a, cls='t1'): return f'<span class="c {cls}">{a}</span>'
def num(a, b=''): return f'<span class="c r tab nm"><span>{a}</span>{f"<span class=m>{b}</span>" if b else ""}</span>'
def table(cols, heads, rows, id='', select=False, h=44, menu=None, foot='', none=None):
    """frappe-ui List with ListHeader. heads: 'Label' or ('Label','r') or '' (no sort).
    rows: dict(cells, href, x, tab, act, menu)."""
    W = 'grid-template-columns:' + ('16px ' if select else '') + cols + (' 24px' if menu else '')
    hd = ('<span class="cb" data-all></span>' if select else '') + ''.join((f'<span class="r" data-sort>{x[0]}</span>' if isinstance(x, tuple) else f'<span data-sort>{x}</span>') if x else '<span></span>' for x in heads) + ('<span></span>' if menu else '')
    o = ''
    for r in rows:
        r = r if isinstance(r, dict) else {'cells': r}
        a = ''.join(f' data-{k}="{E_(str(v))}"' for k, v in r.items() if k in ('x', 'tab', 'n', 'mm') and v)
        on = f' onclick="location.href=\'{r["href"]}\'"' if r.get('href') else ''
        m = f'<button type="button" class="btn ghost xs ico" aria-label="Row actions" data-menu="{r.get("menu", menu)}">{ic("more", "i s35")}</button>' if menu else ''
        sel = '<span class="cb" data-row></span>' if select else ''
        o += f'<div class="lr{" " + r["cls"] if r.get("cls") else ""}" style="{W};min-height:{h}px"{a}{on}>{sel}{"".join(r["cells"])}{m}</div>'
    e = f' data-none="{E_(none)}"' if none else ''
    return f'<div class="list"{f" id={chr(34)}{id}{chr(34)}" if id else ""}{e}><div class="lh" style="{W}">{hd}</div>{o}</div>{foot}'
def more(shown, total): return f'<div class="lf"><span class="qs">{shown} of {total}</span>{btn("Load more", kind="ghost")}</div>'
def views(group, *panes):
    """Panes switched by a TabButtons group: (value, html)."""
    return ''.join(f'<div class="pane" data-show="{group}={E_(v)}">{h}</div>' for v, h in panes)

# ---- pages
def list_page(name, title, active, crumbs, actions, body, scope='plant', **kw):
    write(name, page(title, shell(active, header(crumb(*crumbs), actions), f'<div class="body lst">{body}</div>', scope=scope, **kw), KM))
def meta(rows, *sections):
    """Record panel: label and value rows, then short sections."""
    r = ''.join(f'<div class="prow"><span>{a}</span><span>{b}</span></div>' for a, b in rows)
    s = ''.join(f'<section class="ps_"><h3 class="h3">{t}</h3>{h}</section>' for t, h in sections)
    return f'<aside class="panel" aria-label="Details"><div class="pb_"><div class="rows">{r}</div>{s}</div></aside>'
def feed(*ev):
    """Activity: (icon, html, time[, tone])"""
    o = ''
    for e in ev:
        i, t, w, tone = (list(e) + [''])[:4]
        st = f' style="color:var(--ink-{tone}-7)"' if tone else ''
        o += f'<div class="ev"><span class="ic"{st}>{ic(i)}</span><span>{t} <span class="w">· {w}</span></span></div>'
    return f'<div class="tline">{o}</div>'
def kv(*rows): return '<div class="divy kvs">' + ''.join(f'<div><span>{a}</span><span class="tab">{b}</span></div>' for a, b in rows) + '</div>'
def record(title, active, crumbs, status, actions, body, panel, tabs='', width=770, **kw):
    """Detail and meta panel: content column, then a 20rem panel with a left border."""
    head = header(f'<div class="ht">{crumb(*crumbs)}{status}</div>', actions)
    return page(title, shell(active, head, f'<div class="rec"><div class="rc">{tabs}<div class="body" style="max-width:{width + 40}px;margin:0 auto;width:100%">{body}</div></div>{panel}</div>', **kw), KM)
def tabs(group, *names, on=0):
    o = ''.join(f'<span class="t{" on" if i == on else ""}" data-v="{E_(n[0] if isinstance(n, tuple) else n)}">{n[0] + f" <span class=n>{n[1]}</span>" if isinstance(n, tuple) else n}</span>' for i, n in enumerate(names))
    return f'<div class="tabs" role="tablist" data-g="{group}">{o}</div>'
def dialog(title, msg, body='', foot='', back='#', width=512, wide=False):
    """frappe-ui Dialog: 24px gutters, title 18/600, no rule above the actions, actions on the right."""
    m = f'<p class="dm">{msg}</p>' if msg else ''
    x = f'<a href="{back}" class="btn ghost ico" aria-label="Close">{ic("x")}</a>'
    return f'<div class="dh"><h2>{title}</h2>{x}</div><div class="db">{m}{body}</div><div class="df">{foot}</div>'

UICSS = """
.ff a{color:inherit}.ff a.lnk,.prow a,.qs a,.ps a,.p a,.alert .tx a{color:var(--ink-gray-8)!important;text-decoration:underline;text-decoration-color:var(--outline-gray-3);text-underline-offset:3px}.ff a.lnk:hover,.prow a:hover{text-decoration-color:var(--ink-gray-8)}
.ff a.btn,.ff a.stat{color:var(--ink-gray-8)}.ff a.btn.solid{color:var(--ink-base)}
.bd.s-red{color:var(--ink-red-7);background:var(--surface-red-2)}.bd.s-amber{color:var(--ink-amber-8);background:var(--surface-amber-2)}
.seg .n,.tabs .n{margin-left:4px;color:var(--ink-gray-6);font-size:12px;font-variant-numeric:tabular-nums}
.fsel{display:inline-flex;align-items:center;gap:4px;height:28px;padding:0 6px 0 8px;border-radius:8px;font-size:14px;color:var(--ink-gray-7);white-space:nowrap;cursor:pointer}.fsel:hover{background:var(--surface-gray-3)}.fsel .i{color:var(--ink-gray-6)}
.fbar{display:flex;align-items:center;gap:4px;flex-wrap:wrap;min-height:28px}.fbar .sp{flex:1}.fbar .in{margin-left:12px}.vr{width:1px;height:16px;background:var(--outline-gray-2);margin:0 8px}
.body.lst{gap:16px}.pane{display:flex;flex-direction:column;gap:16px}
.sec{display:flex;flex-direction:column}.sh{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:28px}.sl{display:flex;align-items:baseline;gap:8px;min-width:0}
.strip{display:grid}.stat{display:flex;flex-direction:column;gap:4px;padding:0 16px;border-left:1px solid var(--outline-gray-2);min-width:0}.stat:first-child{padding-left:0;border-left:0}.stat .k{font-size:13px;color:var(--ink-gray-6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.stat .v{font-size:20px;font-weight:600;color:var(--ink-gray-9);font-variant-numeric:tabular-nums;line-height:1.3;white-space:nowrap}.stat .v small{font-size:13px;font-weight:400;color:var(--ink-gray-6)}.stat .d{font-size:13px;color:var(--ink-gray-6);line-height:1.4}a.stat:hover .k{color:var(--ink-gray-8)}
.alert{align-items:center;border:0}.alert .ai{display:flex}.alert .at{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}.alert .tx{font-size:13px;line-height:1.5;color:var(--ink-gray-7)}.alert .ac{display:flex;gap:8px;flex-shrink:0}
.empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:64px 0;text-align:center}.eic{width:48px;height:48px;border-radius:50%;background:var(--surface-gray-2);color:var(--ink-gray-6);display:grid;place-items:center;margin-bottom:4px}svg.i.s6{width:24px;height:24px;flex-basis:24px;stroke-width:1.5}.et{font-size:14px;color:var(--ink-gray-8)}.es{font-size:13px;line-height:1.5;color:var(--ink-gray-6);max-width:380px}.ea{display:flex;gap:8px;margin-top:8px}
.who{display:flex;align-items:center;gap:8px;min-width:0}.nm{display:flex;flex-direction:column;align-items:flex-end}.nm .m{margin-top:4px}.nm>span:first-child{color:var(--ink-gray-8)}
.lh>.r{display:flex}.lf{display:flex;justify-content:space-between;align-items:center}
.ht{display:flex;align-items:center;gap:10px;min-width:0}
.rec{display:flex;flex:1;min-height:0;overflow:hidden!important}.rc{flex:1;min-width:0;overflow:auto;display:flex;flex-direction:column}.rc>.tabs{position:sticky;top:0;background:var(--surface-base);z-index:2;flex:0 0 auto}
.panel{overflow-y:auto}.pb_{padding:12px 16px 40px;display:flex;flex-direction:column;gap:20px}.ps_{display:flex;flex-direction:column;gap:8px}.prow{min-height:30px;grid-template-columns:6.75rem minmax(0,1fr)}
.kvs>div{display:flex;justify-content:space-between;gap:12px;padding:7px 0;font-size:13px}.kvs>div>span:first-child{color:var(--ink-gray-7)}.kvs>div>span:last-child{color:var(--ink-gray-8);text-align:right}
.dialog>.dh{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:20px 24px 0}.dh h2{margin:0;font-size:18px;font-weight:600;color:var(--ink-gray-8)}.db{padding:16px 24px 0;display:flex;flex-direction:column;gap:16px;overflow:auto}.dm{margin:0;font-size:14px;line-height:1.5;color:var(--ink-gray-7)}.df{display:flex;justify-content:flex-end;align-items:center;gap:8px;padding:24px 24px 24px}
.fgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.dash{max-width:60rem;margin:0 auto;width:100%;gap:32px!important}.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px}
.live{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--ink-gray-6);margin-right:4px}.bulk{display:none}.sk{display:block;height:12px;border-radius:6px;background:var(--surface-gray-2);animation:ffpulse 1.6s ease-in-out infinite}@keyframes ffpulse{50%{opacity:.5}}
.pg{display:flex;flex-direction:column;gap:6px;min-width:0}.pg>.tab{display:flex;justify-content:space-between;gap:8px;color:var(--ink-gray-8)}.in.amber{background:var(--surface-amber-2);border-color:var(--surface-amber-2);color:var(--ink-amber-8);width:100%;max-width:280px}.in.amber .i{color:var(--ink-amber-8)}
.lanes{display:flex;flex-direction:column;gap:6px}.lane{display:grid;grid-template-columns:36px minmax(0,1fr);align-items:center;gap:8px;height:24px;font-size:13px;color:var(--ink-gray-7)}.lanes.wide .lane{grid-template-columns:96px minmax(0,1fr)}.lane .tk{position:relative;height:16px;border-radius:4px;overflow:hidden}.lane .tk>i{position:absolute;top:0;bottom:0}.lane.ax .tk{overflow:visible}.lane.ax .tk>span{position:absolute;font-size:12px;color:var(--ink-gray-6);font-variant-numeric:tabular-nums}.lg{display:flex;gap:16px;font-size:13px;color:var(--ink-gray-6)}.lg>span{display:inline-flex;align-items:center;gap:6px}.lg i{width:10px;height:10px;border-radius:3px}
.rt{display:flex;flex-direction:column;gap:8px}.rtl{display:flex;align-items:center;gap:8px}.rt h1{margin:0;font-size:18px;font-weight:600;color:var(--ink-gray-9)}.big{font-size:20px;font-weight:600;color:var(--ink-gray-9)}.big small{font-size:13px;font-weight:400;color:var(--ink-gray-6)}
.chartbox svg{max-width:100%;height:auto}.lg i.da{width:14px;height:0;border-radius:0;border-top:1.5px dashed currentColor}
.todo{display:grid;grid-template-columns:112px minmax(0,1fr);gap:10px 12px;margin:0;font-size:14px;line-height:1.5}.todo dt{color:var(--ink-gray-6);font-size:13px;line-height:21px}.todo dd{margin:0;color:var(--ink-gray-8)}
.steps{list-style:none;margin:0;padding:0}.steps li{position:relative;display:grid;grid-template-columns:24px minmax(0,1fr);gap:12px}.steps li:not(:last-child)::before{content:"";position:absolute;left:11.5px;top:32px;bottom:0;width:1px;background:var(--outline-gray-2)}
.mk.todo{grid-template-columns:1fr;gap:0;margin:4px 0 0}.mk{width:24px;height:24px;margin-top:4px;border-radius:50%;display:grid;place-items:center;font-size:12px;background:var(--surface-gray-2);color:var(--ink-gray-6)}.mk.done{background:var(--surface-gray-10);color:var(--ink-base)}.mk.now{background:var(--surface-base);border:1.5px solid var(--ink-gray-9);color:var(--ink-gray-9);font-weight:600}
.stc{min-width:0;padding-bottom:8px}.sth{display:flex;align-items:center;gap:8px;width:100%;min-height:32px;padding:0;border:0;background:none;font:inherit;letter-spacing:inherit;text-align:left;color:var(--ink-gray-6)}.sth>span:first-child{flex:1}.steps .done .sth{color:var(--ink-gray-8);cursor:pointer}.sth.cur{color:var(--ink-gray-9);font-weight:500}.sth .i{color:var(--ink-gray-6)}.sth .qs{font-weight:400}
.stb{display:flex;flex-direction:column;gap:12px;padding:8px 0 16px}.cks{background:var(--surface-gray-1);border-radius:8px;padding:4px 12px}.ckr{display:flex;align-items:center;gap:8px;min-height:30px;font-size:13px;color:var(--ink-gray-7)}.ckr .i{color:var(--ink-green-7)}.ckr.w .i{color:var(--ink-gray-6)}.ckr>span:nth-of-type(1){flex:1}
.smp{display:grid;grid-template-columns:16px minmax(0,1fr) auto;align-items:center;gap:10px;padding:4px 0}.smp>.i{color:var(--ink-gray-6)}.smp .t1{color:var(--ink-gray-8)}.smp .m{font-size:13px;color:var(--ink-gray-6);margin-top:3px}.smp b{font-weight:600}.sub{font-weight:500;color:var(--ink-gray-8);padding-top:4px}.sub .qs{font-weight:400}.sact{display:flex;justify-content:flex-end;align-items:center;gap:12px}.fgrid .full{grid-column:1/-1}.drop{display:flex;align-items:center;gap:8px;height:28px;padding:0 8px;border-radius:8px;border:1px dashed var(--outline-gray-3);font-size:14px;color:var(--ink-gray-6)}
.opts{display:flex;flex-direction:column;gap:2px}.opt{display:flex;gap:10px;align-items:flex-start;padding:8px 0;text-align:left}.opt .rd{margin-top:1px}.opt b{display:block;font-weight:400;color:var(--ink-gray-8)}.opt .qs{display:block;margin-top:2px}
.qv{display:flex;justify-content:space-between;font-size:13px;color:var(--ink-gray-8)}.cw{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:34px;font-size:13px}.cw .c{color:var(--ink-gray-8)}.stk{display:flex;flex-direction:column;gap:16px}.chk{display:flex;align-items:center;gap:10px;min-height:40px;color:var(--ink-gray-8);width:100%;text-align:left}.chk>span:nth-child(2){flex:1}.in.ta .grow{white-space:normal}
.alr{display:flex;gap:10px;align-items:flex-start;padding:8px 0}.alr>.bd{margin-top:1px}.alr .c{flex:1}.alr .t1{color:var(--ink-gray-8);font-size:14px;line-height:1.4}.alr .m{font-size:13px;color:var(--ink-gray-6);margin-top:3px}.rwy{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 8px;font-size:13px;color:var(--ink-gray-7);padding:4px 0}.rwy>.bar{grid-column:1/-1}.rwy>.tab{color:var(--ink-gray-8)}
.mim{background:var(--surface-gray-1);border-radius:12px;padding:12px;overflow:hidden}.crumb .btn.cr{font:500 16px Inter,sans-serif;color:var(--ink-gray-9);padding:0 6px;letter-spacing:.02em}.ps_ .sh{min-height:24px}.btn.cr .i{color:var(--ink-gray-6)}
.meter{display:grid;align-items:center;gap:12px;min-height:30px;font-size:13px}.meter>.tk{height:6px;border-radius:99px;background:var(--surface-gray-2);position:relative;overflow:hidden}.meter>.tk>i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--surface-gray-7)}
"""

LIVE = '<span class="live"><span class="dot g"></span>Live</span>'
def pick(noun, *acts):
    """List selection (List selectable): Select reveals the checkbox column and turns a row click into a toggle."""
    a = ''.join(btn(l, i, attrs='') .replace('<button', f'<button data-bulk="{E_(l)}"', 1) for l, i in acts)
    return f'<span class="bulk" data-bulkbar="{noun}">{a}</span><button type="button" class="btn ghost" data-selmode>{ic("check-list")}Select</button>'

# ---- SettingsDialog: sidebar with groups, a pinned panel header, a scrolling body (frappe-ui SettingsDialog geometry)
def sd_title(t, d, actions=''): return f'<header class="sdh"><div><h2>{t}</h2><p>{d}</p></div><div class="sda">{actions}</div></header>'
def settings_dialog(label, ini, sub, nav, panel):
    hd, _, rest = panel.partition('</header>')
    return f'''<div class="dialog sd" role="dialog" aria-modal="true" aria-label="{label}"><div class="sds"><div class="sdt"><span class="logo" style="width:24px;height:24px;flex-basis:24px;font-size:11px">{ini}</span><span class="c"><b>{label}</b><span class="qs">{sub}</span></span></div>{nav}</div>
<div class="sdp"><div class="sdx">{close_btn("dlg")}</div>{hd}</header><div class="sdb">{rest}</div></div></div>'''
SDCSS = '''.sd{left:50%;top:64px;transform:translateX(-50%);width:1100px;height:772px;display:flex}.sds{width:220px;flex-shrink:0;background:var(--surface-sidebar);border-right:1px solid var(--outline-gray-1);padding:8px;display:flex;flex-direction:column;overflow-y:auto}.sdt{display:flex;align-items:center;gap:8px;height:40px;padding:0 6px}.sdt .c{display:flex;flex-direction:column;line-height:1.2}.sdt b{font-weight:500;color:var(--ink-gray-8)}.sdt .qs{font-size:12px}.sdp{flex:1;min-width:0;display:flex;flex-direction:column;position:relative}.sdx{position:absolute;right:12px;top:12px;z-index:2}.sdh{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:40px 4.4rem 0;flex-shrink:0}.sdh>div:first-child{min-width:0}.sdh h2{margin:0;font-size:16px;font-weight:600;color:var(--ink-gray-8)}.sdh p{margin:4px 0 0;font-size:14px;line-height:1.45;color:var(--ink-gray-6)}.sda{display:flex;gap:8px;flex-shrink:0}.sdb{flex:1;min-height:0;overflow-y:auto;padding:0 4.4rem 64px}'''
