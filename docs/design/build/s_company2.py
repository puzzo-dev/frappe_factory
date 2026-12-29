"""More company settings panels (General, Users and roles, Process templates, WhatsApp, ThingsBoard) and the user's own
(My settings removed.)"""
from ff import *
from ui import *
from s_company import build, row, section, title, SW_ON, SW_OFF
import symbols as S
import symbols_ind as I

# ---------------- General
def general():
    return f'''{title('General', 'Company-wide defaults. Each plant can change its own shifts and time zone in Plant settings.')}
<div style="display:flex;flex-direction:column;gap:28px;padding-top:24px">
<div style="display:flex;align-items:center;gap:16px"><span class="logo" style="width:56px;height:56px;flex-basis:56px;font-size:18px;border-radius:12px">KI</span><div style="display:flex;flex-direction:column;gap:6px"><span style="font-weight:500;color:var(--ink-gray-8)">Company logo</span><div style="display:flex;gap:8px">{btn("Upload","upload")}{btn("Remove",kind="ghost")}</div></div></div>
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px">
{field('Company name', inp('Koyo Industries Ltd', 'out'), req=True)}
{field('ERPNext company', sel('Koyo Industries Ltd', 'out'), hint='Used for stock, work orders and quality records when ERPNext is linked.')}
{field('Default time zone', sel('Africa/Lagos · UTC+01:00', 'out'))}
{field('Date and number format', sel('22 Nov 2026 · 1,234.50', 'out'))}
</div>
{section('Units', [
  row('New plants start with', 'Readings in bar, m³/h, °C and kW. What a plant counts and packs comes from its Process Template, and the plant can change both.', f'<span class="in out" style="width:150px"><span class="grow">Metric</span>{ic("chev-d","i s35")}</span>'),
  row('Show the machine unit next to packs', 'For example 1,743 bags · 34,860 sachets. A plant can turn it off.', SW_ON),
])}
{section('Shifts', [
  row('Default shift pattern', 'Morning 06–14, Afternoon 14–22, Night 22–06. New plants start with this.', f'<span class="in out" style="width:150px"><span class="grow">3 × 8 h</span>{ic("chev-d","i s35")}</span>'),
  row('Shift handover is required', 'A shift cannot close until the outgoing supervisor signs the handover.', SW_ON),
])}
{section('Data', [
  row('Keep raw readings', 'Every reading at full rate in TimescaleDB, then 1-minute averages.', f'<span class="in out" style="width:150px"><span class="grow">90 days</span>{ic("chev-d","i s35")}</span>'),
  row('Keep summaries', 'Hourly and shift summaries, trips, holds and stops.', f'<span class="in out" style="width:150px"><span class="grow">7 years</span>{ic("chev-d","i s35")}</span>'),
])}
</div>'''

# ---------------- Users and roles
def rtabs(on):
    t = lambda n, h, o: f'<a href="{h}" class="t{" on" if o else ""}" role="tab" aria-selected="{str(bool(o)).lower()}">{n}</a>'
    return f'<div class="tabs" role="tablist" style="padding:0;margin-top:16px">{t("Users", "CompanyUsers.dc.html", on == 0)}{t("Roles and levels", "CompanyRoles.dc.html", on == 1)}</div>'
def levels_table():
    C = 'grid-template-columns:minmax(0,1fr) minmax(0,1.05fr) minmax(0,1.5fr)'
    G = [('Management', 'Opens on the Dashboard of every plant', [('Operations Manager', 'Every plant', 'Runs and sets up all plants, plant pages and kiosks'), ('Operations Executive', 'Every plant', 'The same rights as an Operations Manager')]),
         ('Plant', 'Opens on the plant they are assigned to', [('Factory Manager', 'Their plant', 'The plant head: runs it, sets it up, approves flows, layouts and deviations'), ('Floor Supervisor', 'Their plant, no setup', 'Alarms, trips, runs, stops and handover; proposes flow and layout changes'), ('Storekeeper', 'Resources at their plant', 'Refills, stock and material requests')]),
         ('Kiosk', 'Opens on the tablets they are assigned to', [('Maintenance Technician', 'Their kiosks', 'Plant engineer, farm technician: equipment, readings, jobs, spare parts'), ('Quality Inspector', 'Their kiosks', 'Quality engineer: checks, held product, QA release'), ('Machine Operator', 'Their kiosks', 'Filling operator, house attendant: counts, stops, records')])]
    o = ''
    for g, d, rs in G:
        o += f'<section style="display:flex;flex-direction:column;gap:8px"><div style="display:flex;align-items:baseline;gap:8px"><h3 class="h3">{g}</h3><span class="qs">{d}</span></div><div class="list" style="margin:0"><div class="lh" style="{C};margin:0"><span>Role</span><span>Opens on</span><span>Can do</span></div>' + ''.join(f'<div class="lr" style="{C};margin:0;cursor:default;min-height:44px"><span class="t1">{a}</span><span class="c qs" style="color:var(--ink-gray-7);white-space:normal">{b}</span><span class="c qs" style="color:var(--ink-gray-7);white-space:normal;line-height:1.4">{c}</span></div>' for a, b, c in rs) + '</div></section>'
    return o
def roles_panel():
    return f'''{title('Users and roles', 'Three levels. The role decides which one a person opens on.', btn("Invite user","plus"))}{rtabs(1)}
<div style="display:flex;flex-direction:column;gap:28px;padding-top:24px">{levels_table()}
{section('How it works', [
  row('Two management roles', 'Both start with the same rights. To limit one of them, take rights away from that role in Frappe.', '<span class="qs">Frappe Role Permissions Manager</span>'),
  row('More than one role', 'The person opens on the highest level they have and can go down from there.', '<span class="qs">Highest wins</span>'),
  row('Role and position', 'The role decides rights and is the same everywhere. The position is the job title at one plant, and decides what the person checks, records and sees on a kiosk.', go('Positions', 'CoPositions.dc.html', None, 'ghost')),
  row('More than one plant', 'A plant head with two or more plants opens on the last one and switches between theirs only.', '<span class="qs">Frappe User Permission on Plant</span>'),
  row('Kiosk roles in a browser', 'They are sent to their kiosk. Add Floor Supervisor if someone also needs the plant pages.', '<span class="qs">Kiosk only</span>'),
  row('System Manager', 'Frappe&#39;s own role, for connector keys and system settings. It does not change where a person opens.', '<span class="qs">No level</span>')])}
</div>'''
def users():
    roles = [('Operations Manager', 1), ('Operations Executive', 1), ('Factory Manager', 6), ('Floor Supervisor', 4), ('Storekeeper', 2), ('Quality Inspector', 2), ('Maintenance Technician', 4), ('Machine Operator', 11)]
    api_note = '<div class="qs" style="line-height:1.5">API keys are Frappe\'s own, on each User record. A key works as its user, with the same roles and plants: a Floor Supervisor\'s key sees their plant, a management key sees every plant.</div>'
    UC = 'grid-template-columns:minmax(0,1.25fr) minmax(0,1fr) 104px minmax(0,1fr) 20px'
    us = [('TB', 'Tunde B.', 'tunde.b@koyo.ng', 'Operations Manager, System Manager', 'All 6 plants', ('Management', 'gray')),
          ('AK', 'Adaeze K.', 'adaeze.k@koyo.ng', 'Operations Executive', 'All 6 plants', ('Management', 'gray')),
          ('NE', 'Ngozi E.', 'ngozi.e@koyo1.ng', 'Factory Manager', 'Koyo 1', ('Koyo 1', 'gray')),
          ('ID', 'Ifeoma D.', 'ifeoma.d@koyo.ng', 'Factory Manager', 'Poultry farm', ('Poultry farm', 'gray')),
          ('MA', 'Musa A.', 'musa.a@koyo1.ng', 'Floor Supervisor<br>Shift supervisor', 'Koyo 1', ('Koyo 1', 'gray')),
          ('IK', 'Ibrahim K.', 'ibrahim.k@koyo1.ng', 'Maintenance Technician<br>Plant engineer', 'Koyo 1', ('Kiosk T-05', 'gray')),
          ('GO', 'Grace O.', 'grace.o@koyo1.ng', 'Quality Inspector<br>Quality engineer', 'Koyo 1', ('Kiosk T-06', 'gray')),
          ('KE', 'Kemi E.', 'kemi.e@koyo1.ng', 'Machine Operator<br>Filling operator', 'Koyo 1', ('Kiosk T-02', 'gray')),
          ('YB', 'Yusuf B.', 'yusuf.b@koyo1.ng', 'Machine Operator<br>Filling operator', 'Koyo 1', ('Kiosk T-03, no PIN yet', 'amber')),
          ('AO', 'Ade O.', 'ade.o@koyo.ng', 'Factory Manager', 'None', ('Nowhere yet, needs a plant', 'amber'))]
    ur = ''.join(f'<div class="lr" style="{UC};margin:0;cursor:default;min-height:48px"><span style="display:flex;align-items:center;gap:8px;min-width:0"><span class="av">{a}</span><span class="c"><div class="t1">{n}</div><div class="m tab">{e}</div></span></span><span class="c qs" style="color:var(--ink-gray-7);white-space:normal">{r}</span><span class="c qs">{p}</span><span>{bd(*b)}</span><span style="color:var(--ink-gray-4);display:flex">{ic("more","i s35")}</span></div>' for a, n, e, r, p, b in us)
    return f'''{title('Users and roles', 'Frappe users with Frappe Factory roles. The role sets the level a person opens on; the plant or kiosk they are assigned to sets which one.', btn("Invite user","plus") )}
{rtabs(0)}
<div style="display:flex;flex-direction:column;gap:20px;padding-top:20px">
<div style="display:flex;gap:8px;align-items:center"><span class="in muted" style="width:240px">{ic("search")}<span class="grow">Search users</span></span>{fsel("Plant", ['All plants', 'Koyo 1', 'Plant B', 'Plant D', 'Oil mill', 'Rice mill', 'Poultry farm'])}{fsel("Role", ['Any role'] + [r for r, _ in roles])}</div>
<div class="list" style="margin:0"><div class="lh" style="{UC};margin:0"><span>User</span><span>Role and position</span><span>Plants</span><span>Opens on</span><span></span></div>{ur}</div>
{api_note}
{section('Rules', [
  row('Restart and QA release need different people', 'Only a Quality Inspector releases a line, on the quality kiosk. The same person cannot also restart it, even with both roles.', SW_ON),
  row('Release with deviation needs a second person', 'The plant head or management agrees. Whoever proposed it can never approve it, whatever roles they have.', SW_ON),
  row('Who edits process flows and layouts', 'The plant head and management edit directly. Other roles only through a Frappe Workflow on Process Flow or Plant Floor Layout; with none set, they can only read.', f'<a href="AssetFlow.dc.html" class="btn">Workflow: 1 active</a>'),
])}
</div>'''

# ---------------- Process templates
TEMPLATES = [
  ('Sachet and bottled water', 'v3 · I-Varse', 'Koyo 1, Plant B, Plant D', 'LayoutEditor.dc.html', [S.ro(), S.uv(), S.filler(True)], True),
  ('Rice milling', 'v2 · I-Varse', 'Rice mill', 'LayoutRice.dc.html', [I.husker(), I.whitener(), I.color_sorter()], False),
  ('Edible oil', 'v1 · I-Varse', 'Oil mill', 'LayoutOil.dc.html', [I.expeller(), I.column(), I.bottle_filler()], False),
  ('Poultry farm', 'v1 · I-Varse', 'Poultry farm', 'LayoutPoultry.dc.html', [I.poultry_house(), I.exhaust_fan(), I.egg_grader()], False),
  ('Start blank', 'v1 · I-Varse', '—', 'LayoutEditor.dc.html', [S.tank_v(0.5), I.conveyor(), I.fan()], False),
]
def templates():
    TC = 'grid-template-columns:minmax(0,1.3fr) 120px minmax(0,1fr) 110px'
    tl = ''.join(f'''<div class="lr" style="{TC};margin:0;min-height:56px;{"background:var(--surface-gray-2)" if on else ""}"><span style="display:flex;align-items:center;gap:10px;min-width:0"><span style="display:flex;gap:2px">{"".join(S.box(x, 22) for x in pics)}</span><span class="t1">{n}</span></span><span class="qs">{v}</span><span class="c qs">{u}</span><a href="{lay}" class="btn ghost" style="justify-self:end">{ic("pen")}Edit layout</a></div>''' for n, v, u, lay, pics, on in TEMPLATES)
    def sets(a, b, href=None, link='Edit'):
        l = f'<a href="{href}" style="font-size:13px">{link}</a>' if href else ''
        return f'<div style="display:grid;grid-template-columns:170px minmax(0,1fr) 92px;gap:12px;padding:10px 0;font-size:14px;line-height:1.45"><span style="color:var(--ink-gray-6)">{a}</span><span style="color:var(--ink-gray-8)">{b}</span><span style="text-align:right">{l}</span></div>'
    return f'''{title('Process templates', 'What a new plant starts with for its industry. Editing a template changes new plants only. A plant that already uses it is offered the update and keeps its own changes.', f'{btn("Import")}<button type="button" class="btn solid">New template</button>')}
<div style="display:flex;flex-direction:column;gap:24px;padding-top:20px">
<div class="list" style="margin:0"><div class="lh" style="{TC};margin:0"><span>Template</span><span>Version</span><span>Used by</span><span></span></div>{tl}</div>
<section style="display:flex;flex-direction:column;gap:4px"><div style="display:flex;justify-content:space-between;align-items:baseline"><h3 style="margin:0;font-size:14px;font-weight:600;color:var(--ink-gray-8)">Sachet and bottled water · sets up</h3>{btn("Duplicate","copy","ghost")}</div>
<div class="divy">
{sets('Production units', 'Sachet 50 cl and bag of 20; bottle 75 cl and pack of 12; litre and m³ for bulk water. Fillers rated 2,000 sachets an hour.', 'SettingsUnits.dc.html', 'See at Koyo 1')}
{sets('Units for readings', 'bar, m³/h, %, °C, µS/cm, µg/L, NTU, Hz, kW. Tags keep the unit their device sends.', 'SettingsUnitsReadings.dc.html', 'See at Koyo 1')}
{sets('Starter layout', 'Treatment and filling: borehole, RO, UV, lead analyser, T4 verify, T5 quarantine, 10 fillers', 'LayoutEditor.dc.html', 'Edit layout')}
{sets('Symbol pack', 'Water and beverage, 7 symbols, plus the 20 general ones', 'Symbols.dc.html', 'Open')}
{sets('Alarm definitions', '21, with cause and action filled in', 'AlarmDefs.dc.html')}
{sets('Interlocks', '3 quality-related: lead high-high, turbidity high, UV intensity low')}
{sets('Quality hold templates', 'QHT-003 lead trip · QHT-004 turbidity trip', 'QHTemplate.dc.html', 'Edit')}
{sets('Downtime reasons', '18: film change or splice, jaw jam, seal temperature low, power dip and more', 'Downtime.dc.html', 'Open')}
{sets('Positions', 'Filling operator, quality engineer, plant engineer, shift supervisor, storekeeper. Each with its areas, checks and records.', 'SettingsPositions.dc.html', 'See at Koyo 1')}
{sets('Checks and records', '6 checks, 3 records and a round, with limits, samples and timing', 'SettingsChecks.dc.html', 'See at Koyo 1')}
{sets('Kiosks', 'Line, Maintenance and Quality, built from the 12 general blocks', 'SettingsKiosks.dc.html', 'See at Koyo 1')}
{sets('KPIs', 'OEE, bags per hour, litres of treated water per bag, rejects %, diesel per 1,000 bags')}
</div></section></div>'''

# ---------------- WhatsApp
def whatsapp():
    RC = 'grid-template-columns:minmax(0,1.3fr) minmax(0,1.2fr) 90px'
    rules = [('Priority 1 alarm or interlock trip', 'Floor Supervisor, Quality Inspector, Factory Manager', SW_ON),
             ('Quality hold opened or decided', 'Quality Inspector, Factory Manager', SW_ON),
             ('Spare part request', 'Storekeeper', SW_ON),
             ('Runway under 24 h (water, diesel, feed, film)', 'Floor Supervisor, Storekeeper', SW_ON),
             ('Shift summary at shift end', 'Factory Manager', SW_ON),
             ('Priority 3 alarm', 'Nobody · in-app only', SW_OFF)]
    rr = ''.join(f'<div class="lr" style="{RC};margin:0;cursor:default;min-height:52px"><span class="t1" style="white-space:normal">{a}</span><span class="c qs" style="white-space:normal;color:var(--ink-gray-7)">{b}</span><span style="justify-self:end">{c}</span></div>' for a, b, c in rules)
    return f'''{title('WhatsApp', 'Messages through your frappe_whatsapp_openwa app. In-app and email notifications always go too.', btn("Send test message","msg"))}
<div style="display:flex;flex-direction:column;gap:24px;padding-top:20px">
{alert("green", "check", "Connected as +234 803 555 0142", "Last message 08:14, about TRIP-0007.")}
<section style="display:flex;flex-direction:column;gap:8px"><h3 style="margin:0;font-size:14px;font-weight:600;color:var(--ink-gray-8)">Who gets what</h3>
<div class="list" style="margin:0"><div class="lh" style="{RC};margin:0"><span>When</span><span>Who, by role at that plant</span><span></span></div>{rr}</div></section>
{section('Delivery', [
  row('Quiet hours', 'Hold non-urgent messages from 22:00 to 06:00. Priority 1 and trips always go.', f'<span class="in out" style="width:150px"><span class="grow">22:00 – 06:00</span>{ic("chev-d","i s35")}</span>'),
  row('Reply to acknowledge', 'People can reply ACK to acknowledge an alarm from WhatsApp; the reply is logged against their Frappe user.', SW_ON),
])}
</div>'''

# ---------------- ThingsBoard
def tb():
    PC = 'grid-template-columns:minmax(0,1fr) 150px 150px 100px'
    pl = [('Koyo 1', 'Direct', 'Own box · 2 s', ('Live', 'green')), ('Plant B', 'ThingsBoard', 'Rule chain · 5 s', ('Live', 'green')),
          ('Plant D', 'Direct', 'Own box · 2 s', ('Offline 3 h', 'gray')), ('Oil mill', 'Direct', 'Uplink · 2 s', ('Live', 'green')),
          ('Rice mill', 'Direct', 'Own box · 2 s', ('Live', 'green')), ('Poultry farm', 'Direct', 'Own box · 10 s', ('Live', 'green'))]
    pr = ''.join(f'<div class="lr" style="{PC};margin:0;cursor:default"><span class="t1">{a}</span><span class="qs" style="color:var(--ink-gray-7)">{b}</span><span class="qs tab">{c}</span><span>{bd(*d)}</span></div>' for a, b, c, d in pl)
    return f'''{title('ThingsBoard', 'Optional. A plant can take its live data from a ThingsBoard you already have instead of straight from its machines; the screens look the same either way.')}
<div style="display:flex;flex-direction:column;gap:24px;padding-top:20px">
<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px">
{field('ThingsBoard URL', inp('https://tb.koyo.ng', 'out'), req=True)}
{field('Tenant', inp('Koyo Industries', 'out'))}
{field('Integration token', inp('••••••••••••••••', 'out'), hint='Stored encrypted. Read only: Frappe Factory never writes to ThingsBoard.')}
<div style="display:flex;align-items:flex-end;gap:8px">{btn("Verify connection","check")}<span class="qs" style="padding-bottom:6px">Verified 07:30 · 214 devices</span></div>
</div>
<section style="display:flex;flex-direction:column;gap:8px"><h3 style="margin:0;font-size:14px;font-weight:600;color:var(--ink-gray-8)">Where each plant's data comes from</h3>
<div class="list" style="margin:0"><div class="lh" style="{PC};margin:0"><span>Plant</span><span>Source</span><span>Path</span><span>Status</span></div>{pr}</div>
<span class="qs">Change a plant's source in its Plant settings → Connector.</span></section>
{section('Mapping', [row('Device profiles to symbols', 'ThingsBoard device profiles map to Frappe Factory asset types; telemetry keys map to tags.', f'<a href="Devices.dc.html" class="btn">Open mapping</a>')])}
</div>'''

build('CompanyGeneral.dc.html', 'General', general())
build('CompanyUsers.dc.html', 'Users and roles', users())
build('CompanyRoles.dc.html', 'Users and roles', roles_panel())
build('CompanyTemplates.dc.html', 'Process templates', templates())
build('CompanyWhatsApp.dc.html', 'WhatsApp', whatsapp())
build('CompanyTB.dc.html', 'ThingsBoard', tb())


# ---------------- Kiosk PIN (the signed-in user's own dialog, from the app menu)
pdots = lambda n, f: ''.join(f'<span style="width:12px;height:12px;border-radius:50%;{"background:var(--ink-gray-9)" if i < f else "border:2px solid var(--outline-gray-3)"}"></span>' for i in range(n))
pin_panel = f'''<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px"><div style="display:flex;flex-direction:column;gap:4px"><h2 style="margin:0;font-size:18px;font-weight:600;color:var(--ink-gray-9)">Kiosk PIN</h2>
<p class="ps" style="font-size:14px;max-width:560px">Your PIN signs you in on the kiosks you are assigned to, after you tap your name, while your Frappe login on that kiosk is valid (you enter it every 7 days). A PIN on its own signs no one in.</p></div>{close_btn("dlg")}</div>
<div style="display:flex;flex-direction:column;gap:24px;padding-top:20px">
<p class="qs" style="margin:0">Set on 3 Nov 2026. Last used at Filling hall T-02 on 22 Nov, 06:02.</p>
<section style="display:flex;flex-direction:column;gap:14px"><h3 style="margin:0;font-size:14px;font-weight:600;color:var(--ink-gray-8)">Change your PIN</h3>
<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px">
{field('Your Frappe password', inp('••••••••••', 'focus'), req=True, hint='Proves it is you before the PIN changes.')}
<label class="fl"><span class="lab">New PIN <span class="req">*</span></span><span class="in" style="gap:8px">{pdots(6, 6)}</span><span class="hint">6 digits</span></label>
<label class="fl"><span class="lab">Confirm new PIN <span class="req">*</span></span><span class="in" style="gap:8px">{pdots(6, 3)}</span></label></div>
<div class="qs" style="line-height:1.6">Not allowed: one digit six times, a straight run such as 123456 or 654321, or your last 3 PINs. 5 wrong tries lock you on every kiosk at the plant for 15 minutes; a Factory Manager can unlock you. Frappe Factory keeps only a hash of your PIN.</div>
<div><button type="button" class="btn solid" disabled>Save PIN</button></div></section>
<section style="display:flex;flex-direction:column;gap:8px"><h3 style="margin:0;font-size:14px;font-weight:600;color:var(--ink-gray-8)">Kiosks you can sign in on</h3>
<div class="divy" style="font-size:14px">
<div style="display:flex;justify-content:space-between;padding:10px 0"><span style="color:var(--ink-gray-8)">Filling hall T-03 · Koyo 1</span><span class="qs">Line view · opens and closes the session</span></div>
<div style="display:flex;justify-content:space-between;padding:10px 0"><span style="color:var(--ink-gray-8)">Filling hall T-02 · Koyo 1</span><span class="qs">Line view · opens and closes the session</span></div></div></section>
</div>'''
import s_main as SM
bg = shell('Main.dc.html', SM.head, SM.body)
dlg = f'''{closer("dlg")}<div class="ff ffov" style="position:absolute;inset:0;display:block;min-height:0;background:transparent"><label for="dlg" class="overlay" aria-label="Close"></label>
<div class="dialog" role="dialog" aria-label="Kiosk PIN" style="left:50%;top:64px;transform:translateX(-50%);width:760px;max-height:780px;overflow:auto;padding:28px 32px">{pin_panel}</div></div><i data-lv="s" hidden></i>'''
write('KioskPin.dc.html', page('Kiosk PIN', f'<div style="position:relative">{bg}{dlg}</div>', SM.props, SM.js, SM.extra))
