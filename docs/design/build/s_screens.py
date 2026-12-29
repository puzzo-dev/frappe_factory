"""What a plant shows, built to fit its operation: the plant page (Plant settings, Plant page), its kiosks (Plant settings, Kiosks),
the kiosk builder, and two kiosks built from blocks for other kinds of factory."""
import re
from ff import *
from ui import *
from s_settings import nav, section, row, ptitle, PANEL_FILE, SDCSS, SWON, SWOFF
import s_kiosk as K
import symbols as S, symbols_ind as I

CH = lambda on=True: bd('Changed here', 'blue') if on else ''
o = lambda v, opts, w=220: f'<span class="in out" style="width:{w}px" data-o="{E_("|".join(opts))}"><span class="grow">{v}</span>{ic("chev-d", "i s35")}</span>'
KM_ = {"$preview": {"width": 1440, "height": 900}}

# ================= Plant page
PAGE = {
 'Koyo 1': dict(ini='K1', bg=None, tpl='Sachet and bottled water v3', f='SettingsPlantPage', live='Main', setup='SetupKoyo',
   pins=[('AT-401 Lead', 'µg/L, trip at 8', 0), ('AT-301 pH', 'Band 7.8 to 8.3', 1), ('AT-302 Conductivity', 'µS/cm, band 150 to 220', 0), ('AT-303 Turbidity', 'NTU, trip at 4', 0), ('UV-301 Intensity', '%, trip below 70', 0), ('FT-201 Permeate', 'm³/h', 0)],
   blocks=[('Pinned readings', 'Across the top', 1, 0), ('Layout', 'Treatment and filling', 1, 0), ('This shift', 'Under the layout', 1, 0), ('Active alarms', 'Side panel', 1, 0), ('Power', 'Side panel', 1, 1), ('Time left', 'Side panel, 5 supplies', 1, 0), ('Work orders', 'From ERPNext', 0, 0)],
   nums=[('Good output', 'Bags and share of plan'), ('Uptime', 'Time lost and why'), ('Run', 'Open production run'), ('Shift', 'Supervisor on duty')],
   opts=['Good output', 'Uptime', 'Run', 'Shift', 'Rejects', 'OEE', 'Water used', 'Diesel used'], off=()),
 'Poultry farm': dict(ini='PF', bg='PoultryFarm', tpl='Poultry farm v1', f='SettingsPlantPagePoultry', live='PoultryFarm', setup='SetupPoultry',
   pins=[('Eggs so far today', 'Grader count, in trays too', 0), ('Lay rate', '% of birds in lay', 0), ('H3 temperature', '°C, alert above 30', 1), ('H3 ammonia', 'ppm, alert above 25', 1), ('Feed per bird', 'g a day, band 105 to 120', 0), ('Water per bird', 'ml a day', 0)],
   blocks=[('Pinned readings', 'Across the top', 1, 0), ('Layout', 'Feed mill, houses and eggs', 1, 0), ('This shift', 'Under the layout', 1, 0), ('Active alarms', 'Side panel', 1, 0), ('Power', 'Side panel', 0, 1), ('Time left', 'Side panel, 4 supplies', 1, 0), ('Work orders', 'From ERPNext', 0, 0)],
   nums=[('Eggs this shift', 'Eggs and trays'), ('Mortality today', 'Birds and share of the flock'), ('Feed used today', 'Tonnes against plan')],
   opts=['Eggs this shift', 'Mortality today', 'Feed used today', 'Lay rate', 'Water used', 'Birds in lay', 'Cracked eggs'], off=('Production runs',)),
}
def grip(): return f'<span style="color:var(--ink-gray-5);display:flex">{ic("grip", "i s35")}</span>'
def page_panel(p):
    d = PAGE[p]
    pins = table('20px minmax(0,1fr) minmax(0,1.1fr) 110px', ['', 'Reading', 'Shows', 'Setup'], [[grip(), one(a), f'<span class="c qs">{b}</span>', f'<span>{CH() if c else bd("Template", "gray")}</span>'] for a, b, c in d['pins']], menu='pinrow', id='PIN')
    bl = table('20px minmax(0,1fr) minmax(0,1.1fr) 110px 44px', ['', 'Block', 'Where', 'Setup', 'Show'], [[grip(), one(a), f'<span class="c qs">{b}</span>', f'<span>{CH() if c else bd("Template", "gray")}</span>', f'<span class="sw{" on" if on else ""}"></span>'] for a, b, on, c in d['blocks']])
    nums = '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px">' + ''.join(field(f'Number {i + 1}', o(a, d['opts'], 0).replace('width:0px', 'width:100%;box-sizing:border-box'), hint=b) for i, (a, b) in enumerate(d['nums'])) + '</div>'
    menu = ['Alarms', 'Interlock trips', 'Quality holds', 'Production runs', 'Downtime', 'Resources', 'Trends', 'Shift handover']
    mn = '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 32px">' + ''.join(f'<label style="display:flex;align-items:center;justify-content:space-between;min-height:36px;font-size:14px;color:var(--ink-gray-8)"><span>{x}</span><span class="sw{"" if x in d["off"] else " on"}{" dis" if x == "Alarms" else ""}"></span></label>' for x in menu) + '</div>'
    sec = lambda t, s, b: f'<section style="display:flex;flex-direction:column;gap:10px"><div style="display:flex;flex-direction:column;gap:3px"><h3 class="h3">{t}</h3><span class="qs" style="line-height:1.5">{s}</span></div>{b}</section>'
    return ptitle('Plant page', f'What people see when they open {p}. Build it around what this plant makes.', go('Open the page', d['live'] + '.dc.html')) + f'''<div style="display:flex;flex-direction:column;gap:32px;padding-top:20px">
{alert("gray", "layers", f"Started from the {d['tpl']} template", "What was changed here has a blue mark. Management sees the same marks, and anything can go back to the template.", LV('co', go("See the changes", d["setup"] + ".dc.html")) + LV('h', '<button type="button" class="btn" data-act="setupreset">Go back to template</button>', True))}
{sec("Readings at the top", "Up to 6, from this plant's own tags.", pins + '<div><button type="button" class="btn ghost">Add a reading</button></div>')}
{sec("Blocks on the page", "Turn off what this plant does not use. Its records stay.", bl)}
{sec("Numbers for the shift", "Pick the ones this operation is run by.", nums)}
{sec("Menu", "The items people see in the sidebar and on the phone. Alarms always stay.", mn)}</div>'''
def over(name, p, active, panel, title='Plant settings'):
    d = PAGE[p]; nv = nav(active)
    if d['bg']:
        import plantpage as PP, s_industry
        bg, props, js, extra = PP.SHELLS[d['bg'] + '.dc.html'], KM_, 'return {};', ''
        own = {'Plant page': 'SettingsPlantPagePoultry.dc.html', 'Units': 'SettingsUnitsPoultry.dc.html', 'Kiosks': 'SettingsKiosksPoultry.dc.html', 'Positions': 'SettingsPositionsPoultry.dc.html', 'Checks and records': 'SettingsChecksPoultry.dc.html'}
        for k, f in PANEL_FILE.items(): nv = nv.replace(f'href="{f}"', f'href="{own.get(k, "Settings.dc.html")}"')
    else:
        import s_main as M
        bg, props, js, extra = shell('Settings.dc.html', M.head, M.body), M.props, M.js, M.extra
    dlg = f'''{closer("dlg")}<div class="ff ffov" style="position:absolute;inset:0;display:block;min-height:0;background:transparent"><label for="dlg" class="overlay" aria-label="Close"></label>
{settings_dialog('Plant settings', d['ini'], p + ' only', nv, panel)}</div>'''
    write(name, page(title, f'<div style="position:relative">{bg}{dlg}</div>', props, js, extra + SDCSS))

# ================= Kiosks at this plant
KS = {
 'Koyo 1': [('Filling hall T-02', 'F1 to F5', 'Filling operators, quality engineer', 'Line', 2, 'KioskEdit.dc.html'), ('Filling hall T-03', 'F6 to F10', 'Filling operators', 'Line', 0, 'KioskEdit.dc.html'),
            ('Maintenance T-05', 'All equipment', 'Plant engineers', 'Maintenance', 0, 'KioskEdit.dc.html'), ('Quality lab T-06', 'Analysers and holds', 'Quality engineer', 'Quality', 1, 'KioskEditQA.dc.html')],
 'Poultry farm': [('Houses T-01', 'H1 to H4', 'House attendants, quality engineer, farm technician', 'Houses', 3, 'KioskEditPoultry.dc.html'), ('Flock and egg lab T-02', 'Houses, eggs, feed and water', 'Quality engineer', 'Quality', 2, 'KioskEditQAPoultry.dc.html')]}
def kiosks_panel(p='Koyo 1'):
    t = table('minmax(0,1.1fr) minmax(0,1.2fr) 108px 130px 60px', ['Kiosk', 'Positions on it', 'Started from', 'Setup', ''], [dict(cells=[two(a, b), f'<span class="c qs" style="white-space:normal;line-height:1.4">{c}</span>', f'<span class="c qs">{v}</span>', f'<span>{bd(f"{n} change{chr(115) if n > 1 else str()}", "blue") if n else bd("Same as template", "gray")}</span>', go('Edit', h, None, 'ghost')]) for a, b, c, v, n, h in KS[p]], h=56)
    pos = 'SettingsPositions.dc.html' if p == 'Koyo 1' else 'SettingsPositionsPoultry.dc.html'
    return ptitle('Kiosks', f'The tablets at {p}. Each one is built from blocks for the positions that use it, and only those people can sign in.', '<button type="button" class="btn solid">New kiosk</button>') + f"""<div style="display:flex;flex-direction:column;gap:32px;padding-top:24px">{t}
{section('Rules for every kiosk here', [
  row('What each position does', 'Checks, records, and jobs are set on the position, so they follow the person to any tablet.', go('Open positions', pos)),
  row('Frappe login on the kiosk', 'Asked once, then only the PIN until it runs out.', o('7 days', ['1 day', '7 days', '30 days'], 110)),
  row('Sign out when idle', 'After no taps.', o('10 min', ['5 min', '10 min', '30 min'], 110)),
  row('Leaving full screen', 'Needs a shift supervisor’s name and PIN. A kiosk never opens the plant pages or management.', bd('Always on', 'gray')),
  row('Register a tablet', 'On the tablet, enter this code once. It then opens its kiosk and nothing else.', f'<span style="display:flex;gap:8px;align-items:center"><span class="tab" style="font-size:14px" data-x="tcode">T-9KQ-41R</span>{btn("New tablet code")}</span>')])}</div>"""

# ================= Kiosk builder
# The twelve kinds of block. A block is a kind plus settings; no kind belongs to one industry.
KINDS = [('Message', 'octagon', 'Alarms and trips people must see', 4), ('Machines and areas', 'factory', 'State and two numbers for each one', 4), ('Readings', 'gauge', 'Any tag, with its limits', 2), ('Count', 'bars', 'A number a machine or a person adds up', 2),
         ('Check', 'flask', 'Tests against limits, and when they are due', 2), ('Record', 'pen', 'Something that happened, written down', 1), ('Round', 'check-list', 'A list to tick off on a walk', 2), ('Jobs', 'clipboard', 'Maintenance and planned work', 2),
         ('Stop reasons', 'clock', 'Asks why a machine stopped', 4), ('Held product', 'shield', 'Lots waiting for a decision', 2), ('Layout', 'layout', 'The live drawing, or part of it', 4), ('Call', 'phone', 'Calls a person or sounds the siren', 1)]
KI = {k: i for k, i, _, _ in KINDS}
def tileset(items): return '<div style="display:grid;grid-template-columns:repeat(%d,minmax(0,1fr));gap:6px">' % len(items) + ''.join(f'<span style="display:flex;flex-direction:column;gap:2px;padding:8px;border-radius:8px;background:var(--surface-gray-1);min-width:0"><span class="qs c" style="font-size:12px">{a}</span><b class="c" style="font-size:14px;font-weight:600;color:var(--ink-gray-8)">{b}</b></span>' for a, b in items) + '</div>'
def chipset(items, n=4): return f'<div style="display:grid;grid-template-columns:repeat({n},minmax(0,1fr));gap:6px">' + ''.join(f'<span class="c" style="padding:8px;border-radius:8px;background:var(--surface-gray-1);font-size:12px;color:var(--ink-gray-7)">{a}</span>' for a in items) + '</div>'
def lines(items): return '<div class="divy">' + ''.join(f'<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;font-size:12px"><span class="c" style="color:var(--ink-gray-8)">{a}</span><span class="qs" style="font-size:12px;white-space:nowrap">{b}</span></div>' for a, b in items) + '</div>'
say = lambda t: f'<span class="c" style="font-size:13px;color:var(--ink-gray-8)">{t}</span>'
CK = {'k': ['Fill volume', 'Lead at SP-1', 'Seal and leak', 'Coliform plate', 'Date code and seal'], 'p': ['Egg quality', 'Drinking water', 'Feed batch', 'House swab', 'Cracked and dirty eggs', 'Bird weight'], 'b': ['Core temperature', 'Loaf weight', 'Crust and shape', 'Metal detector']}
RC = {'k': ['Rejects', 'Machine fault', 'Customer complaint'], 'p': ['Dead birds', 'Dead bird examination', 'Vaccination', 'Machine fault'], 'b': ['Burnt loaves', 'Machine fault']}
AR = {'k': ['F1', 'F2', 'F3', 'F4', 'F5'], 'p': ['H1', 'H2', 'H3', 'H4'], 'b': ['O1', 'O2', 'O3']}
def kset(kind, c, name):
    """At most three settings for each kind, whatever the industry."""
    chips = lambda xs: inp(' '.join(f'<span class="chip" style="height:20px">{x}</span>' for x in xs), 'out')
    return {'Message': [('Shows', ['Trips and P1 alarms', 'Every alarm on this kiosk', 'Supervisor messages too'])],
     'Machines and areas': [('Machines or areas', chips(AR[c])), ('Main number', {'k': ['Count', 'Rate per hour', 'Run time'], 'p': ['Temperature', 'Lay rate', 'Birds', 'Ammonia'], 'b': ['Temperature', 'Loaves', 'Time left']}[c]), ('Second number', {'k': ['Rate per hour', 'Rejects', 'Run time'], 'p': ['Lay rate', 'Deaths today', 'Feed per bird'], 'b': ['Time left', 'Loaves', 'Belt speed']}[c])],
     'Readings': [('Tags', chips({'k': ['AT-401', 'AT-302', 'AT-303', 'UV-301'], 'p': ['Feed', 'Water'], 'b': ['O1 zone 1', 'O1 zone 2']}[c])), ('Shows', ['Value and limits', 'Value and small trend'])],
     'Count': [('Counts', {'k': ['Bag', 'Sachet'], 'p': ['Tray', 'Egg', 'Bird'], 'b': ['Loaf', 'Tray of 12']}[c]), ('Split by', {'k': ['Nothing', 'Filler'], 'p': ['House', 'Egg size', 'Nothing'], 'b': ['Oven', 'Nothing']}[c]), ('Counted by', ['The person', 'A machine tag'] if c != 'k' else ['A machine tag', 'The person'])],
     'Check': [('Checks', ['All checks for the position', *CK[c]]), ('Shows', ['What is due, then what is done', 'Only what is due'])],
     'Record': [('Record', ([r for r in RC[c] if r.split()[0].lower()[:4] in name.lower()] or [r for r in RC[c] if 'fault' in r and 'fault' in name.lower()] or RC[c])[:1] + RC[c])],
     'Round': [('List', {'k': ['Treatment round', 'Start-up list'], 'p': ['Daily round', 'Cleaning after a flock'], 'b': ['Clean-down', 'Start-up list']}[c]), ('Starts', ['Every shift', 'Every morning', 'When someone starts it'])],
     'Jobs': [('Whose jobs', ['The person signed in', 'Everyone in the position', 'All on this kiosk']), ('Kind', ['All', 'Maintenance', 'Planned work'] if c != 'p' else ['Flock plan', 'Maintenance', 'All'])],
     'Stop reasons': [('Ask after', ['2 min', '1 min', '5 min']), ('Reasons', ['From Plant settings, 8 reasons', 'Pick for this kiosk'])],
     'Held product': [('Shows', ['Lots this person can decide', 'Every lot on hold'])],
     'Layout': [('Layout', {'k': ['Treatment and filling', 'Utilities and power'], 'p': ['Layer houses and egg room', 'Feed mill'], 'b': ['Bakery line']}[c]), ('Part shown', ['Only this kiosk’s machines', 'All of it'])],
     'Call': [('Calls', ['The supervisor on shift', 'The plant head', 'A person you pick']), ('Also', ['WhatsApp message', 'WhatsApp and the siren light', 'Nothing else'])]}[kind]
KE = {
 'KioskEdit': dict(p='Koyo 1', c='k', ini='K1', name='Filling hall T-02', live='KioskLine', tpl='Line view, from Sachet and bottled water v3', changes=2, href='Main.dc.html', back='SettingsKiosks', sel='Fillers',
   pos=[('Filling operator', 'Kemi E., Sani I., Yusuf B.'), ('Quality engineer', 'Grace O.'), ('Shift supervisor', 'Musa A.')], blocks=[
    ('Plant message', 'Message', 4, say('Line stopped by the lead interlock at 08:14'), 0),
    ('Fillers', 'Machines and areas', 4, tileset([(f'F{i}', n) for i, n in ((1, '3,890'), (2, '3,850'), (3, '3,920'), (4, '3,780'), (5, '3,880'))]), 0),
    ('Why it stopped', 'Stop reasons', 4, chipset(['Power dip', 'Jaw jam', 'Film change or splice', 'No film']), 1),
    ('Log rejects', 'Record', 1, '', 0), ('Date code and seal', 'Check', 1, '', 0), ('Report a fault', 'Record', 1, '', 0), ('Call supervisor', 'Call', 1, '', 0)]),
 'KioskEditQA': dict(p='Koyo 1', c='k', ini='K1', name='Quality lab T-06', live='KioskQA', tpl='Quality view, from Sachet and bottled water v3', changes=1, href='Main.dc.html', back='SettingsKiosks', sel='Routine checks',
   pos=[('Quality engineer', 'Grace O., Funmi T.')], blocks=[
    ('Plant message', 'Message', 4, say('TRIP-0007 is waiting for you: sample 2 is due now'), 0),
    ('Water analysers', 'Readings', 4, tileset([('Lead after UV', '2.0 µg/L'), ('Conductivity', '186 µS/cm'), ('Turbidity', '0.21 NTU'), ('UV intensity', '96%')]), 0),
    ('Held product', 'Held product', 2, lines([('L1 · 100 bags', 'waiting'), ('L2 · 156 bags', 'failed'), ('L3 · 2.3 m³', 'reprocess')]), 0),
    ('Routine checks', 'Check', 2, lines([('Lead at SP-1', 'paused'), ('Fill volume', '09:30'), ('Seal and leak', '10:30'), ('Coliform plate', '11:00')]), 1),
    ('Record a sample', 'Check', 1, '', 0), ('Log a complaint', 'Record', 1, '', 0), ('Report a fault', 'Record', 1, '', 0), ('Call supervisor', 'Call', 1, '', 0)]),
 'KioskEditPoultry': dict(p='Poultry farm', c='p', ini='PF', name='Houses T-01', live='KioskPoultry', tpl='Houses view, from Poultry farm v1', changes=3, href='PoultryFarm.dc.html', back='SettingsKiosksPoultry', sel='Houses', preview=1,
   pos=[('House attendant', 'Bisi A., Tope M., Uche N.'), ('Quality engineer', 'Uche N.'), ('Farm technician', 'Amaka F.')], blocks=[
    ('Plant message', 'Message', 4, say('House H3 is at 31.8 °C. Check the pad pump'), 0),
    ('Houses', 'Machines and areas', 4, tileset([('H1', '24.6 °C'), ('H2', '25.1 °C'), ('H3', '31.8 °C'), ('H4', 'Empty')]), 0),
    ('Egg collection', 'Count', 2, tileset([('H1', '118 trays'), ('H2', '112 trays')]), 0),
    ('Daily round', 'Round', 2, lines([('Drinkers flowing', 'done'), ('Litter dry', 'due')]), 1),
    ('Log dead birds', 'Record', 1, '', 0), ('Weigh birds', 'Check', 1, '', 1), ('Report a fault', 'Record', 1, '', 0), ('Call supervisor', 'Call', 1, '', 0)]),
 'KioskEditQAPoultry': dict(p='Poultry farm', c='p', ini='PF', name='Flock and egg lab T-02', live='KioskQAPoultry', tpl='Quality view, from Poultry farm v1', changes=2, href='PoultryFarm.dc.html', back='SettingsKiosksPoultry', sel='Checks today',
   pos=[('Quality engineer', 'Uche N.')], blocks=[
    ('Plant message', 'Message', 4, say('QH-0032 is waiting for you: check eggs from House H3'), 0),
    ('Flock health', 'Machines and areas', 4, tileset([('H1', '1 dead'), ('H2', '0 dead'), ('H3', '2 dead'), ('H4', 'Empty')]), 0),
    ('Checks today', 'Check', 2, lines([('Egg quality, H3', 'now'), ('Drinking water', '10:00'), ('Feed batch FB-118', 'before use'), ('House swab, H4', '30 Nov')]), 1),
    ('Held eggs', 'Held product', 2, lines([('H3 · 41 trays', 'waiting')]), 0),
    ('Vaccines due', 'Jobs', 2, lines([('ND + IB, H1', '24 Nov'), ('Fowl pox, H2', '2 Dec')]), 1), ('Examine a dead bird', 'Record', 1, '', 0), ('Log a vaccination', 'Record', 1, '', 0)]),
 'KioskEditBlank': dict(p='Lagos bakery', c='b', ini='LB', name='Ovens', live=None, tpl='Built from positions, no template', changes=0, href='BlankPositions.dc.html', back='BlankKiosks', sel='Ovens', new=1,
   pos=[('Oven operator', 'Added when you invite people'), ('Shift supervisor', 'Added when you invite people')], blocks=[
    ('Plant message', 'Message', 4, say('Oven O2 is 12 °C under its set point'), 0),
    ('Ovens', 'Machines and areas', 4, tileset([('O1', '221 °C'), ('O2', '208 °C'), ('O3', 'Off')]), 0),
    ('Loaves baked', 'Count', 2, tileset([('O1', '640'), ('O2', '512')]), 0),
    ('Checks', 'Check', 2, lines([('Core temperature, O1', 'now'), ('Crust and shape, O1', 'now')]), 0),
    ('Log burnt loaves', 'Record', 1, '', 0), ('Report a fault', 'Record', 1, '', 0), ('Call supervisor', 'Call', 1, '', 0)]),
}
FULLW = lambda v, opts: o(v, opts, 0).replace('width:0px', 'width:100%;box-sizing:border-box')
KBLK = '.kblk{appearance:none;font:inherit;letter-spacing:inherit;text-align:left;display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:10px;border:1px solid var(--outline-gray-2);background:var(--surface-base);cursor:pointer;min-width:0;width:100%;box-sizing:border-box}.kblk:hover{border-color:var(--outline-gray-3)}.kblk.on{border-color:var(--ink-gray-9);box-shadow:inset 0 0 0 1px var(--ink-gray-9)}'
def tablet(ini, name, inner, tall=False): return f"""<div style="border-radius:16px;border:1px solid var(--outline-gray-2);background:var(--surface-base);overflow:hidden">
<div style="height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;border-bottom:1px solid var(--outline-gray-1)"><span style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--ink-gray-9)"><span class="logo" style="width:22px;height:22px;flex-basis:22px;font-size:10px">{ini}</span>{name}</span><span class="qs tab" style="font-size:12px">08:46</span></div>
<div style="padding:12px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px">{inner}</div></div>"""
def bhead(n, k): return f'<span style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500;color:var(--ink-gray-8);min-width:0"><span style="color:var(--ink-gray-6);display:flex">{ic(KI[k], "i s35")}</span><span class="c">{n}</span></span>'
def builder(key):
    d = KE[key]; p = d['p']; j = lambda s: re.sub(r'\W', '', s).lower(); new_ = d.get('new'); many = len(d['pos']) > 1
    names = [b[0] for b in d['blocks']]
    B = [(n, k, 1, w, h, c) for n, k, w, h, c in d['blocks']] + [(k if k not in names else 'Another ' + k.lower(), k, 0, w, say(t) if w > 1 else '', 0) for k, i, t, w in KINDS]
    desc = {k: t for k, i, t, w in KINDS}
    left = lambda on: ''.join(f'<div style="display:grid;grid-template-columns:16px minmax(0,1fr) 28px;gap:10px;align-items:center;min-height:44px;padding:4px 0"><span style="color:var(--ink-gray-6);display:flex">{ic(KI[k])}</span><span class="c"><div class="t1" style="font-size:13px">{n}</div><div class="m" style="font-size:12px;white-space:normal;line-height:1.35">{k if on else desc[k]}</div></span><button type="button" class="sw" role="switch" aria-label="Show {n}" data-exp="b{j(n)}"{' data-on="1"' if v else ""}></button></div>' for n, k, v, w, h, c in B if v == on)
    prev = ''.join(f'<div data-show="b{j(n)}=open" style="grid-column:span {w};min-width:0;display:grid"><button type="button" class="kblk{" on" if n == d["sel"] else ""}" data-gk="bsel" data-v="{n}" aria-label="Select {n}">{bhead(n, k)}{h}</button></div>' for n, k, v, w, h, c in B)
    def conf(n, k, v, w, h, c):
        f = field('Name on the kiosk', inp(n, 'out')) + ''.join(field(a, b if isinstance(b, str) else FULLW(b[0], list(dict.fromkeys(b)))) for a, b in kset(k, d['c'], n))
        if many: f += field('Shown to', FULLW('Everyone on this kiosk', ['Everyone on this kiosk'] + [x + 's only' for x, _ in d['pos']]))
        lk = ('SettingsChecks' if d['c'] == 'k' else 'SettingsChecksPoultry') + '.dc.html' if d['c'] != 'b' else 'BlankChecks.dc.html'
        more_ = f'<a href="{lk}" class="lnk" style="font-size:13px">{"Edit checks and records" if k in ("Check", "Record") else "Edit rounds"}</a>' if k in ('Check', 'Record', 'Round') else ''
        return f"""<div data-show="bsel={n}" style="display:flex;flex-direction:column;gap:16px"><div style="display:flex;flex-direction:column;gap:4px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 class="h3" style="font-size:15px">{n}</h2>{"" if new_ else bd("Changed here", "blue") if c else bd("Template", "gray") if v else ""}</div><span class="qs" style="line-height:1.45">{k + ". " if n != k else ""}{desc[k]}.</span></div>{f}
{field('Width', '<span style="display:flex">' + tabbtn('Quarter', 'Half', 'Full', group='w' + j(n), on=2 if w == 4 else 1 if w == 2 else 0) + '</span>')}{more_}</div>"""
    right = ''.join(conf(*b) for b in B)
    ppl = '<div class="divy">' + ''.join(f'<div style="display:flex;flex-direction:column;gap:2px;padding:8px 0;font-size:13px"><span style="color:var(--ink-gray-8);font-weight:500">{x}</span><span class="qs">{y}</span></div>' for x, y in d['pos']) + '</div>'
    pv = go('Preview by position', 'KioskPreview.dc.html') if d.get('preview') else ''
    acts = f'<button type="button" class="btn solid" data-act="saveblank">Save</button>' if new_ else f'{pv}{go("Open the kiosk", d["live"] + ".dc.html")}{btn(icon="more", kind="ghost", attrs="More actions").replace("<button", "<button data-menu=" + chr(34) + "kioskmore" + chr(34), 1)}<button type="button" class="btn solid" data-act="savekiosk">Save</button>'
    head = header(crumb(('Plants', 'Plants.dc.html'), (p, d['href']), ('Kiosks', d['back'] + '.dc.html'), (d['name'], None)), acts)
    body = f"""<div style="display:flex;flex:1;min-height:0">
<div style="flex:0 0 17rem;width:17rem;border-right:1px solid var(--outline-gray-1);overflow:auto;padding:16px;display:flex;flex-direction:column;gap:20px;box-sizing:border-box"><section><h2 class="h3">On this kiosk</h2><div class="divy" style="margin-top:6px">{left(1)}</div></section><section><h2 class="h3">Add a block</h2><div class="divy" style="margin-top:6px">{left(0)}</div></section></div>
<div style="flex:1;min-width:0;overflow:auto;background:var(--surface-gray-1);padding:20px 24px;display:flex;flex-direction:column;gap:12px">
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span class="qs">{d["tpl"]}</span><span class="qs">{"Not live yet" if new_ else f'{d["changes"]} change{"s" if d["changes"] > 1 else ""} here'}</span></div>
{tablet(d["ini"], d["name"], prev)}
<span class="qs" style="line-height:1.5">These 12 kinds of block fit any factory. What makes them yours is the name, the checks, and the settings. Only a new kind, such as a camera view, needs a developer.</span></div>
<aside class="panel" style="flex-basis:19rem;width:19rem"><div style="padding:16px;display:flex;flex-direction:column;gap:20px">{right}
<section style="display:flex;flex-direction:column;gap:8px;padding-top:16px;border-top:1px solid var(--outline-gray-1)"><h3 class="h3">Positions on this kiosk</h3>{ppl}<div>{btn("Add position", "plus", "ghost")}</div><span class="qs" style="line-height:1.5">A block never gives a right. That comes from the person’s Frappe role.</span></section>
</div></aside></div>"""
    if new_: sh = shell('AddPlant.dc.html', head, body, scope='company')
    else: sh = shell('Settings.dc.html', head, body, **({} if p == 'Koyo 1' else dict(plant=('PF', 'Poultry farm'), plant_href='PoultryFarm.dc.html', layout_href='LayoutPoultry.dc.html', counts={'Alarms': '2', 'Quality holds': '1', 'Downtime': ''})))
    write(key + '.dc.html', page('Kiosk setup', sh, KM_, helmet_extra=KBLK))

# ================= One tablet, seen by each position on it
def preview():
    d = KE['KioskEditPoultry']; bl = {b[0]: b for b in d['blocks']}
    ck = ('Checks today', 'Check', 2, lines([('Egg quality, H3', 'now'), ('Drinking water', '10:00')]), 0); jb = ('My jobs', 'Jobs', 2, lines([('H3 · pad pump and float', 'in progress')]), 0)
    ex = ('Examine a dead bird', 'Record', 1, '', 0); sp = ('Request a spare part', 'Record', 1, '', 0)
    hm = ('Houses', 'Machines and areas', 4, tileset([('H1 fans', '4 of 6'), ('H2 fans', '4 of 6'), ('H3 fans', '6 of 6'), ('H4 fans', 'Off')]), 0); fl = ('Houses', 'Machines and areas', 4, tileset([('H1', '1 dead'), ('H2', '0 dead'), ('H3', '2 dead'), ('H4', 'Empty')]), 0)
    V = [('House attendant', 'Bisi A., Tope M., Uche N.', 'Machine Operator', [bl[x] for x in ('Plant message', 'Houses', 'Egg collection', 'Daily round', 'Log dead birds', 'Weigh birds', 'Report a fault', 'Call supervisor')], ['Temperature and lay rate of each house', 'Eggs to collect and the daily round'], ['Checks for eggs, water, and feed', 'Maintenance jobs']),
         ('Quality engineer', 'Uche N.', 'Quality Inspector', [bl['Plant message'], fl, ck, bl['Daily round'], ex, bl['Weigh birds'], bl['Report a fault'], bl['Call supervisor']], ['Deaths in each house instead of temperature', 'The checks due for this position'], ['Egg collection', 'Maintenance jobs']),
         ('Farm technician', 'Amaka F.', 'Maintenance Technician', [bl['Plant message'], hm, jb, bl['Daily round'], sp, bl['Report a fault'], bl['Call supervisor']], ['Fans running in each house', 'Jobs assigned to them'], ['Egg collection and dead birds', 'Checks'])]
    st = lambda b: f'<div class="kblk" style="grid-column:span {b[2]};cursor:default">{bhead(b[0], b[1])}{b[3]}</div>'
    ul = lambda xs, i: ''.join(f'<div style="display:flex;gap:8px;padding:5px 0;font-size:13px;line-height:1.45;color:var(--ink-gray-7)"><span style="color:var(--ink-gray-6);display:flex;margin-top:2px">{ic(i, "i s35")}</span>{x}</div>' for x in xs)
    def pane(n, who_, role, bs, sees, hid):
        return f"""<div style="display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:32px;align-items:start">{tablet('PF', 'Houses T-01 · ' + n, ''.join(st(b) for b in bs))}
<div style="display:flex;flex-direction:column;gap:20px"><section><h2 class="h3">{n}</h2><p class="qs" style="margin:4px 0 0;line-height:1.5">{who_}</p></section>
<section><h3 class="h3">Different here</h3>{ul(sees, 'eye')}</section><section><h3 class="h3">Not shown</h3>{ul(hid, 'x')}</section>
<section><h3 class="h3">Rights</h3><p class="qs" style="margin:4px 0 0;line-height:1.5">From the Frappe role {role}. The tablet only shows what this role may do.</p></section></div></div>"""
    body = f"""<div class="body" style="max-width:1080px;margin:0 auto;width:100%;gap:20px"><div style="display:flex;justify-content:space-between;align-items:center;gap:16px"><p class="ps" style="font-size:14px;line-height:1.5;max-width:620px">One tablet, three positions. Each person sees their own work after their PIN, and nobody has to pick from a long list.</p>{tabbtn(*[v[0] for v in V], group='pas')}</div>
{views('pas', *[(v[0], pane(*v)) for v in V])}
{alert('gray', 'users', 'Someone with two positions', 'Uche N. is a house attendant and the quality engineer, so the tablet asks which one after the PIN.', go('See that screen', 'KioskTwoPositions.dc.html'))}</div>"""
    head = header(crumb(('Plants', 'Plants.dc.html'), ('Poultry farm', 'PoultryFarm.dc.html'), ('Kiosks', 'SettingsKiosksPoultry.dc.html'), ('Houses T-01', 'KioskEditPoultry.dc.html'), ('Preview', None)), go('Back to editing', 'KioskEditPoultry.dc.html'))
    write('KioskPreview.dc.html', page('Preview by position', shell('Settings.dc.html', head, body, plant=('PF', 'Poultry farm'), plant_href='PoultryFarm.dc.html', layout_href='LayoutPoultry.dc.html', counts={'Alarms': '2', 'Quality holds': '1', 'Downtime': ''}), KM_, helmet_extra=KBLK + 'div.kblk:hover{border-color:var(--outline-gray-2)}'))

# ================= A plant engineer's kiosk at the oil mill, and the houses kiosk at the poultry farm
def banner(tone, icon, t, m, act=''):
    c = {'red': ('var(--surface-red-2)', 'var(--outline-red-3)', 'var(--ink-red-7)'), 'amber': ('var(--surface-amber-2)', 'var(--outline-amber-3)', 'var(--ink-amber-7)')}[tone]
    return f'<div style="display:flex;align-items:center;gap:14px;padding:12px 16px;border-radius:14px;background:{c[0]};border:1px solid {c[1]}"><span style="color:{c[2]};display:flex">{ic(icon, "i")}</span><div style="flex:1"><div style="font-size:16px;font-weight:600;color:var(--ink-gray-9)">{t}</div><div style="font-size:14px;color:var(--ink-gray-7)">{m}</div></div>{act}</div>'
KB = 'style="height:48px;font-size:15px"'
def rd(n, v, u, lim, warn=False): return f'<div style="display:flex;flex-direction:column;gap:3px;padding:12px 14px;border-radius:12px;border:1px solid {"var(--outline-amber-3)" if warn else "var(--outline-gray-2)"};min-width:0"><span class="qs c" style="font-size:13px">{n}</span><span class="tab" style="font-size:20px;font-weight:600;color:{"var(--ink-amber-8)" if warn else "var(--ink-gray-9)"}">{v} <small style="font-size:13px;font-weight:400;color:var(--ink-gray-6)">{u}</small></span><span class="qs c" style="font-size:12px">{lim}</span></div>'
def K_LEG():
    from conn import LEGEND
    return f'''<div class="lg" style="gap:14px">{LEGEND[len('<span class="lgc" aria-label="Connections">'):-len('</span>')]}</div>'''
def kiosks_live():
    import plantpage as PP, s_industry
    h = PP.SHELLS['OilMill.dc.html']; i = h.index('<svg viewBox', h.index('class="mim"')); svg = h[i:h.index('</svg>', h.index('class="cn', i)) + 6]
    # the layout's own closing tag: walk nested svgs
    d = 0
    for m in re.finditer(r'<(/?)svg\b', h[i:]):
        d += -1 if m[1] else 1
        if d == 0: svg = h[i:i + m.end()] + '>'; break
    svg = re.sub(r'viewBox="0 0 (\d+) (\d+)"', lambda m: f'viewBox="0 0 {m[1]} 172"', svg, count=1)
    read = [('Seed feed', '2.7', 't/h', 'Plan 4.1', True), ('Cooker', '105', '°C', 'Band 100 to 110', False), ('EX-1 current', '31', 'A', 'Trip at 40', False), ('EX-2 current', '30', 'A', 'Trip at 40', False), ('Deodorizer', '240', '°C', 'Band 235 to 245', False), ('Vacuum', '3', 'mbar', 'Alert at 6', False)]
    bs = lambda n, t: f'<button type="button" class="kb{" solid" if n else ""}" {KB}>{t}</button>'
    jobs = K.job('MNT-0093', 'EX-3 · clear the choke, check the worm', 'Breakdown · opened by the 07:41 trip', 'In progress', 'blue', bs(0, 'Add note') + bs(1, 'Finish job')).replace('Finish job', 'Finish job') + K.job('MNT-0087', 'Deodorizer · clean the steam ejector', 'Planned · due 24 Nov', 'Open', 'blue', bs(0, 'Start job'))
    al = K.kal('2', K.RED, 'EX-3 overload trip', '48 A against 40 · 07:41', '') + K.kal('3', K.AMB, 'Seed feed below plan', '2.7 of 4.1 t/h · since 07:42', bs(0, 'Acknowledge'))
    top = K.topbar(('ZB', 'Zubair B.', 'Plant engineer'), ('OM', 'Engineers · Oil mill', 'Oil mill · tablet T-03 · session KS-0118'))
    body = f'''{top}<div style="flex:1;overflow:auto;padding:16px 24px 20px;display:flex;flex-direction:column;gap:14px">
{banner('red', 'octagon', 'EX-3 tripped on motor overload at 07:41', 'EX-1 and EX-2 carry the line at 67% of the seed rate.', '')}
<div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px">{''.join(rd(*r) for r in read)}</div>
{K.card('Pressing line', 'Live layout, 2 s', f'<div class="mim" style="padding:8px">{svg}</div>', K_LEG())}
<div style="display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:14px;align-items:start">{K.card('My jobs', '2 open, assigned to Zubair B.', jobs)}{K.card('Equipment alarms', 'On the machines this kiosk covers', al)}</div></div>
<div style="flex:0 0 auto;padding:12px 24px 16px;border-top:1px solid var(--outline-gray-1);background:var(--surface-base)">{K.actions(f'<button type="button" class="kb" style="height:60px" data-act="kfault">{ic("wrench")}Report a fault</button>', f'<button type="button" class="kb" style="height:60px" data-act="kspare">{ic("package")}Request a spare part</button>', f'<button type="button" class="kb" style="height:60px" data-act="kround">{ic("check-list")}Start a round</button>', f'<button type="button" class="kb" style="height:60px">{ic("phone")}Call supervisor</button>')}</div>'''
    write('KioskEngineer.dc.html', K.kpage('Kiosk · plant engineer', body))
    hs = [('H1', '5,000 birds', '24.6 °C', 'Lay 91%', 'Good', 'green'), ('H2', '5,000 birds', '25.1 °C', 'Lay 89%', 'Good', 'green'), ('H3', '4,960 birds', '31.8 °C', 'Lay 84%', 'Hot', 'amber'), ('H4', 'Empty', 'Cleaning', 'Next flock 1 Dec', 'Empty', 'gray')]
    ht = ''.join(f'<div style="display:flex;flex-direction:column;gap:10px;padding:14px 16px;border-radius:14px;border:1px solid {"var(--outline-amber-3)" if c == "amber" else "var(--outline-gray-2)"}"><div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:18px;font-weight:600;color:var(--ink-gray-9)">{n}</span>{bd(s, c)}</div><div style="display:flex;align-items:center;gap:12px"><svg viewBox="0 0 48 48" width="52" height="52" aria-hidden="true">{I.poultry_house()}</svg><span style="display:flex;flex-direction:column;gap:3px"><b class="tab" style="font-size:18px;font-weight:600;color:{"var(--ink-amber-8)" if c == "amber" else "var(--ink-gray-9)"}">{t}</b><span class="qs" style="font-size:14px">{b}</span><span class="qs" style="font-size:14px">{l}</span></span></div></div>' for n, b, t, l, s, c in hs)
    eg = ''.join(f'<div style="display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;padding:8px 0;border-top:1px solid var(--outline-gray-1)"><b style="font-size:16px;font-weight:600;color:var(--ink-gray-9)">{n}</b><span class="qs" style="font-size:14px">last round {a}</span><span style="display:flex;align-items:center;gap:10px"><button type="button" class="kb" style="width:48px;padding:0;font-size:20px" aria-label="One tray less, {n}" data-st="{n}t" data-by="-1">−</button><b class="tab" style="min-width:64px;text-align:center;font-size:20px;font-weight:600;color:var(--ink-gray-9)" data-kv="{n}t">{v}</b><button type="button" class="kb" style="width:48px;padding:0;font-size:20px" aria-label="One tray more, {n}" data-st="{n}t" data-by="1">+</button></span></div>' for n, v, a in (('H1', '118', '116'), ('H2', '112', '113'), ('H3', '99', '108')))
    ck = ''.join(f'<label class="chk" style="min-height:52px;font-size:16px;border-top:1px solid var(--outline-gray-1)"><span class="cb{" on" if d_ else ""}"></span><span>{a}</span></label>' for a, d_ in (('Drinkers flowing in every house', 1), ('Feed lines full', 1), ('Litter dry', 0), ('Dead birds removed', 0)))
    top = K.topbar(('UN', 'Uche N.', 'House attendant'), ('PF', 'Houses · Poultry farm', 'Poultry farm · tablet T-01 · session KS-0077')).replace('<a href="KioskLogin.dc.html" class="kb"', '<a href="KioskTwoPositions.dc.html" class="kb" style="height:48px;font-size:15px;margin-left:8px">Switch position</a><a href="KioskLogin.dc.html" class="kb"', 1)
    body = f'''{top}<div style="flex:1;overflow:auto;padding:18px 24px 20px;display:flex;flex-direction:column;gap:16px">
{banner('amber', 'alert-t', 'House H3 is at 31.8 °C', 'All 6 fans and the cooling pad are on. Check the pad pump and the drinkers.', bs(0, 'Checked'))}
<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px">{ht}</div>
<div style="display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:14px;align-items:start">{K.card('Egg collection', 'Trays of 30, second round', eg, bs(1, 'Save round'))}{K.card('Daily round', '2 of 4 done', ck)}</div></div>
<div style="flex:0 0 auto;padding:12px 24px 16px;border-top:1px solid var(--outline-gray-1);background:var(--surface-base)">{K.actions(f'<button type="button" class="kb" style="height:60px" data-act="kdead">{ic("x")}Log dead birds</button>', f'<button type="button" class="kb" style="height:60px" data-act="kweigh">{ic("gauge")}Weigh birds</button>', f'<button type="button" class="kb" style="height:60px" data-act="kfault">{ic("wrench")}Report a fault</button>', f'<button type="button" class="kb" style="height:60px">{ic("phone")}Call supervisor</button>')}</div>'''
    write('KioskPoultry.dc.html', K.kpage('Kiosk · poultry houses', body))

if __name__ == '__main__':
    over('SettingsPlantPage.dc.html', 'Koyo 1', 'Plant page', page_panel('Koyo 1')); over('SettingsPlantPagePoultry.dc.html', 'Poultry farm', 'Plant page', page_panel('Poultry farm'))
    over('SettingsKiosks.dc.html', 'Koyo 1', 'Kiosks', kiosks_panel()); over('SettingsKiosksPoultry.dc.html', 'Poultry farm', 'Kiosks', kiosks_panel('Poultry farm')); [builder(k) for k in KE]; preview(); kiosks_live()
