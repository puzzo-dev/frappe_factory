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
        own = {'Plant page': 'SettingsPlantPagePoultry.dc.html', 'Units': 'SettingsUnitsPoultry.dc.html', 'Kiosks': 'KioskEditPoultry.dc.html'}
        for k, f in PANEL_FILE.items(): nv = nv.replace(f'href="{f}"', f'href="{own.get(k, "Settings.dc.html")}"')
    else:
        import s_main as M
        bg, props, js, extra = shell('Settings.dc.html', M.head, M.body), M.props, M.js, M.extra
    dlg = f'''{closer("dlg")}<div class="ff ffov" style="position:absolute;inset:0;display:block;min-height:0;background:transparent"><label for="dlg" class="overlay" aria-label="Close"></label>
{settings_dialog('Plant settings', d['ini'], p + ' only', nv, panel)}</div>'''
    write(name, page(title, f'<div style="position:relative">{bg}{dlg}</div>', props, js, extra + SDCSS))

# ================= Kiosks at this plant
def kiosks_panel():
    ks = [('Filling hall T-02', 'F1 to F5', 'Machine operators', 'Line', 2, 'KioskEdit.dc.html'), ('Filling hall T-03', 'F6 to F10', 'Machine operators', 'Line', 0, 'KioskEdit.dc.html'),
          ('Maintenance T-05', 'All equipment', 'Plant engineers', 'Maintenance', 0, 'KioskEdit.dc.html'), ('Quality lab T-06', 'Analysers and holds', 'Quality inspectors', 'Quality', 1, 'KioskEdit.dc.html')]
    t = table('minmax(0,1.2fr) minmax(0,1fr) 108px 130px 60px', ['Kiosk', 'Who works on it', 'Started from', 'Setup', ''], [dict(cells=[two(a, b), f'<span class="c qs">{c}</span>', f'<span class="c qs">{v}</span>', f'<span>{bd(f"{n} change{chr(115) if n > 1 else str()}", "blue") if n else bd("Same as template", "gray")}</span>', go('Edit', h, None, 'ghost')]) for a, b, c, v, n, h in ks], h=56)
    return ptitle('Kiosks', 'The tablets at Koyo 1. Each one is built from blocks for the people who work on it, and only they can sign in.', '<button type="button" class="btn solid">New kiosk</button>') + f'''<div style="display:flex;flex-direction:column;gap:32px;padding-top:24px">{t}
{section('Rules for every kiosk here', [
  row('Frappe login on the kiosk', 'Asked once, then only the PIN until it runs out.', o('7 days', ['1 day', '7 days', '30 days'], 110)),
  row('Sign out when idle', 'After no taps.', o('10 min', ['5 min', '10 min', '30 min'], 110)),
  row('Leaving full screen', 'Needs a shift supervisor’s name and PIN. A kiosk never opens the plant pages or management.', bd('Always on', 'gray')),
  row('Register a tablet', 'On the tablet, enter this code once. It then opens its kiosk and nothing else.', f'<span style="display:flex;gap:8px;align-items:center"><span class="tab" style="font-size:14px" data-x="tcode">T-9KQ-41R</span>{btn("New tablet code")}</span>')])}</div>'''

# ================= Kiosk builder
def tileset(items): return '<div style="display:grid;grid-template-columns:repeat(%d,minmax(0,1fr));gap:6px">' % len(items) + ''.join(f'<span style="display:flex;flex-direction:column;gap:2px;padding:8px;border-radius:8px;background:var(--surface-gray-1);min-width:0"><span class="qs c" style="font-size:12px">{a}</span><b class="c" style="font-size:14px;font-weight:600;color:var(--ink-gray-8)">{b}</b></span>' for a, b in items) + '</div>'
def chipset(items, n=4): return f'<div style="display:grid;grid-template-columns:repeat({n},minmax(0,1fr));gap:6px">' + ''.join(f'<span class="c" style="padding:8px;border-radius:8px;background:var(--surface-gray-1);font-size:12px;color:var(--ink-gray-7)">{a}</span>' for a in items) + '</div>'
def lines(items): return '<div class="divy">' + ''.join(f'<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;font-size:12px"><span class="c" style="color:var(--ink-gray-8)">{a}</span><span class="qs" style="font-size:12px">{b}</span></div>' for a, b in items) + '</div>'
KE = {
 'Koyo 1': dict(f='KioskEdit', ini='K1', name='Filling hall T-02', who='Machine operators', live='KioskLine', tpl='Line, from Sachet and bottled water v3', changes=2, href='Main.dc.html', sel='Machines',
   people=['Kemi E.', 'Sani I.', 'Yusuf B.'], blocks=[
    ('Plant message', 'octagon', 1, 4, 'Shows a trip or a P1 alarm at the top', '<span class="c" style="font-size:13px;color:var(--ink-gray-8)">Line stopped by the lead interlock at 08:14</span>', 0),
    ('Machines', 'factory', 1, 4, 'State, count and rate of each machine', tileset([(f'F{i}', n) for i, n in ((1, '3,890'), (2, '3,850'), (3, '3,920'), (4, '3,780'), (5, '3,880'))]), 0),
    ('Stop reasons', 'clock', 1, 4, 'Asks why a machine stopped', chipset(['Power dip', 'Jaw jam', 'Film change or splice', 'No film']), 1),
    ('Log rejects', 'x', 1, 1, 'Counts by machine and cause', '', 0), ('Record a sample', 'flask', 1, 1, 'Weight and seal checks', '', 0), ('Report a fault', 'wrench', 1, 1, 'Opens a maintenance job', '', 0), ('Call supervisor', 'phone', 1, 1, 'WhatsApp and the siren light', '', 0),
    ('Count and plan', 'bars', 0, 2, 'Bags so far against the plan', tileset([('Bags', '1,743'), ('Plan to now', '2,490')]), 1),
    ('Readings', 'gauge', 0, 2, 'Any tag, with its limits', tileset([('T4 level', '0 %'), ('Jaw temperature', '148 °C')]), 0),
    ('Checklist', 'check-list', 0, 2, 'Rounds and start-up checks', lines([('Film loaded', 'done'), ('Date code checked', 'due')]), 0),
    ('My jobs', 'clipboard', 0, 2, 'Maintenance jobs for this person', '', 0), ('Held product', 'shield', 0, 2, 'Lots waiting for a decision', '', 0), ('Layout', 'layout', 0, 4, 'A live layout of the plant', '', 0)],
   conf=[('Machines', '<span class="chip" style="height:20px">F1</span> <span class="chip" style="height:20px">F2</span> <span class="chip" style="height:20px">F3</span> <span class="chip" style="height:20px">F4</span> <span class="chip" style="height:20px">F5</span>'), ('Count shown in', ['Sachet', 'Bag', 'Bag and sachets']), ('Second number', ['Rate per hour', 'Rejects', 'Run time'])]),
 'Poultry farm': dict(f='KioskEditPoultry', ini='PF', name='Houses T-01', who='House attendants', live='KioskPoultry', tpl='Houses, from Poultry farm v1', changes=3, href='PoultryFarm.dc.html', sel='Houses',
   people=['Bisi A.', 'Tope M.', 'Amaka F.'], blocks=[
    ('Plant message', 'octagon', 1, 4, 'Shows a trip or a P1 alarm at the top', '<span class="c" style="font-size:13px;color:var(--ink-gray-8)">House H3 is at 31.8 °C. Check the pad pump</span>', 0),
    ('Houses', 'home', 1, 4, 'Birds, climate and lay rate of each house', tileset([('H1', '24.6 °C'), ('H2', '25.1 °C'), ('H3', '31.8 °C'), ('H4', 'Empty')]), 0),
    ('Egg collection', 'package', 1, 2, 'Trays by house and size', tileset([('H1', '118 trays'), ('H2', '112 trays')]), 0),
    ('Daily round', 'check-list', 1, 2, 'Feed, water, litter and birds', lines([('Drinkers flowing', 'done'), ('Litter dry', 'due')]), 1),
    ('Log dead birds', 'x', 1, 1, 'By house and cause', '', 0), ('Weigh birds', 'gauge', 1, 1, 'Sample weight by house', '', 1), ('Report a fault', 'wrench', 1, 1, 'Opens a maintenance job', '', 0), ('Call supervisor', 'phone', 1, 1, 'WhatsApp and the siren light', '', 0),
    ('Feed and water', 'droplet', 0, 2, 'Used today by house', tileset([('Feed', '1.1 t'), ('Water', '3.4 m³')]), 0),
    ('Vaccines due', 'cal', 0, 2, 'From the flock plan', lines([('ND + IB, H1', '24 Nov')]), 1),
    ('Machines', 'factory', 0, 4, 'State, count and rate of each machine', '', 0), ('Readings', 'gauge', 0, 2, 'Any tag, with its limits', '', 0), ('My jobs', 'clipboard', 0, 2, 'Maintenance jobs for this person', '', 0)],
   conf=[('Houses', '<span class="chip" style="height:20px">H1</span> <span class="chip" style="height:20px">H2</span> <span class="chip" style="height:20px">H3</span> <span class="chip" style="height:20px">H4</span>'), ('Main number', ['Temperature', 'Lay rate', 'Birds', 'Ammonia']), ('Second number', ['Lay rate', 'Humidity', 'Ammonia'])]),
}
def builder(p):
    d = KE[p]; j = lambda s: re.sub(r'\W', '', s).lower()
    left = lambda on: ''.join(f'<div style="display:grid;grid-template-columns:16px minmax(0,1fr) 28px;gap:10px;align-items:center;min-height:44px;padding:4px 0"><span style="color:var(--ink-gray-6);display:flex">{ic(i)}</span><span class="c"><div class="t1" style="font-size:13px">{n}</div><div class="m" style="font-size:12px">{t}</div></span><button type="button" class="sw" role="switch" aria-label="Show {n}" data-exp="b{j(n)}"{' data-on="1"' if v else ""}></button></div>' for n, i, v, w, t, h, c in d['blocks'] if v == on)
    def blk(n, i, v, w, t, h, c):
        head_ = f'<span style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500;color:var(--ink-gray-8);min-width:0"><span style="color:var(--ink-gray-6);display:flex">{ic(i, "i s35")}</span><span class="c">{n}</span></span>'
        return f'<div data-show="b{j(n)}=open" style="grid-column:span {w};min-width:0;display:grid"><button type="button" class="kblk{" on" if n == d["sel"] else ""}" data-gk="bsel" data-v="{n}" aria-label="Select {n}">{head_}{h}</button></div>'
    prev = ''.join(blk(*b) for b in d['blocks'])
    def conf(n, t, c):
        if n == d['sel']:
            f = field(d['conf'][0][0], inp(d['conf'][0][1], 'out')) + ''.join(field(a, o(b[0], b, 0).replace('width:0px', 'width:100%;box-sizing:border-box')) for a, b in d['conf'][1:])
        elif n == 'Stop reasons': f = field('Ask after', o('2 min', ['1 min', '2 min', '5 min'], 0).replace('width:0px', 'width:100%;box-sizing:border-box')) + field('Reasons', o('From Plant settings, 8 reasons', ['From Plant settings, 8 reasons', 'Pick for this kiosk'], 0).replace('width:0px', 'width:100%;box-sizing:border-box'))
        else: f = field('Label on the kiosk', inp(n, 'out'))
        return f'''<div data-show="bsel={n}" style="display:flex;flex-direction:column;gap:16px"><div style="display:flex;flex-direction:column;gap:4px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h2 class="h3" style="font-size:15px">{n}</h2>{bd("Changed here", "blue") if c else bd("Template", "gray")}</div><span class="qs">{t}</span></div>{f}
{field('Width', '<span style="display:flex">' + tabbtn('Quarter', 'Half', 'Full', group='w' + j(n), on=2 if dict((b[0], b[3]) for b in d['blocks'])[n] == 4 else 1 if dict((b[0], b[3]) for b in d['blocks'])[n] == 2 else 0) + '</span>')}</div>'''
    right = ''.join(conf(b[0], b[4], b[6]) for b in d['blocks'])
    ppl = ''.join(f'<span class="chip" style="height:24px">{x}</span>' for x in d['people'])
    b1, b2 = left(1), left(0)
    n_on = sum(1 for b in d['blocks'] if b[2])
    head = header(crumb(('Plants', 'Plants.dc.html'), (p, d['href']), ('Kiosks', 'SettingsKiosks.dc.html' if p == 'Koyo 1' else 'SettingsPlantPagePoultry.dc.html'), (d['name'], None)), f'{go("Open the kiosk", d["live"] + ".dc.html")}{btn(icon="more", kind="ghost", attrs="More actions").replace("<button", "<button data-menu=" + chr(34) + "kioskmore" + chr(34), 1)}<button type="button" class="btn solid" data-act="savekiosk">Save</button>')
    body = f'''<div style="display:flex;flex:1;min-height:0">
<div style="flex:0 0 17rem;width:17rem;border-right:1px solid var(--outline-gray-1);overflow:auto;padding:16px;display:flex;flex-direction:column;gap:20px;box-sizing:border-box"><section><h2 class="h3">On this kiosk</h2><div class="divy" style="margin-top:6px">{b1}</div></section><section><h2 class="h3">More blocks</h2><div class="divy" style="margin-top:6px">{b2}</div></section></div>
<div style="flex:1;min-width:0;overflow:auto;background:var(--surface-gray-1);padding:20px 24px;display:flex;flex-direction:column;gap:12px">
<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><span class="qs">{d["tpl"].split(", ")[0]} view{d["tpl"][d["tpl"].index(", "):]}. {d["changes"]} changes here</span><span class="qs">{d["who"]}</span></div>
<div style="border-radius:16px;border:1px solid var(--outline-gray-2);background:var(--surface-base);overflow:hidden">
<div style="height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;border-bottom:1px solid var(--outline-gray-1)"><span style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--ink-gray-9)"><span class="logo" style="width:22px;height:22px;flex-basis:22px;font-size:10px">{d["ini"]}</span>{d["name"]}</span><span class="qs tab" style="font-size:12px">08:46</span></div>
<div style="padding:12px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px">{prev}</div></div>
<span class="qs" style="line-height:1.5">Blocks fill the row from the left. Every action still needs the person’s own role, so adding a block never gives anyone a new right.</span></div>
<aside class="panel" style="flex-basis:19rem;width:19rem"><div style="padding:16px;display:flex;flex-direction:column;gap:20px">{right}
<section style="display:flex;flex-direction:column;gap:10px;padding-top:16px;border-top:1px solid var(--outline-gray-1)"><h3 class="h3">Who can sign in</h3><div class="chips" style="display:flex;flex-wrap:wrap;gap:6px">{ppl}</div><div>{btn("Add user", "plus", "ghost")}</div><span class="qs" style="line-height:1.5">They land on this kiosk after their name and PIN.</span></section>
</div></aside></div>'''
    kw = {} if p == 'Koyo 1' else dict(plant=('PF', 'Poultry farm'), plant_href='PoultryFarm.dc.html', layout_href='LayoutPoultry.dc.html', counts={'Alarms': '2', 'Quality holds': '1', 'Downtime': ''})
    write(d['f'] + '.dc.html', page('Kiosk setup', shell('Settings.dc.html', head, body, **kw), KM_, helmet_extra='.kblk{appearance:none;font:inherit;letter-spacing:inherit;text-align:left;display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:10px;border:1px solid var(--outline-gray-2);background:var(--surface-base);cursor:pointer;min-width:0;width:100%;box-sizing:border-box}.kblk:hover{border-color:var(--outline-gray-3)}.kblk.on{border-color:var(--ink-gray-9);box-shadow:inset 0 0 0 1px var(--ink-gray-9)}'))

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
    top = K.topbar(('BA', 'Bisi A.', 'House attendant'), ('PF', 'Houses · Poultry farm', 'Poultry farm · tablet T-01 · session KS-0077'))
    body = f'''{top}<div style="flex:1;overflow:auto;padding:18px 24px 20px;display:flex;flex-direction:column;gap:16px">
{banner('amber', 'alert-t', 'House H3 is at 31.8 °C', 'All 6 fans and the cooling pad are on. Check the pad pump and the drinkers.', bs(0, 'Checked'))}
<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px">{ht}</div>
<div style="display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:14px;align-items:start">{K.card('Egg collection', 'Trays of 30, second round', eg, bs(1, 'Save round'))}{K.card('Daily round', '2 of 4 done', ck)}</div></div>
<div style="flex:0 0 auto;padding:12px 24px 16px;border-top:1px solid var(--outline-gray-1);background:var(--surface-base)">{K.actions(f'<button type="button" class="kb" style="height:60px" data-act="kdead">{ic("x")}Log dead birds</button>', f'<button type="button" class="kb" style="height:60px" data-act="kweigh">{ic("gauge")}Weigh birds</button>', f'<button type="button" class="kb" style="height:60px" data-act="kfault">{ic("wrench")}Report a fault</button>', f'<button type="button" class="kb" style="height:60px">{ic("phone")}Call supervisor</button>')}</div>'''
    write('KioskPoultry.dc.html', K.kpage('Kiosk · poultry houses', body))

if __name__ == '__main__':
    over('SettingsPlantPage.dc.html', 'Koyo 1', 'Plant page', page_panel('Koyo 1')); over('SettingsPlantPagePoultry.dc.html', 'Poultry farm', 'Plant page', page_panel('Poultry farm'))
    over('SettingsKiosks.dc.html', 'Koyo 1', 'Kiosks', kiosks_panel()); builder('Koyo 1'); builder('Poultry farm'); kiosks_live()
