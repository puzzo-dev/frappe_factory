from ff import *
from ui import *
from s_plantbg import plant_bg

NAV = [
  ('Plant', [('General','factory'),('Units','gauge'),('Plant page','layout'),('Positions','users'),('Checks and records','flask'),('Kiosks','cpu'),('Shifts','clock'),('Downtime reasons','clipboard')]),
  ('Data', [('Connector','radio'),('Data retention','server')]),
  ('Alerts', [('Notifications','bell'),('WhatsApp','msg')]),
  ('Control', [('Commands','zap')]),
  ('Access', [('People and roles','user')]),
]
PANEL_FILE = {'Plant page': 'SettingsPlantPage.dc.html', 'Kiosks': 'SettingsKiosks.dc.html', 'Positions': 'SettingsPositions.dc.html', 'Checks and records': 'SettingsChecks.dc.html', 'Units': 'SettingsUnits.dc.html', 'General': 'SettingsGeneral.dc.html', 'Shifts': 'SettingsShifts.dc.html', 'Downtime reasons': 'SettingsReasons.dc.html', 'Connector': 'Settings.dc.html',
              'Data retention': 'SettingsRetention.dc.html', 'Notifications': 'SettingsNotify.dc.html', 'WhatsApp': 'SettingsWhatsApp.dc.html', 'Commands': 'SettingsCommands.dc.html', 'People and roles': 'SettingsPeople.dc.html'}
ptitle = sd_title
def nav(active):
    o = ''
    for g, items in NAV:
        o += f'<div style="display:flex;align-items:center;height:28px;padding:0 8px;font-size:14px;color:var(--ink-gray-6);margin-top:8px">{g}</div><div style="display:flex;flex-direction:column;gap:2px">'
        for n, i in items:
            on = n == active
            st = 'background:var(--surface-elevation-3);box-shadow:var(--shadow-sm);color:var(--ink-gray-8)' if on else 'color:var(--ink-gray-7)'
            h = PANEL_FILE[n]
            tag = f'a href="{h}"' if h else 'span'
            o += f'<{tag} style="display:flex;align-items:center;gap:8px;height:28px;padding:0 8px;border-radius:8px;font-size:14px;text-decoration:none;{st}">{ic(i)}{n}</{tag.split()[0]}>'
        o += '</div>'
    return o

def row(title, desc, control, top=False):
    al = 'flex-start' if top else 'center'
    return f'<div style="display:flex;align-items:{al};gap:32px;padding:14px 0"><div style="flex:1;min-width:0"><span style="display:block;font-size:14px;font-weight:500;color:var(--ink-gray-8)">{title}</span><span style="display:block;margin-top:4px;font-size:14px;line-height:20px;color:var(--ink-gray-6)">{desc}</span></div><div style="flex-shrink:0;display:flex;justify-content:flex-end">{control}</div></div>'

def section(title, rows):
    h = f'<h3 style="margin:0 0 2px;font-size:14px;font-weight:600;color:var(--ink-gray-8)">{title}</h3>' if title else ''
    return f'<section>{h}<div class="divy">{"".join(rows)}</div></section>'

def option(title, desc, on):
    return f'<label style="display:grid;grid-template-columns:16px minmax(0,1fr);gap:10px;padding:12px;border-radius:10px;border:1px solid {"var(--ink-gray-9)" if on else "var(--outline-gray-2)"};cursor:pointer"><span class="rd{" on" if on else ""}" style="margin-top:2px"></span><span style="display:flex;flex-direction:column;gap:4px"><span style="font-weight:500;color:var(--ink-gray-8)">{title}</span><span style="font-size:13px;line-height:1.5;color:var(--ink-gray-6)">{desc}</span></span></label>'

# ---------------- Connector: where this plant's Frappe Factory runs, what it links to, how live data comes in
SETUPS = [('box', 'Settings.dc.html', "On the plant's own box", 'Frappe Factory runs at the plant, so every screen, alarm and kiosk works without the internet. ERPNext stays on another site, linked by its address and an API key.', True),
          ('central', 'SettingsPlantSite.dc.html', "On the plant's own box, with ERPNext", 'Both run at the plant. For very poor internet, or a plant that keeps its own stock and accounts. Records can still be copied to head office.', False),
          ('cloud', 'SettingsCloud.dc.html', 'On the ERPNext site, with an edge box', 'Frappe Factory is installed next to ERPNext, in the cloud or at the office. The box at the plant reads machines, sounds alarms and keeps kiosks working. Other screens need the internet.', False)]
def rcard(href, title, desc, on, rec=False):
    tag = f'<span style="margin:-3px 0 -3px 8px;display:inline-flex;vertical-align:middle">{bd("Recommended", "gray")}</span>' if rec else ''
    return f'<a href="{href}" style="text-decoration:none;color:inherit;display:grid"{" aria-current=true" if on else ""}>{option(title + tag, desc, on)}</a>'
def setups(cur):
    return ('<section style="display:flex;flex-direction:column;gap:10px"><h3 style="margin:0;font-size:14px;font-weight:600;color:var(--ink-gray-8)">Where Frappe Factory runs</h3>'
            '<div style="display:grid;grid-template-columns:minmax(0,1fr);gap:8px">' + ''.join(rcard(h, t, d, k == cur, r) for k, h, t, d, r in SETUPS) + '</div>'
            '<span class="qs">Chosen when the plant is added. Changing it later moves the plant&#39;s records, so do it between shifts.</span></section>')
ro = lambda v, w=280: f'<span class="in out" style="width:{w}px"><span class="grow tab">{v}</span></span>'
pick = lambda v, w=120: f'<span class="in out" style="width:{w}px"><span class="grow">{v}</span>{ic("chev-d","i s35")}</span>'
fact = lambda v, ink='': f'<span class="tab" style="font-size:14px{";color:" + ink if ink else ""}">{v}</span>'
chips = lambda xs: ''.join(f'<span class="chip" style="height:22px;font-size:12px">{t}</span>' for t in xs)
go_ = lambda t, h, i=None: f'<a class="btn" href="{h}">{ic(i) if i else ""}{t}</a>'

def holds(title, a, kept, b, never, note):
    q = lambda t, xs: f'<span class="qs" style="padding-top:3px">{t}</span><span style="display:flex;flex-wrap:wrap;gap:6px">{chips(xs)}</span>'
    return f'''<section style="display:flex;flex-direction:column;gap:10px"><h3 style="margin:0;font-size:14px;font-weight:600;color:var(--ink-gray-8)">{title}</h3>
<div style="display:grid;grid-template-columns:140px minmax(0,1fr);gap:10px;align-items:start;font-size:14px">{q(a, kept)}{q(b, never)}</div>
<span class="qs" style="line-height:1.6">{note}</span></section>'''

REJECTED = f'''<div class="alert" style="align-items:flex-start"><span style="color:var(--ink-amber-7);display:flex">{ic("alert-t")}</span><div style="display:flex;flex-direction:column;gap:4px;font-size:14px;line-height:1.5;color:var(--ink-gray-8)"><b style="font-weight:600">ERPNext rejected 1 record</b><span>Stop K1-DT-004417 from tablet T-02 was not accepted because its work order WO-0409 was cancelled in ERPNext at 09:12. It stays on the plant&#39;s box, and everything after it went through. Pick another work order and it is sent again under the same number.</span><span style="display:flex;gap:8px;padding-top:4px">{btn("Open the record")}<button type="button" class="btn solid">Pick another work order and resend</button></span></div></div>'''
def posted(to, problem=False):
    n, w = ('48,250', '1 open') if problem else ('48,213', '0')
    return section(f'Records sent to {to}', [
      row('Sent and confirmed', f'Every record has its own number. Everything up to this one has reached {to}, with no gaps.', fact(f'up to {n} · no gaps')),
      row('Waiting on the box', 'Kept here until they are confirmed, then sent in order. Nothing is dropped when the internet is down.', fact('0')),
      row('Rejected', f'Records {to} could not accept. Kept here to fix and send again.', fact(w, 'var(--ink-amber-8)' if problem else '')),
      row('Repeats ignored', 'Sent again after a lost reply. The number was already there, so nothing was saved twice.', fact('3 today')),
      row('Daily check', f'At 00:05 the box compares each day&#39;s records with {to}.', bd('Matched', 'green', 'g'))])

def live_data(uplink=False):
    src = ('<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding-top:8px">'
           + rcard('SettingsCloud.dc.html' if uplink else 'Settings.dc.html', 'Direct from the machines', 'The edge box reads the PLCs and meters itself over Modbus, OPC UA and MQTT.', True)
           + rcard('CompanyTB.dc.html', 'ThingsBoard', 'Use a ThingsBoard server you already have. Its telemetry and alarms come in through its API.', False) + '</div>')
    rows = [row('Local broker', 'Mosquitto on OpsEdge K1. The installer sets it up; there is nothing to configure.', bd('Running', 'green', 'g')),
            row('Update open screens every', 'Interlocked tags are always sent the moment they change.', pick('2 s'))]
    if uplink: rows.insert(1, row('Buffer', 'Readings kept on the box while the uplink is down, then sent in order.', pick('7 days')))
    return f'<section><h3 style="margin:0;font-size:14px;font-weight:600;color:var(--ink-gray-8)">Live data</h3>{src}<div class="divy">{"".join(rows)}</div></section>'

BOX_PAGE = row('Edge box page', 'https://opsedge-k1.local · for checking the box itself, on the plant network only', go_('Open', 'EdgeStatus.dc.html', 'ext'))
KEY = lambda a: f'<span style="display:flex;gap:8px;align-items:center">{a}</span>'

def erp_link():
    return section('ERPNext', [
      row('Site', 'The box calls out to it. Nothing calls into the plant.', KEY('<span class="qs tab" style="color:var(--ink-gray-8)">erp.ivarse.ng</span>' + go_('What is posted', 'CompanyERPNext.dc.html'))),
      row('Link status', 'Last posted 08:45 · 0 records waiting · work orders checked 1 min ago', bd('Connected', 'green', 'g')),
      row('API key', 'Belongs to one ERPNext user who can only do what Frappe Factory posts. Replacing it affects this plant alone.', KEY('<span class="qs tab">Ends in a4f2 · made 3 Nov</span>' + btn('Replace key'))),
      row('Frappe Factory on that site', 'Version 0.9.0 is installed there too. That adds the all-plants pages and a place for backups.', bd('Installed', 'green', 'g')),
      row('Show Koyo 1 on the all-plants pages', 'They use the records Koyo 1 already posts there, plus its status every 15 s. Readings stay on the box.', '<span class="sw on"></span>'),
      row('Nightly backup', 'The box copies its records there each night over the same link, encrypted.', bd('Done 02:00', 'green', 'g'))])

def box_sections(problem=False):
    return f'''{section("This plant's box", [
  row('Address', 'Screens and tablets open this on the plant network. It is not on the internet.', ro('https://koyo1.factory.local')),
  row('Status', 'OpsEdge K1 · v0.4.2 · Frappe Factory and the machine reader on one box', bd('Running', 'green', 'g')),
  row('Disk encryption', 'A stolen box cannot be read without its key.', bd('On', 'green', 'g')),
  row('Open from outside the plant', 'Uses an outbound tunnel, so no port is opened at the plant. Leave it off unless someone needs it.', '<span class="sw"></span>'),
  BOX_PAGE])}
{erp_link()}
{posted('ERPNext', problem)}
{holds('What the box holds', 'Kept here', ['Koyo 1 only', 'Runs', 'Stops and trips', 'Samples and holds', 'Alarms', 'Readings', 'Layouts', 'Released work orders'],
       'Never here', ['Other plants', 'Company accounts', 'Costs and prices', 'Customers', 'Payroll'],
       'What happens on the floor is recorded here first and then posted. Items, BOMs and work orders released to Koyo 1 come from ERPNext and are read-only here.')}
{live_data()}'''

def uplink_section(to):
    return section(f'Uplink · edge box to {to}', [
  row('Broker', 'The box connects out to it, so the plant needs no open ports.', ro('mqtts://mqtt.koyo.ng:8883')),
  row('Client ID', 'One per plant. Topics are factory/koyo-1/…', ro('opsedge-koyo-1')),
  row('Credentials', 'Username and password for this plant only, limited to its own topics. Shown once.', KEY(f'<span class="qs tab">opsedge-koyo-1 · ••••••</span>{btn("Reset")}')),
  row('Pair the edge box', 'Run opsedge pair with this code on the edge box. It downloads the broker, client ID and credentials above.', KEY(f'{ro("K1-7QF-2M9", 140)}{btn("New code")}')),
  row('Uplink status', 'OpsEdge K1 · v0.4.2 · connected 3 h 12 min · 0 messages waiting', bd('Connected','green','g')),
  BOX_PAGE])

def cloud_sections():
    return f'''{section('The ERPNext site', [
  row('Address', 'Frappe Factory and ERPNext are both installed here, so Koyo 1&#39;s records and the all-plants pages are here too.', ro('https://erp.ivarse.ng')),
  row('ERPNext', 'Version 15.42 on this site. Runs, stops and stock are saved together, so there is no key and nothing to queue.', bd('Linked', 'green', 'g')),
  row('Open from outside the office', 'For a site on your own server. Uses an outbound tunnel instead of an open port.', '<span class="sw"></span>'),
  row('If the plant loses this site', 'OpsKiosk on the edge box keeps serving the tablets and queues what they enter. Other screens wait for the site.', bd('Kiosks keep working', 'gray'))])}
{holds('What is kept where', 'On this site', ['Koyo 1 records', 'Company accounts', 'Costs and prices', 'Customers', 'Payroll'],
       'On the edge box', ['Readings', 'Local alarms', 'Tablet entries waiting'],
       'Anyone who gets into this site can get at company data. Keep the server in the cloud or the office, not on the factory floor, and give floor staff kiosk roles only.')}
{uplink_section('the ERPNext site')}
{live_data(True)}'''

def central_sections():
    return f'''{section("This plant's box", [
  row('Address', 'Reachable on the plant network only. It is not on the internet.', ro('https://koyo1.factory.local')),
  row('ERPNext', 'Version 15.42 on this box. Runs, stops and stock are saved together, so there is no key and nothing to queue.', bd('Linked', 'green', 'g')),
  row('Disk encryption', 'The disk also holds this plant&#39;s stock and accounts.', bd('On', 'green', 'g')),
  BOX_PAGE])}
{section('Head office', [
  row('Copy records to head office', 'Turn it off for a plant that runs on its own.', '<span class="sw on"></span>'),
  row('Site', 'The company&#39;s ERPNext, with Frappe Factory installed. The all-plants pages are here.', ro('https://erp.ivarse.ng')),
  row('Link status', 'Last confirmed 4 s ago · 0 records waiting', bd('In sync', 'green', 'g')),
  row('API key', 'Belongs to one user on the head office site. Replacing it affects this plant alone.', KEY('<span class="qs tab">Ends in 20dd · made 3 Nov</span>' + btn('Replace key'))),
  row('Nightly backup', 'The box copies its records there each night over the same link, encrypted.', bd('Done 02:00', 'green', 'g'))])}
{posted('head office')}
{holds('What is copied to head office', 'Copied', ['Plant status', 'Shift summaries', 'Runs', 'Stops and trips', 'Quality results'], 'Stays here', ['Readings', 'Kiosk sign-ins', 'Alarm settings'],
       'Each record is edited only on the site that made it, and its number starts with the plant code. So a record sent twice is saved once.')}
{live_data()}'''

def connector_panel(mode='box'):
    body = {'box': box_sections, 'problem': lambda: box_sections(True), 'central': central_sections, 'cloud': cloud_sections}[mode]()
    return f'''{sd_title("Connector", "Where Koyo 1 runs, what it links to and how its live data comes in.", btn("Test now", "refresh"))}
<div style="display:flex;flex-direction:column;gap:32px;padding-top:24px">{REJECTED if mode == "problem" else ""}
{setups('box' if mode == 'problem' else mode)}
{body}
</div>'''

def commands_panel():
    sw = lambda label, desc, state, extra='': f'''<div style="display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:12px;align-items:center;padding:14px 0"><span style="width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:{"var(--surface-green-2)" if state else "var(--surface-gray-2)"};color:{"var(--ink-green-7)" if state else "var(--ink-gray-5)"}">{ic("check","i s35") if state else ic("x","i s35")}</span><span><span style="display:block;font-weight:500;color:var(--ink-gray-8)">{label}</span><span style="display:block;margin-top:4px;font-size:14px;line-height:20px;color:var(--ink-gray-6)">{desc}</span></span>{extra}</div>'''
    return f'''{sd_title("Commands", "Send setpoints and start or stop signals from Frappe Factory to the plant.")}
<div style="display:flex;flex-direction:column;gap:44px;padding-top:24px">
<div class="alert" style="background:var(--surface-gray-1);border-color:var(--outline-gray-1)"><span style="color:var(--ink-gray-6);display:flex">{ic("lock")}</span><div style="display:flex;flex-direction:column;gap:4px;font-size:14px;line-height:1.5;color:var(--ink-gray-7)"><span class="ttl">Koyo 1 is monitor only</span>A command goes through only when all three switches below are on. Safety interlocks stay in the PLC whatever you set here; Frappe Factory can never bypass or reset them.</div></div>
<section><h3 style="margin:0 0 2px;font-size:14px;font-weight:600;color:var(--ink-gray-8)">Three switches</h3><div class="divy">
{sw('1 · Commands for this plant', 'Turned on here by the plant head or management. Every command is logged with who, when and the value.', False, '<span class="sw"></span>')}
{sw('2 · The tag is writable', 'Set per tag in Devices and tags. 0 of 132 tags are writable.', False, '<a href="Devices.dc.html" style="font-size:13px">Open tags</a>')}
{sw('3 · The edge allows writes', 'allow_write in the OpsEdge K1 config file on the box. Only someone at the plant can change it.', False, '<span class="qs tab">allow_write = false</span>')}
</div></section>
{section('When commands are on', [
  row('Confirm every command', 'Show the current value, the new value and the tag before sending.', '<span class="sw on dis"></span>'),
  row('Second person for setpoints', 'A Floor Supervisor approves setpoint changes made by an operator.', '<span class="sw dis"></span>'),
  row('Wait for acknowledgement', 'The edge reports success only after the PLC reads back the new value. Times out after 5 s.', '<span class="sw on dis"></span>'),
])}
</div>'''

def build(name, active, panel):
    import s_main as M
    bg = shell("Settings.dc.html", M.head, M.body)
    dlg = f'''{closer("dlg")}<div class="ff ffov" style="position:absolute;inset:0;display:block;min-height:0;background:transparent"><label for="dlg" class="overlay" aria-label="Close"></label>
{settings_dialog('Plant settings', 'K1', 'Koyo 1 only', nav(active), panel)}</div>'''
    write(name, page('Plant settings', f'<div style="position:relative">{bg}{dlg}</div>', M.props, M.js, M.extra + SDCSS))

build('Settings.dc.html', 'Connector', connector_panel())
build('SettingsPlantSite.dc.html', 'Connector', connector_panel('central'))
build('SettingsCloud.dc.html', 'Connector', connector_panel('cloud'))
build('SettingsSyncProblem.dc.html', 'Connector', connector_panel('problem'))
build('SettingsCommands.dc.html', 'Commands', commands_panel())

def dd(v, w=140):
    return f'<span class="in out" style="width:{w}px"><span class="grow">{v}</span>{ic("chev-d","i s35")}</span>'
SWON, SWOFF = '<span class="sw on"></span>', '<span class="sw"></span>'
def wrap(*parts):
    return '<div style="display:flex;flex-direction:column;gap:36px;padding-top:24px">' + ''.join(parts) + '</div>'
def simple_list(cols, heads, rows):
    return f'<div class="list" style="margin:0"><div class="lh" style="{cols};margin:0">{"".join(f"<span>{h}</span>" for h in heads)}</div>' + ''.join(f'<div class="lr" style="{cols};margin:0;cursor:default;min-height:44px">{"".join(f"<span class=c>{c}</span>" for c in r)}</div>' for r in rows) + '</div>'

def general_panel():
    return ptitle('General', 'Koyo 1 only. Company-wide defaults are in App settings.') + wrap(
      '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">' + field('Plant name', inp('Koyo 1', 'out'), req=True) + field('Code', inp('K1', 'out'), req=True) +
      field('Industry', sel('Sachet water', 'out'), hint='Set from the Process Template when the plant was added.') + field('ERPNext warehouse', sel('Koyo 1 · Stores', 'out')) +
      field('Time zone', sel('Africa/Lagos · UTC+01:00', 'out')) + field('Address', inp('Plot 14, Ogere Industrial Layout', 'out')) + '</div>',
      section('Units', [row('Products', 'Counted in sachets, packed in bags of 20, planned in bags.', go('Production units', 'SettingsUnits.dc.html')),
                        row('Readings', 'Pressure in bar, flow in m³/h, temperature in °C and 9 more.', go('Units for readings', 'SettingsUnitsReadings.dc.html'))]),
      section('Status', [row('Plant is active', 'Turning it off hides the plant from lists and stops alarms. History is kept.', SWON)]))

def shifts_panel():
    C = 'grid-template-columns:minmax(0,1fr) 110px 110px 150px'
    return ptitle('Shifts', 'Shift Types for Koyo 1. Runs, downtime and handovers are counted per shift.', btn('Add shift', 'plus')) + wrap(
      simple_list(C, ['Shift', 'Starts', 'Ends', 'Supervisor'], [('Morning', '06:00', '14:00', 'Musa A.'), ('Afternoon', '14:00', '22:00', 'Bola N.'), ('Night', '22:00', '06:00', 'Musa A. · rota')]),
      section('Handover', [row('Handover is required', 'A shift cannot close until the outgoing supervisor signs the handover.', SWON),
                           row('Overlap', 'Time both supervisors are on the floor.', dd('15 min', 110)),
                           row('Weekly rota', 'Supervisors rotate every Monday at 06:00.', SWON)]))

def reasons_panel():
    C = 'grid-template-columns:minmax(0,1fr) 120px 200px 72px'
    rs = [('Trip · interlock', 'Unplanned', 'Machine malfunction', 'Auto'), ('Film change or splice', 'Planned', 'Other', 'Kiosk'), ('Seal jaw fault', 'Unplanned', 'Machine malfunction', 'Kiosk'),
          ('Power dip', 'Unplanned', 'Electricity down', 'Auto'), ('No water in T4', 'Unplanned', 'Other', 'Auto'), ('Cleaning', 'Planned', 'Other', 'Kiosk'), ('Operator break', 'Planned', 'Machine operator errors', 'Kiosk')]
    return ptitle('Downtime reasons', 'The buttons operators see on the kiosk when a filler stops, in this order.', btn('Add reason', 'plus')) + wrap(
      simple_list(C, ['Reason', 'Type', 'ERPNext stop reason', 'Set by'], rs),
      section('Rules', [row('Ask for a reason after', 'Stops shorter than this are counted but not asked about.', dd('2 min', 110)),
                        row('Auto reasons win', 'Trips and power dips set the reason themselves; operators can add a note.', SWON)]))

def retention_panel():
    return ptitle('Data retention', 'How long Koyo 1 keeps its readings and records on the plant\'s own box.') + wrap(
      section('Readings · TimescaleDB on OpsEdge K1', [row('Raw readings', 'Every value at full speed. Trends use them up to this age.', dd('90 days', 120)),
                                                   row('1-minute averages', 'Reports and long trends.', dd('2 years', 120)),
                                                   row('Compress after', 'Older chunks shrink about 10×.', dd('7 days', 120))]),
      section('Records', [row('Alarms and trips', 'Kept with their audit trail.', dd('Forever', 120)), row('Kiosk sessions', 'Log-ins, stop reasons, samples.', dd('5 years', 120))]),
      '<div class="qs">Using 41 GB of 400 GB on OpsEdge K1. Readings never leave the box; ERPNext gets records, status and shift summaries.</div>')

def notify_panel():
    C = 'grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) 64px 84px 64px'
    Y = ic('check', 'i s35')
    rt = [('Priority 1 alarms', 'Floor Supervisor on shift, Factory Manager', Y, Y, Y), ('Priority 2 alarms', 'Floor Supervisor on shift', Y, Y, ''),
          ('Priority 3 alarms', 'Floor Supervisor on shift', Y, '', ''), ('Quality holds', 'Quality Inspector, Floor Supervisor', Y, Y, ''),
          ('Maintenance requests', 'Maintenance Technician', Y, Y, ''), ('Stock below reorder', 'Storekeeper', Y, '', Y)]
    return ptitle('Notifications', 'Who at Koyo 1 is told about what. Alarms stay on the Alarms page until acknowledged; these only deliver them.') + wrap(
      simple_list(C, ['Event', 'Sent to', 'Bell', 'WhatsApp', 'Email'], rt),
      section('Escalation', [row('Unacknowledged alarms escalate', 'To the Floor Supervisor, then the Factory Manager, using each Alarm definition\'s response time.', SWON),
                             row('Quiet hours', 'Priority 3 waits until the shift starts. Priority 1 and 2 always go out.', SWOFF)]))

def whatsapp_panel():
    return ptitle('WhatsApp', 'Koyo 1 numbers and groups. The WhatsApp account itself is set up in App settings.') + wrap(
      section('Send to', [row('Koyo 1 floor group', 'Priority 1 and 2 alarms, trips and quality holds.', '<span class="qs tab">+234 803 ··· 4410</span>'),
                          row('Maintenance group', 'Faults and spare part requests from the kiosks.', '<span class="qs tab">+234 805 ··· 1182</span>'),
                          row('Supervisor on shift', 'Picked from the shift rota at send time.', SWON)]),
      section('Replies', [row('Acknowledge by reply', 'Replying ACK to an alarm message acknowledges it as that person, if their number is on their Frappe user.', SWON)]))

def people_panel():
    C = 'grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) 100px'
    us = [('Ngozi E.', 'Plant head', 'Factory Manager', '—'), ('Musa A.', 'Shift supervisor', 'Floor Supervisor', 'T-02, T-03'), ('Bola N.', 'Shift supervisor', 'Floor Supervisor', 'T-02, T-03'), ('Grace O.', 'Quality engineer', 'Quality Inspector', 'T-06, T-02'),
          ('Ibrahim K.', 'Plant engineer', 'Maintenance Technician', 'T-05'), ('Kemi E.', 'Filling operator', 'Machine Operator', 'T-02'), ('Yusuf B.', 'Filling operator', 'Machine Operator', 'T-03'), ('Halima S.', 'Storekeeper', 'Storekeeper', '—')]
    return ptitle('People and roles', 'Who works at Koyo 1. The position says what they do here; the Frappe role says what they are allowed to do.', btn('Add person', 'plus')) + wrap(
      simple_list(C, ['User', 'Position', 'Frappe role', 'Kiosks'], us),
      '<div class="qs" style="line-height:1.5">Tunde B. (Operations Manager) and Adaeze K. (Operations Executive) see every plant, so they are not listed. Roles are set in App settings by management.</div>')

for f, n, p in [('SettingsGeneral.dc.html', 'General', general_panel), ('SettingsShifts.dc.html', 'Shifts', shifts_panel), ('SettingsReasons.dc.html', 'Downtime reasons', reasons_panel),
                ('SettingsRetention.dc.html', 'Data retention', retention_panel), ('SettingsNotify.dc.html', 'Notifications', notify_panel), ('SettingsWhatsApp.dc.html', 'WhatsApp', whatsapp_panel),
                ('SettingsPeople.dc.html', 'People and roles', people_panel)]:
    build(f, n, p())
