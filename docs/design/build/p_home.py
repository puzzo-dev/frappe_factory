"""Dashboard, Plants home and Resources on the frappe-ui page patterns."""
from ui import *
import re, os
_w = []
def _load(f, stop):
    s = open(f).read(); ns = {'__name__': 'x', 'write': lambda *a: None}; exec(compile(s[:s.index(stop)] if stop else s, f, 'exec'), ns); return ns
D_ = _load('s_dashboard.py', "par = [")
# ---- dashboard
def rows3(items, w='112px'):
    return '<div style="display:flex;flex-direction:column;gap:2px">' + ''.join(f'<div style="display:grid;grid-template-columns:{w} minmax(0,1fr) 56px;align-items:center;gap:12px;height:28px;font-size:13px"><span class="c" style="color:var(--ink-gray-8)">{n}</span>{b}<span class="tab r" style="display:flex;color:var(--ink-gray-8)">{v}</span></div>' for n, b, v in items) + '</div>'
def hb(p, mark=None): return f'<span style="height:10px;background:var(--surface-gray-2);border-radius:3px;position:relative"><i style="position:absolute;left:0;top:0;bottom:0;width:{p}%;border-radius:3px;background:var(--surface-gray-8)"></i>' + (f'<i style="position:absolute;left:{mark}%;top:-3px;bottom:-3px;width:1.5px;background:var(--ink-gray-9)"></i>' if mark else '') + '</span>'
oee = rows3([(n, hb(o, 80), f'{o}%') for n, o, _ in D_['plants']] + [('Plant D', '<span class="qs">Offline since 05:34</span>', '—')])
why = [('Motor overload', 65), ('Quality hold', 32), ('Seal temperature', 14), ('Needs a reason', 14), ('Screen blinding', 9), ('Power dip', 7)]
lost = rows3([(n, hb(m / 65 * 100), f'{m} min') for n, m in why], '128px')
def lines(): return D_['lines']().replace('viewBox="0 0 430 190"', 'viewBox="0 0 430 190"')
src = open('s_dashboard.py').read()
big = src.replace('W, H, L, B, T = 430, 190, 40, 24, 12', 'W, H, L, B, T = 960, 220, 40, 24, 12')
ns = {'__name__': 'x', 'write': lambda *a: None}; exec(compile(big[:big.index('par = [')], 'dash', 'exec'), ns)
wos = [('Pure water · 50 cl sachet', 'WO-0412', 'Koyo 1', '1,743', '7,200 bags', 24, 'Today', ('Stopped by trip', 'red'), 'RunDetail.dc.html'),
       ('Refined soybean oil · 1 L', 'WO-0118', 'Oil mill', '6.1', '8.4 t', 73, 'Today', ('In process', 'blue'), 'CoProduction.dc.html'),
       ('Parboiled long grain · 50 kg', 'WO-0233', 'Rice mill', '432', '600 bags', 72, 'Tomorrow', ('In process', 'blue'), 'CoProduction.dc.html'),
       ('Bottled water · 75 cl', 'WO-0790', 'Plant B', '14,200', '18,000 bottles', 79, 'Today', ('In process', 'blue'), 'CoProduction.dc.html'),
       ('Pure water · 50 cl sachet', 'WO-0309', 'Plant D', '8,820', '10,000 bags', 88, 'Yesterday', ('Overdue', 'amber'), 'CoProduction.dc.html')]
wt = table('minmax(0,1.6fr) 96px minmax(0,1.3fr) 92px 130px', ['Work order', 'Plant', 'Done', 'Due', 'Status'],
  [dict(href=h, cells=[two(t, w), one(p, ''), f'<span class="pg"><span class="tab">{d}<span class="qs">of {pl}</span></span><span class="bar"><i style="width:{pc}%"></i></span></span>', f'<span class="qs"{" style=color:var(--ink-amber-8)" if du == "Yesterday" else ""}>{du}</span>', bd(*s)]) for t, w, p, d, pl, pc, du, s, h in wos], h=56)
import inspect
head = header('<div class="crumb"><span class="cur">Dashboard</span></div>', f'{fsel("Plant", PLANT_OPTS)}{tabbtn("Today", "This week", "This month", group="period")}{btn("Export", "download")}')
fac = strip(('OEE', per('74%', '77%', '79%'), 'Target 80%', '', 'CoProduction.dc.html'), ('Plan attainment', per('81%', '88%', '91%'), per('Good output so far', 'Monday to now', '1 Nov to now'), '', 'CoProduction.dc.html'), ('Unplanned downtime', per('2 h 36 min', '14 h 20 min', '58 h 05 min'), per('12 stops, 4 need a reason', '71 stops, 4 need a reason', '296 stops, 4 need a reason'), '', 'CoDowntime.dc.html'), ('Open alarms', '11', '5 not acknowledged, now', '', 'CoAlarms.dc.html'), ('Interlock trips', per('1', '1', '7'), per('Koyo 1, 32 min', 'Koyo 1, 32 min', '1 still open'), 'var(--ink-red-7)', 'CoTrips.dc.html'))
man = strip(('Work orders open', '14', '3 due today, 1 overdue', '', 'CoProduction.dc.html'), ('Completed today', '6', 'Stock posted', '', 'CoProduction.dc.html'), ('Material shortages', '2', 'Antiscalant, bleaching earth', 'var(--ink-amber-8)', 'Resources.dc.html'), ('Quality inspections', '11', '1 rejected', '', 'CoHolds.dc.html'), ('Production plan', '78%', 'PP-2026-047, this week', '', 'CoProduction.dc.html'))
body = f'''<div class="body"><div class="body dash" style="padding:16px 0 40px;overflow:visible">
{sect("Factory", fac, sub="live from the plants")}
<div class="two">{sect("OEE by plant", oee, go("Plants", "Plants.dc.html", None, "ghost"))}{sect("Lost time by reason", lost, go("View all", "CoDowntime.dc.html", None, "ghost"))}</div>
{sect("Plan attainment", ns["lines"](), sub="good output against plan, last 14 days")}
{sect("Manufacturing", man, sub="from ERPNext")}
{sect("Open work orders", wt, go("View all", "CoProduction.dc.html", None, "ghost"))}</div></div>'''
for n, m in (('Dashboard', False), ('DashboardMenu', True)):
    write(n + '.dc.html', page('Dashboard', shell('Dashboard.dc.html', head, body, scope='company', menu_open=m), KM))
# ---- plants home
P_ = _load('s_plants.py', 'look = {')['plants']; C_ = _load('s_plants.py', 'conn = ')['rows_']
tone = {'Tripped': 'red', 'Alert': 'amber', 'Offline': 'gray', 'Running': 'green'}
def card(ini, name, m, st, note, foot, href):
    return f'''<a href="{href}" class="card pc" data-x="{name} {m} {st}" aria-label="Open {name}"><div style="display:flex;align-items:center;gap:10px"><span class="pic" aria-hidden="true">{ini}</span><span class="c" style="flex:1"><div class="t1" style="font-weight:600">{name}</div><div class="m">{m.replace(" · sample", "")}</div></span>{bd(st, tone[st])}</div><p class="ps" style="min-height:39px">{note}</p><span class="qs">{foot}</span></a>'''
cards = ''.join(card(*p) for p in P_)
def ptable(rows): return table('minmax(0,1.2fr) 100px minmax(0,2fr) minmax(0,1.2fr)', ['Plant', 'Status', 'Now', 'Output'], rows, id='plants', h=52, none='grid|No plants match|Change or clear the search')
pt = ptable([dict(href=h, x=f'{n} {m} {st}', cells=[two(n, m.replace(' · sample', '')), bd(st, tone[st]), f'<span class="qs c">{no}</span>', f'<span class="c">{fo}</span>']) for i, n, m, st, no, fo, h in P_])
def ctable(rows=C_): return table('minmax(0,1fr) minmax(0,1.3fr) minmax(0,1fr) 150px 88px', ['Plant', 'Setup', 'Edge box', 'Last data', 'Status'], [dict(cells=[one(a), f'<span class="qs c">{b}</span>', f'<span class="qs c">{c}</span>', f'<span class="tab">{d}</span>', bd(*e)]) for a, b, c, d, e in rows], h=44)
phead = header('<div class="crumb"><span class="cur">Plants</span></div>', go('Add plant', 'AddPlant.dc.html', 'plus', 'solid'))
PCSS = '.pc{display:flex;flex-direction:column;gap:12px;color:inherit}.pc:hover{background:var(--surface-gray-1)}.pic{width:36px;height:36px;flex:0 0 36px;border-radius:8px;background:var(--surface-gray-2);color:var(--ink-gray-7);display:grid;place-items:center;font-weight:600;font-size:13px}.gr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}'
pbody = f'''<div class="body lst" style="gap:20px">{bar(tabbtn("Cards", "Table", group="pv"), (fsel("Status", ["Any status", "Running", "Alert", "Tripped", "Offline"]),), "Search plants", "6 plants")}
{views("pv", ("Cards", f'<div class="gr" data-list="cards" data-none="grid|No plants match|Change or clear the search">{cards}</div>'), ("Table", pt))}
{sect("Connections", ctable(), go("Plants and sites", "CompanyTB.dc.html", None, "ghost"), "how each plant's data reaches this site")}</div>'''
write('Plants.dc.html', page('Plants', shell('Plants.dc.html', phead, pbody, scope='company'), KM, helmet_extra=PCSS))
