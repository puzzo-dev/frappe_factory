"""The plant page: pinned values, the live layout and the shift on the left; alarms, power and runway in the record panel.
Used by all six plants (Koyo 1 passes template holes so its scenario can switch between Run, Alert and Trip)."""
from ui import *
from conn import LEGEND
LEG = '<div class="lg"><span><i style="border-radius:50%;background:var(--ink-gray-6)"></i>Running</span><span><i style="border-radius:50%;border:1.5px solid var(--ink-gray-5)"></i>Stopped</span><span><i style="border-radius:50%;border:1.5px solid var(--ink-red-7)"></i>Fault</span></div>'
SHELLS = {}
LEGC = f'<div class="lg" style="padding:10px 0 0;gap:16px"><span class="qs">Connections</span>{LEGEND[len('<span class="lgc" aria-label="Connections">'):-len('</span>')]}</div>'
def al_row(p, t, m, un, href='', key=''):
    b = f'<button type="button" class="btn xs" data-act="ackp" data-hide>Acknowledge</button>' if un else ''
    tt = f'<a href="{href}">{t}</a>' if href else t
    return f'<div class="alr">{prio(p)}<span class="c"><div class="t1">{tt}</div><div class="m">{m}</div></span>{b}</div>'
def rw_row(n, v, p, w): return f'<div class="rwy"><span>{n}</span><span class="tab"{" style=color:var(--ink-amber-8)" if w else ""}>{v}</span><span class="bar"><i class="{"a" if w else ""}" style="width:{p}"></i></span></div>'
def power(g, gen, diesel): return kv(('Grid', g), ('Generator', gen), ('Diesel', diesel))
def head_(name, href, area, state, tone, live, layout_href, areas=()):
    m = f'<button type="button" class="btn ghost cr" data-layouts="{E_(json.dumps(list(areas)))}" aria-haspopup="menu">{area}{ic("chev-d")}</button>'
    c = crumb(('Plants', 'Plants.dc.html'), (name, href)).replace('</div>', f'<span class="sep" aria-hidden="true">/</span>{m}</div>', 1)
    return header(c.replace(f'<span class="cur">{name}</span>', f'<a href="{href}">{name}</a>'), f'<span class="live">{live}</span>{bd(state, tone)}{LV("full", go("Edit layout", layout_href, "pen"), True)}')
def frame(note, strip_, layout_note, svg, shift, alarms, pw_, runway, n_al, alarms_href='Alarms.dc.html', pre=''):
    left = f'''{note}<section class="sec" style="gap:12px" aria-label="Pinned tags"><div class="sh"><h2 class="h2">Pinned tags</h2>{LV("full", go("Edit", "PinnedTags.dc.html", None, "ghost"), True)}</div>{strip_}</section>
<section class="sec" style="gap:12px"><div class="sh"><div class="sl"><h2 class="h2">Layout</h2><span class="qs">{layout_note}</span></div>{LEG}</div><div><div class="mim">{svg}</div>{LEGC if "class=\"cn" in svg else ""}</div></section>{sect("This shift", shift)}'''
    pw = f'<section class="ps_"><div class="sh"><h3 class="h3">Power</h3>{go("Details", "Resources.dc.html", None, "ghost xs")}</div>{pw_}</section>' if pw_ else ''
    right = f'''<aside class="panel" aria-label="Now"><div class="pb_"><section class="ps_"><div class="sh"><h3 class="h3">Active alarms <span class="qs">{n_al or ''}</span></h3>{go("View all", alarms_href, None, "ghost xs")}</div><div class="divy">{alarms or '<p class="qs" style="margin:0;padding:4px 0">No active alarms</p>'}</div></section>{pw}<section class="ps_"><div class="sh"><h3 class="h3">Time left</h3><span class="qs">at current use</span></div>{runway}</section></div></aside>'''
    return f'<div class="rec"><div class="rc"><div class="body" style="gap:28px">{pre}{left}</div></div>{right}</div>'
def plant_screen(name, ini, href, area, status, pins, mimic_svg, legend_note, alarms, runway, shift, layout_href='LayoutEditor.dc.html', more_counts=None, live=None, foot=None, note=None, pw_=None):
    w, tone, _, _, msg = status
    st = strip(*[(n, f'{v} <small>{u}</small>' if u else v, m, 'var(--ink-amber-8)' if x else '') for n, v, u, m, x in pins])
    icon = {'Offline': ('gray', 'wifi-off'), 'Alert': ('amber', 'alert-t')}.get(w)
    t, _, b = msg.partition('. ')
    nt = note if note is not None else (alert(*icon, t, b) if icon else '')
    import data as D
    un = {a[2]: a[7] == 'Unacknowledged' for a in D.ALARMS}
    al = ''.join(al_row(p, t, m, un.get(t, w == 'Offline')) for p, _, t, m in alarms)
    rw = ''.join(rw_row(*r) for r in runway)
    body = frame(nt, st, legend_note, mimic_svg, strip(*shift), al, pw_, rw, len(alarms), 'Alarms.dc.html')
    import away as AW
    c = AW.counts(name) if name in AW.PL else {}
    counts = {'Alarms': c.get('a', ''), 'Interlock trips': c.get('t', ''), 'Quality holds': c.get('h', ''), 'Downtime': c.get('d', '')}
    SHELLS[href] = shell(href, head_(name, href, area, w, tone, live or '<span class="dot g"></span>Live', layout_href, [area]), body, plant=(ini, name), plant_href=href, counts=counts, layout_href=layout_href, foot=foot)
    return page(name, SHELLS[href], KM)
