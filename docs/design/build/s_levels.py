"""The three levels: the map, sign-in and where it leads, management's view of a plant, and what each plant and kiosk changed."""
from ff import *
from ui import *
KM_ = {"$preview": {"width": 1440, "height": 900}}

# ================= map
def lv(n, name, line, who, sees, does, links, note):
    w = ''.join(f'<div style="display:flex;flex-direction:column;gap:2px;padding:9px 0"><span style="font-size:14px;font-weight:500;color:var(--ink-gray-8)">{a}</span><span class="qs">{b}</span></div>' for a, b in who)
    li = lambda xs: ''.join(f'<li style="padding:3px 0">{x}</li>' for x in xs)
    return f'''<section style="display:grid;grid-template-columns:230px minmax(0,1fr) minmax(0,1.2fr) minmax(0,1.2fr) 210px;gap:32px;padding:24px 0;border-top:1px solid var(--outline-gray-2)">
<div style="display:flex;flex-direction:column;gap:8px"><span class="mk now" style="margin:0">{n}</span><h2 style="margin:0;font-size:20px;font-weight:600;color:var(--ink-gray-9)">{name}</h2><p class="ps" style="font-size:14px;line-height:1.5">{line}</p></div>
<div><h3 class="h3">Opens here</h3><div class="divy" style="margin-top:4px">{w}</div></div>
<div><h3 class="h3">What they see</h3><ul style="margin:8px 0 0;padding-left:18px;font-size:14px;line-height:1.5;color:var(--ink-gray-7)">{li(sees)}</ul></div>
<div><h3 class="h3">What they can change</h3><ul style="margin:8px 0 0;padding-left:18px;font-size:14px;line-height:1.5;color:var(--ink-gray-7)">{li(does)}</ul></div>
<div style="display:flex;flex-direction:column;gap:8px;align-items:flex-start"><h3 class="h3">Screens to open</h3>{"".join(go(a, h) for a, h in links)}<span class="qs" style="line-height:1.5">{note}</span></div></section>'''
def level_map():
    b = f'''<div class="ff" style="display:block;min-height:900px;background:var(--surface-base)"><div style="max-width:1320px;margin:0 auto;padding:36px 24px 32px;display:flex;flex-direction:column;gap:20px">
<div style="display:flex;justify-content:space-between;align-items:flex-end;gap:24px"><div style="display:flex;flex-direction:column;gap:6px"><h1 style="margin:0;font-size:24px;font-weight:600;color:var(--ink-gray-9)">Three levels, and who opens where</h1><p class="ps" style="font-size:15px;max-width:760px;line-height:1.5">A person’s role decides the level they open on. The plant or kiosk they are assigned to decides which one. Nobody is sent up a level, and a kiosk never leads out of itself.</p></div>{go("Try the sign-in", "Login.dc.html", None, "solid")}</div>
<div>{lv(1, 'Management', 'Every factory in one place, and what was built for each of them.', [('Operations Manager', 'Runs and sets up all plants'), ('Operations Executive', 'The same rights, also at every plant')],
  ['A dashboard and lists across all plants', 'Any plant, opened live with its readings', 'What each plant page, position and kiosk changed'], ['Plants, templates, users and links', 'Any plant page or kiosk, copied or set back'], [('Dashboard', 'Dashboard.dc.html'), ('Plant and kiosk setups', 'CoSetups.dc.html')], 'Desktop first, with a phone version.')}
{lv(2, 'Plant', 'One factory, for the people who answer for it.', [('Factory Manager', 'The plant head, on their assigned plant'), ('Floor Supervisor', 'Same plant, fewer rights'), ('Storekeeper', 'Resources at their plant')],
  ['Their plant only: no list of plants, no switcher', 'Live layout, alarms, trips, runs and handover'], ['Plant head: page, layouts, positions, checks, kiosks, people', 'Supervisor: runs the shift, proposes changes'], [('Plant head’s plant', 'Main.dc.html'), ('Shift supervisor’s plant', 'MainSupervisor.dc.html'), ('Positions', 'SettingsPositions.dc.html')], 'Built to fit what the plant makes.')}
{lv(3, 'Kiosk', 'One station on a tablet, for the people working at it.', [('Maintenance Technician', 'Plant engineer, farm technician'), ('Quality Inspector', 'Quality engineer: water, eggs or oil'), ('Machine Operator', 'Filling operator, house attendant')],
  ['Only what their position does: machines, checks, records, jobs', 'Name and PIN, full screen, works offline'], ['Nothing in setup. They record what happens'], [('Engineers’ kiosk', 'KioskEngineer.dc.html'), ('Quality engineer, water', 'KioskQA.dc.html'), ('Quality engineer, poultry', 'KioskQAPoultry.dc.html')], 'Built from positions and blocks by the plant head.')}</div></div></div>'''
    write('LevelMap.dc.html', page('Three levels', b, KM_))

# ================= sign in (Frappe's own login page, and what follows it)
def login(name, title, inner, hidden=()):
    a = ''.join(f'<a href="{h}" tabindex="-1" aria-hidden="true" style="display:none"></a>' for h in hidden)
    write(name + '.dc.html', page(title, f'''<div class="ff" style="min-height:900px;display:grid;place-items:center;background:var(--surface-gray-1)"><div style="width:400px;display:flex;flex-direction:column;gap:24px">
<div style="display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center"><span class="logo" style="width:44px;height:44px;flex-basis:44px;font-size:16px;background:var(--surface-gray-10)">FF</span></div>{inner}</div>{a}</div>''', KM_))
def logins():
    card = lambda h: f'<div style="padding:28px;border-radius:16px;background:var(--surface-base);border:1px solid var(--outline-gray-1);display:flex;flex-direction:column;gap:16px">{h}</div>'
    h1 = lambda t, m: f'<div style="display:flex;flex-direction:column;gap:6px;text-align:center"><h1 style="margin:0;font-size:20px;font-weight:600;color:var(--ink-gray-9)">{t}</h1><p class="ps" style="font-size:14px;line-height:1.5">{m}</p></div>'
    login('Login', 'Log in', h1('Log in to Frappe Factory', 'You open on your own level: all plants, your plant, or your kiosk.') + card(
      field('Email', inp('tunde.b@koyo.ng', 'out').replace('<span', '<span data-id="s_email"', 1).replace('<label', '<label data-id="s_email"', 1), req=True) + field('Password', inp('••••••••••', 'out'), req=True) + '<button type="button" class="btn solid" data-act="login" style="height:32px;width:100%">Log in</button>') +
      '<div style="display:flex;flex-direction:column;gap:6px"><span class="qs" style="text-align:center">Try one of these emails</span><div class="divy">' + ''.join(f'<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;font-size:13px"><span class="tab" style="color:var(--ink-gray-8)">{a}</span><span class="qs">{b}</span></div>' for a, b in (('tunde.b@koyo.ng', 'Management'), ('adaeze.k@koyo.ng', 'Management, executive'), ('ngozi.e@koyo1.ng', 'Koyo 1'), ('musa.a@koyo1.ng', 'Koyo 1, supervisor'), ('kemi.e@koyo1.ng', 'Kiosk only'))) + '</div></div>',
      ['Dashboard.dc.html', 'Main.dc.html', 'MainSupervisor.dc.html', 'LoginKiosk.dc.html', 'LoginNoPlant.dc.html'])
    login('LoginKiosk', 'Your work is on the kiosk', h1('Your work is on the kiosk', 'You are signed in as Kemi E., filling operator. That position works on the tablets at the plant, not in a browser.') + card(
      '<div class="divy">' + ''.join(f'<div style="display:flex;justify-content:space-between;gap:12px;padding:10px 0;font-size:14px"><span style="color:var(--ink-gray-8)">{a}</span><span class="qs">{b}</span></div>' for a, b in (('Filling hall T-02', 'Koyo 1, fillers F1 to F5'),)) + '</div><p class="qs" style="margin:0;line-height:1.5">On the tablet, tap your name and enter your PIN. Ask Ngozi E., your plant head, if you should see the plant pages too.</p>' + go('Back to log in', 'Login.dc.html')))
    login('LoginNoPlant', 'No plant yet', h1('You have no plant yet', 'You are signed in as Ade O., Factory Manager. Management has to assign a plant before anything opens.') + card(
      '<p class="qs" style="margin:0;line-height:1.5">Tunde B. and Adaeze K., who manage every plant, were told when you signed in. This page opens your plant as soon as it is assigned.</p><button type="button" class="btn" data-act="plantcheck">Check again</button>' + go('Log out', 'Login.dc.html', None, 'ghost')))

# ================= the same screens for other people
def others():
    import s_main as M
    for n, k in (('MainManager', 'm'), ('MainSupervisor', 's')):
        write(n + '.dc.html', page('Koyo 1', shell('Main.dc.html', M.head, M.body) + f'<i data-lv="{k}" hidden></i>', M.props, M.js, M.extra))

# ================= what each plant and kiosk changed
SETUPS = [('Koyo 1 page', 'Koyo 1', 'Plant page', 'Sachet and bottled water v3', 4, 'Ngozi E.', '18 Nov', 'SetupKoyo.dc.html'), ('Filling hall T-02', 'Koyo 1', 'Kiosk', 'Line', 2, 'Ngozi E.', '3 Nov', 'KioskEdit.dc.html'), ('Filling hall T-03', 'Koyo 1', 'Kiosk', 'Line', 0, '', '', 'KioskEdit.dc.html'),
          ('Maintenance T-05', 'Koyo 1', 'Kiosk', 'Maintenance', 0, '', '', 'KioskEdit.dc.html'), ('Quality lab T-06', 'Koyo 1', 'Kiosk', 'Quality', 1, 'Ngozi E.', '9 Nov', 'KioskEditQA.dc.html'),
          ('Poultry farm page', 'Poultry farm', 'Plant page', 'Poultry farm v1', 6, 'Ifeoma D.', '20 Nov', 'SetupPoultry.dc.html'), ('Houses T-01', 'Poultry farm', 'Kiosk', 'Houses', 3, 'Ifeoma D.', '20 Nov', 'KioskEditPoultry.dc.html'), ('Flock and egg lab T-02', 'Poultry farm', 'Kiosk', 'Quality', 2, 'Ifeoma D.', '19 Nov', 'KioskEditQAPoultry.dc.html'),
          ('Oil mill page', 'Oil mill', 'Plant page', 'Edible oil v1', 2, 'Zainab U.', '12 Nov', ''), ('Engineers T-03', 'Oil mill', 'Kiosk', 'Maintenance', 4, 'Zainab U.', '12 Nov', 'KioskEngineer.dc.html'), ('Bottling T-01', 'Oil mill', 'Kiosk', 'Line', 0, '', '', ''),
          ('Rice mill page', 'Rice mill', 'Plant page', 'Rice milling v2', 1, 'Sule M.', '30 Oct', ''), ('Plant B page', 'Plant B', 'Plant page', 'Sachet and bottled water v3', 1, 'Tunde B.', '6 Nov', ''), ('Plant D page', 'Plant D', 'Plant page', 'Sachet and bottled water v2', 2, 'Kunle A.', '14 Oct', 'SetupUpdate.dc.html')]
def setups(name='CoSetups', open_=''):
    rows = [dict(n=a, href=h, tab=k, x=f'{p} {t} {"changed" if n else "same"}', menu='setup' if n else 'setupsame', cells=[two(a, p), f'<span class="c qs">{k}</span>', f'<span class="c qs">{t}</span>', f'<span>{bd("New version, v3", "amber") if a == "Plant D page" else bd(f"{n} change" + ("s" if n > 1 else ""), "blue") if n else bd("Same as template", "gray")}</span>', f'<span class="c qs">{w + ", " + d if w else "None"}</span>']) for a, p, k, t, n, w, d, h in SETUPS]
    n1 = sum(1 for s in SETUPS if s[2] == 'Plant page'); n2 = len(SETUPS) - n1
    body = f'''<div class="body lst">{bar(tabbtn(('All', len(SETUPS), ''), ('Plant pages', n1, 'Plant page'), ('Kiosks', n2, 'Kiosk'), group='tab', attrs=' data-list="L"'), (fsel('Plant', PLANT_OPTS), fsel('Changes', ['Changed or not', 'Changed', 'Same'])), 'Search setups', f'{len(SETUPS)} setups')}
{table('minmax(0,1.2fr) 100px minmax(0,1.2fr) 150px minmax(0,1fr)', ['Setup', 'Kind', 'Started from', 'Against the template', 'Last change'], rows, h=56, menu='setup', none='sliders|No setups match|Change or clear the filters')}
<p class="qs" style="margin:0;line-height:1.5">Each plant starts from a Process Template, which brings its positions, checks and kiosks. Plant heads build their own from there. Changing a template never changes a plant by itself.</p></div>'''
    x = f'<i data-open="{open_}" hidden></i>' if open_ else ''
    write(name + '.dc.html', page('Plant and kiosk setups', shell('CoSetups.dc.html', header(crumb(('Plant and kiosk setups', None)), go('Positions', 'CoPositions.dc.html') + go('Process templates', 'CompanyTemplates.dc.html')), body + x, scope='company'), KM_))
CHG = {
 'SetupKoyo': ('Koyo 1 page', 'Koyo 1', 'Main.dc.html', 'SettingsPlantPage.dc.html', 'Sachet and bottled water v3', 'Ngozi E.', [
   ('Readings at the top', '5 readings', 'pH added as the second reading', 'Ngozi E.', '18 Nov'), ('Power block', 'Off', 'On, in the side panel', 'Ngozi E.', '4 Nov'), ('Fill volume check', '5 sachets', '10 sachets', 'Ngozi E.', '9 Nov'), ('Units', 'Bag of 20', 'Bulk water added, in m³', 'Ngozi E.', '3 Nov')],
   ['Positions, 5', 'Layout, treatment and filling', 'Numbers for the shift', 'Menu, 8 items', 'Downtime reasons, 18', 'Alarm definitions, 21'], [('Filling hall T-02', '2 changes', 'KioskEdit.dc.html'), ('Filling hall T-03', 'Same as template', 'KioskEdit.dc.html'), ('Maintenance T-05', 'Same as template', 'KioskEdit.dc.html'), ('Quality lab T-06', '1 change', 'KioskEditQA.dc.html')], 'Plant B and Plant D use the same template'),
 'SetupPoultry': ('Poultry farm page', 'Poultry farm', 'PoultryFarm.dc.html', 'SettingsPlantPagePoultry.dc.html', 'Poultry farm v1', 'Ifeoma D.', [
   ('Readings at the top', 'Average of all houses', 'House H3 temperature and ammonia', 'Ifeoma D.', '20 Nov'), ('Quality engineer', 'Egg weight and shell', 'Yolk color added to the egg check', 'Ifeoma D.', '19 Nov'), ('Vaccines due', 'Farm supervisor', 'Moved to the quality engineer', 'Ifeoma D.', '19 Nov'), ('Power block', 'On', 'Off, the farm has no meter', 'Ifeoma D.', '2 Nov'), ('Menu', '8 items', 'Production runs hidden', 'Ifeoma D.', '2 Nov'), ('Units', 'Egg, tray of 30', 'Crate of 12 trays added', 'Ifeoma D.', '28 Oct')],
   ['Layout, feed mill and houses', 'Numbers for the shift', 'Downtime reasons, 14', 'Alarm definitions, 16'], [('Houses T-01', '3 changes', 'KioskEditPoultry.dc.html'), ('Flock and egg lab T-02', '2 changes', 'KioskEditQAPoultry.dc.html')], 'No other plant uses this template'),
}
def setup(key, name=None, open_=''):
    t, p, live, edit, tpl, by, ch, same, ks, note = CHG[key]
    ct = table('minmax(0,1fr) minmax(0,1.1fr) minmax(0,1.4fr) minmax(0,.9fr)', ['What', 'In the template', 'At this plant', 'Changed by'], [dict(n=a, cells=[one(a), f'<span class="c qs">{b}</span>', f'<span class="c">{c}</span>', f'<span class="c qs">{w}, {d}</span>']) for a, b, c, w, d in ch], menu='change', h=48)
    body = sect('Changed here', ct, sub=f'{len(ch)} things') + sect('Same as the template', '<div class="divy">' + ''.join(f'<div style="display:flex;align-items:center;gap:10px;padding:9px 0;font-size:14px;color:var(--ink-gray-7)"><span style="color:var(--ink-gray-6);display:flex">{ic("check", "i s35")}</span>{x}</div>' for x in same) + '</div>', gap=4) + sect('Activity', feed(*[('pen', f'<b>{w}</b> changed {a.lower()}', d) for a, b, c, w, d in ch], ('layers', f'Started from {tpl}', '26 Oct')))
    kl = '<div class="divy">' + ''.join(f'<div style="display:flex;justify-content:space-between;gap:8px;padding:8px 0;font-size:13px"><a class="lnk" href="{h}">{a}</a><span class="qs">{b}</span></div>' for a, b, h in ks) + '</div>'
    pnl = meta([('Plant', link(p, live)), ('Plant head', by), ('Started from', tpl), ('Last change', f'{ch[0][4]}, {ch[0][3]}'), ('Also uses it', note)], ('Kiosks at this plant', kl))
    x = f'<i data-open="{open_}" hidden></i>' if open_ else ''
    write((name or key) + '.dc.html', record(t, 'CoSetups.dc.html', (('Plant and kiosk setups', 'CoSetups.dc.html'), (t, None)), '', '<button type="button" class="btn ghost" data-act="setupreset">Go back to template</button><button type="button" class="btn" data-act="setupcopy">Copy to other plants</button>' + go('Edit', edit, None, 'solid'), body + x, pnl, scope='company', width=820))

if __name__ == '__main__':
    level_map(); logins(); others(); setups(); setup('SetupKoyo'); setup('SetupPoultry'); setup('SetupKoyo', 'SetupCopy', 'setupcopy'); setup('SetupPoultry', 'SetupReset', 'setupreset')
