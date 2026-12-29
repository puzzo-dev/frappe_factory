"""Record pages: one route per record, a content column and a 20rem panel (frappe-ui Detail + meta panel).
Every state of a record is the same function with a different state, so steps, badges, fields and panel always agree."""
from ui import *
import data as D
import re as _r
_src = open(__file__.replace('p_records.py', 's_trip.py')).read()
_ns = {}
exec(compile('from ff import *\n' + _src[_src.index('lead = ['):_src.index('def step(')], 's_trip', 'exec'), _ns)
trend_svg = _ns['trend_svg']
K_ = lambda *p: (*KC, *p)
REPORT = go('Report', 'CoReports.dc.html', 'file', 'ghost')
MORE = lambda m: f'<button type="button" class="btn ghost ico" aria-label="More actions" data-menu="{m}">{ic("more")}</button>'
A = lambda **k: ''.join(f' data-{a.replace("_", "-")}="{E_(v)}"' for a, v in k.items())
def act(label, do, kind='', icon=None, dis=False):
    return f'<button type="button" class="btn {kind}" data-act="{do}"{" disabled" if dis else ""}>{ic(icon) if icon else ""}{label}</button>'

# ================================================================= Alarm
def alarm(name, st='un'):
    trend = [3.1, 3.0, 3.2, 3.4, 3.3, 3.6, 3.9, 4.2, 4.6, 5.2, 5.8, 6.1, 6.0, 6.1]
    ch = spark(trend, 760, 120, 'var(--ink-gray-8)', 0, 9, lines=((5, 'var(--ink-amber-7)'), (8, 'var(--ink-red-7)')))
    chart = f'<div class="chartbox">{ch}</div><div class="lg"><span><i class="da" style="color:var(--ink-amber-7)"></i>Alert 5</span><span><i class="da" style="color:var(--ink-red-7)"></i>Trip 8</span><span style="margin-left:auto">07:36 to 08:46</span></div>'
    head = f'<div class="rt"><div class="rtl">{prio(2)}<h1>T4 failed verification</h1></div><p class="p">The grab sample from the verification tank read 6.1 µg/L of lead, over the 5 µg/L alert limit. This batch can’t go to the fillers.</p></div>'
    do = '<dl class="todo"><dt>Likely cause</dt><dd>Water that passed SP-1 before the trip reached T4.</dd><dt>If ignored</dt><dd>Contaminated water reaches the sachets.</dd><dt>Action</dt><dd>Keep XV-402 open to T5 and don’t release T4. Take a second sample after T4 is drained and rinsed.</dd></dl>'
    act_ = feed(('msg', '<b>WhatsApp</b> to Musa A., Floor Supervisor on duty, delivered', '08:26'), ('bell', 'Raised from <b>Grace O.</b>’s lab entry', '08:26'))
    body = head + sect('SP-2 lead', chart, '<span class="big tab">6.1 <small>µg/L</small></span>') + sect('What to do', do) + sect('Activity', f'<div data-feed="act">{act_}</div>', btn('Add note', 'plus', 'ghost'))
    pnl = meta([('State', f'<span data-x="alst">{bd("Unacknowledged", "red")}</span>'), ('Respond by', '08:41, 15 min'), ('Raised', '08:26, 20 min ago'), ('Tag', 'SP-2 · AT-402 grab'), ('Area', 'Verification · T4'), ('Definition', link('ALD-0014', 'AlarmDefs.dc.html')), ('Linked trip', link('TRIP-0007', 'Trip.dc.html'))],
               ('Who was told', kv(('Musa A.', 'WhatsApp 08:26'), ('Grace O.', 'In app 08:26'))))
    write(name, record('T4 failed verification', 'Alarms.dc.html', K_(('Alarms', 'Alarms.dc.html'), ('ALM-2294', None)), '', act('Shelve', 'shelve', 'ghost', 'bell-off') + act('Acknowledge', 'ackone', 'solid', 'check'), body, pnl))
alarm('AlarmDetail.dc.html')

# ================================================================= Trip
TS = {  # state: (badge, tone, steps done, current, duration, lost, banner tone, icon, title, text, summary)
 'now': ('Tripped', 'red', 2, 3, '32 min', '480 bags', 'red', 'octagon', 'Filling stopped by the lead interlock at 08:14', 'AT-401 read 9.4 µg/L against a trip limit of 8. Water is going to T5 quarantine and back through the resin.', '2 of 7 done'),
 'fail': ('Tripped', 'red', 2, 3, '58 min', '870 bags', 'red', 'alert-c', 'Sample 2 failed at 4.2 µg/L', 'The release limit is 3 µg/L, so sampling starts over. Check the borehole and the remineralization dosing first.', '2 of 7 done'),
 'release': ('Awaiting QA release', 'amber', 4, 5, '1 h 06 min', '990 bags', 'amber', 'flask', 'Both lab results passed', 'Grace O. was told on Quality lab T-06. Filling stays stopped until the release.', '4 of 7 done'),
 'reset': ('Awaiting key reset', 'amber', 5, 6, '1 h 12 min', '1,080 bags', 'amber', 'key', 'Released by Grace O. at 09:20', 'Turn key KS-401 at the filler panel. Only the PLC can clear the interlock.', '5 of 7 done'),
 'done': ('Restarted', 'green', 7, 0, '1 h 18 min', '1,170 bags', 'green', 'check-c', 'Filling restarted at 09:32', 'The trip closes when QH-0031 is closed.', '7 of 7 done')}
def ck(a, b): return f'<div class="ckr">{ic("check", "i s35")}<span>{a}</span><span class="tab">{b}</span></div>'
def trip(name, st='now'):
    bl, bt, dn, cur, dur, lost, at, ai, t1, t2, summ = TS[st]
    late = st in ('release', 'reset', 'done')
    s1 = f'<div class="cks">{ck("Filler run permissive off", "IL-01.PERM 0")}{ck("XV-301 routed to T5 quarantine", "ZS-301 T5")}{ck("XV-402 open to T5", "ZS-402 open")}{ck("Return loop to T1 running", "P-501 run")}</div>'
    s2 = f'<div class="cks">{ck("T4 drained to T5", "LT-401 0.02 m³, 08:31")}{ck("T4 rinsed with permeate", "Musa A., 08:38")}</div>'
    smp = lambda n, v, ok, w: f'<div class="smp">{ic("check-c" if ok else "alert-c", "i")}<span class="c"><div class="t1">Sample {n} · <b class="tab">{v} µg/L</b></div><div class="m">{w}</div></span>{bd("Pass" if ok else "Fail", "green" if ok else "red")}</div>'
    form = f'''<div class="fgrid">{field('Result', inp('' if st == 'fail' else '1.8', 'out', right='<span class="qs">µg/L</span>'), req=True)}{field('Sample point', sel('SP-1 · after UV', 'out'), req=True)}{field('Taken at', inp('08:47' if st == 'now' else '09:10', 'out'), req=True)}{field('Method', sel('Portable ASV meter', 'out'))}<div class="full">{field('Certificate or photo', f'<span class="drop" data-file>{ic("paperclip")}<span>Drop a file or browse</span></span>')}</div></div>'''
    if st == 'fail': s3 = smp(1, '2.1', 1, 'Grace O., 08:36, ICP-MS lab') + smp(2, '4.2', 0, 'Grace O., 08:47, portable meter') + '<div class="sub">New sample 1</div>' + form + f'<div class="sact">{act("Save result", "sample2", "solid")}</div>'
    elif late: s3 = smp(1, '2.1', 1, 'Grace O., 08:36, ICP-MS lab') + smp(2, '1.8', 1, 'Grace O., 08:47, portable meter')
    else: s3 = smp(1, '2.1', 1, 'Grace O., 08:36, ICP-MS lab') + '<div class="sub">Sample 2 <span class="qs">at least 10 min after sample 1</span></div>' + form + f'<div class="sact">{act("Save result", "sample2", "solid")}</div>'
    s4 = '<dl class="todo"><dt>Cause</dt><dd>Sediment from T1 after the borehole pump restarted at 07:40</dd><dt>Found by</dt><dd>Musa A.</dd></dl>' if late else ''
    rad = lambda g, *o: '<div class="opts">' + ''.join(f'<label class="opt"><span class="rd{" on" if i == 0 and st == "release" else ""}" data-g="{g}"></span><span><b>{a}</b><span class="qs">{b}</span></span></label>' for i, (a, b) in enumerate(o)) + '</div>'
    s5 = '<dl class="todo"><dt>Waiting for</dt><dd>Grace O., Quality Inspector, on Quality lab T-06</dd><dt>Who can</dt><dd>Only a Quality Inspector, with their own PIN. Whoever releases the line can’t also restart it.</dd></dl>' + f'<div class="sact">{act("Remind Grace O.", "remindqa", "", "bell")}</div>'
    if st in ('reset', 'done'): s5 = '<dl class="todo"><dt>Decision</dt><dd>Release the line</dd><dt>Signed by</dt><dd>Grace O., Quality Inspector, 09:20</dd></dl>'
    s6 = f'<div class="cks"><div class="ckr w">{ic("circle", "i s35")}<span>Key KS-401 turned at panel LCP-1</span><span>Not yet</span></div>{ck("AT-401 under 3 µg/L for 10 min", "14 min")}</div>' if st == 'reset' else f'<div class="cks">{ck("Key KS-401 turned at panel LCP-1", "Musa A., 09:31")}{ck("AT-401 under 3 µg/L for 10 min", "25 min")}</div>'
    s7 = f'<div class="cks">{ck("F1 to F8 and F10 filling", "09:32")}{ck("Machine Stop MS-0412 ended", "1 h 18 min")}</div>'
    steps = [('Line stopped and water diverted', 'Automatic', '08:14', s1), ('Drain and rinse T4', 'Floor Supervisor', '08:38', s2), ('Two lab results under 3 µg/L', 'Quality Inspector', '08:47', s3), ('Record the cause', 'Floor Supervisor', '09:02', s4),
             ('QA release', 'Quality Inspector', '09:20', s5), ('Key reset at the panel', 'Floor Supervisor', '09:31', s6), ('Restart the line', 'Floor Supervisor', '09:32', s7)]
    o = ''
    for n, (t, role, at_, b) in enumerate(steps, 1):
        s = 'done' if n <= dn else 'now' if n == cur else 'todo'
        mk = f'<span class="mk {s}">{ic("check", "i s35") if s == "done" else n}</span>'
        rt = f'<span class="qs">{role}{", " + at_ if s == "done" else ""}</span>'
        if s == 'done': h = f'<button type="button" class="sth" data-exp="step{n}"><span>{t}</span>{rt}{ic("chev-d", "i s35")}</button><div class="stb" data-show="step{n}=open">{b}</div>'
        elif s == 'now': h = f'<div class="sth cur"><span>{t}</span>{rt}</div><div class="stb">{b}</div>'
        else: h = f'<div class="sth"><span>{t}</span>{rt}</div>'
        o += f'<li class="{s}">{mk}<div class="stc">{h}</div></li>'
    body = (alert(at, ai, t1, t2) + sect('Recovery', f'<ol class="steps">{o}</ol>', f'<span class="qs">{summ}</span>') +
            sect('AT-401 lead', f'<div class="chartbox">{trend_svg()}</div>', tabbtn('8 h', '1 h', '15 min', on=1, group='span'), 'µg/L'))
    ev = [('flask', '<b>Grace O.</b> logged sample 1, 2.1 µg/L', '08:40'), ('check', '<b>Musa A.</b> marked T4 rinsed', '08:38'), ('msg', '<b>WhatsApp</b> to Ngozi E., read', '08:15'), ('check', '<b>Musa A.</b> acknowledged the alarm', '08:15'), ('octagon', 'PLC tripped IL-01', '08:14', 'red')]
    pre = {'fail': [('flask', '<b>Grace O.</b> logged sample 2, 4.2 µg/L, fail', '08:52')], 'release': [('pen', '<b>Musa A.</b> recorded the cause', '09:02'), ('flask', '<b>Grace O.</b> logged sample 2, 1.8 µg/L', '08:52')]}
    pre['reset'] = [('shield', '<b>Grace O.</b> released the line', '09:20')] + pre['release']; pre['done'] = [('play', 'Fillers restarted', '09:32'), ('key', 'Key KS-401 turned', '09:31')] + pre['reset']
    ev = (pre.get(st, []) + ev)[:7]
    t5 = {'now': (46, '2.3', '1 h 10 min to full'), 'fail': (60, '3.0', '50 min to full'), 'release': (66, '3.3', '42 min to full'), 'reset': (70, '3.5', '36 min to full'), 'done': (72, '3.6', 'Draining through the resin')}[st]
    pnl = meta([('State', bd(bl, bt)), ('Interlock', 'IL-01 Lead high-high'), ('Reading', '9.4 µg/L, trip at 8'), ('Tripped', '22 Nov · 08:14:06'), ('Stopped for', dur), ('Output lost', f'about {lost}'), ('Fillers', '9 stopped, F9 in repair' if st != 'done' else '9 running, F9 in repair'), ('Downtime', link('MS-0412', 'Downtime.dc.html')), ('Quality hold', link('QH-0031', 'QualityHold.dc.html'))],
               ('T5 quarantine', f'<div class="qv"><span class="tab">{t5[1]} of 5 m³</span><span class="qs">{t5[2]}</span></div><span class="bar"><i style="width:{t5[0]}%"></i></span>'), ('Activity', feed(*ev)))
    write(name, record('TRIP-0007', 'Trip.dc.html', K_(('Interlock trips', 'TripList.dc.html'), ('TRIP-0007', None)), '', REPORT + MORE('trip'), body, pnl))
trip('Trip.dc.html'); trip('TripSampleFailed.dc.html', 'fail'); trip('TripAwaitingRelease.dc.html', 'release'); trip('TripAwaitingReset.dc.html', 'reset'); trip('TripRestarted.dc.html', 'done')

# ================================================================= Quality hold
HS = {'now': ('On hold', 'amber', 'amber', 'shield', '256 bags, 14 loose sachets and 2.3 m³ of water are on hold', 'Everything made between the last passing check at 07:55 and the trip at 08:14.'),
 'ready': ('Ready to close', 'blue', 'blue', 'check-c', 'Every lot has a decision', 'Closing posts the stock moves to ERPNext and finishes TRIP-0007.'),
 'dev': ('Waiting for approval', 'amber', 'amber', 'users', 'Releasing L1 with a deviation needs a second person', 'The S-4 lab result isn’t back. Grace O. proposed it, so Ngozi E. or management must approve. Told at 09:40.'),
 'post': ('Posting failed', 'red', 'red', 'alert-c', 'ERPNext didn’t accept the scrap entry', '“Insufficient stock of PW-50CL in Koyo 1 · Stores”. Nothing was posted. Fix the stock in ERPNext, then retry.'),
 'closed': ('Closed', 'gray', 'green', 'check-c', 'Closed by Grace O. at 10:05', 'L1 went to Finished Goods and L2 to scrap (MI-0921). L3 was reprocessed. TRIP-0007 is closed too.')}
def hold(name, st='now'):
    bl, bt, at, ai, t1, t2 = HS[st]; ed = st in ('now', 'dev')
    dec = {'now': 'Choose', 'ready': 'Release', 'dev': 'Release with deviation', 'post': 'Release', 'closed': 'Release'}[st]
    OPT = 'Choose|Release|Release with deviation|Rework or reprocess|Scrap'
    def dc(v, i): return f'<span class="in out{" muted" if v == "Choose" else ""}" data-k="lot" data-i="{i}" data-o="{OPT if i < 3 else "Reprocess via IX-501|Drain to waste"}"><span class="grow">{v}</span>{ic("chev-d", "i s35")}</span>' if st != 'closed' else one({'Release': 'Released', 'Scrap': 'Scrapped'}.get(v, 'Reprocessed'))
    L4 = ('Waiting', 'gray') if st in ('now', 'dev') else ('Pass', 'green')
    lots = [dict(cells=[two('L1 · 07:56 to 08:03', 'F1 to F8, F10'), num('100 bags', '2,000 sachets'), two('Store bay 3', 'Pallet H-0331'), f'<span>{bd("2 of 3 pass" if st in ("now", "dev") else "3 of 3 pass", "gray" if st in ("now", "dev") else "green")}</span>', f'<span class="c" style="overflow:visible">{dc(dec, 1)}</span>'], n='L1'),
            dict(cells=[two('L2 · 08:03 to 08:14', 'Filled over the alert limit'), num('156 bags + 14', '3,134 sachets'), two('Store bay 3', 'H-0332, crate C-7'), f'<span>{bd("1 fail", "red")}</span>', f'<span class="c" style="overflow:visible">{dc("Scrap", 2)}</span>'], n='L2'),
            dict(cells=[two('L3 · Water in T5', 'Never filled'), num('2.3 m³', ''), one('T5 quarantine', 'c'), f'<span>{bd("By template", "gray")}</span>', f'<span class="c" style="overflow:visible">{dc("Reprocess via IX-501", 3)}</span>'], n='L3')]
    lt = table('minmax(0,1.2fr) 124px 128px 96px 184px', ['Lot', ('Quantity', 'r'), 'Where', 'Tests', 'Decision'], lots, 'LT', False, 60)
    sm = [('S-1', 'F1 · 07:58', 'Lead, ASV meter', 'L1', '2.4 µg/L', ('Pass', 'green')), ('S-2', 'F6 · 08:01', 'Lead, ASV meter', 'L1', '3.1 µg/L', ('Pass', 'green')), ('S-3', 'F4 · 08:06', 'Lead, ASV meter', 'L2', '6.8 µg/L', ('Fail', 'red')), ('S-4', 'F8 · 08:02', 'Lead, ICP-MS lab', 'L1', 'Sent 08:40' if L4[0] == 'Waiting' else '2.6 µg/L', L4)]
    st_ = table('56px 104px minmax(0,1fr) 56px 104px 88px', ['Sample', 'Taken', 'Test', 'Lot', ('Result', 'r'), 'Status'], [dict(cells=[one(a, 'c tab'), one(b, 'c tab'), one(c, 'c'), one(l, 'c'), num(v), f'<span>{bd(*s)}</span>'], n=a) for a, b, c, l, v, s in sm], 'SMP', False, 44)
    body = alert(at, ai, t1, t2, act('Retry posting', 'retrypost') if st == 'post' else '') + sect('Held lots', lt) + sect('Tests', st_, btn('Add sample', 'plus') if ed else '', 'Lead under 5 µg/L in every sample')
    acts = {'now': act('Close hold', 'closehold', 'solid'), 'ready': act('Close hold', 'closehold', 'solid'), 'dev': LV('full', act('Decline', 'devno') + ' ' + act('Approve deviation', 'devok', 'solid', 'check'), True) + LV('s', act('Remind Ngozi E.', 'remindnz', '', 'bell')), 'post': go('Open in ERPNext', 'CompanyERPNext.dc.html', 'ext'), 'closed': ''}[st]
    ev = [('flask', '<b>Grace O.</b> recorded S-3, 6.8 µg/L, fail', '08:44'), ('msg', '<b>WhatsApp</b> to Grace O. and Ngozi E.', '08:14'), ('shield', 'Opened by TRIP-0007', '08:14', 'amber')]
    ev = {'closed': [('check', '<b>Grace O.</b> closed the hold', '10:05')], 'post': [('alert-c', 'ERPNext refused Material Issue for L2', '10:05', 'red')], 'dev': [('users', '<b>Grace O.</b> proposed a deviation on L1', '09:40')], 'ready': [('check', '<b>Grace O.</b> decided L1, L2 and L3', '09:58')]}.get(st, []) + ev
    pnl = meta([('State', f'<span data-x="hst">{bd(bl, bt)}</span>' if st == 'dev' else bd(bl, bt)), ('Opened by', link('TRIP-0007', 'Trip.dc.html')), ('Opened', '22 Nov · 08:14'), ('Inspector', 'Grace O.'), ('Approver', 'Ngozi E. or management' if st == 'dev' else 'Ngozi E.'), ('Template', link('QHT-003', 'QHTemplate.dc.html'))],
               ('In ERPNext', kv(('Batch PW-50CL-221126-M', 'On hold' if st != 'closed' else 'Released'), ('Quality Inspections', '3 in process' if ed else '4 done'), ('Non Conformance NC-0019', 'Open' if st != 'closed' else 'Closed'))), ('Activity', f'<div data-feed="act">{feed(*ev)}</div>' if st == 'dev' else feed(*ev)))
    write(name, record('QH-0031', 'QualityHold.dc.html', K_(('Quality holds', 'HoldList.dc.html'), ('QH-0031', None)), '', REPORT + MORE('hold') + acts, body, pnl, width=840))
hold('QualityHold.dc.html'); hold('HoldReadyClose.dc.html', 'ready'); hold('HoldDeviation.dc.html', 'dev'); hold('HoldPostFailed.dc.html', 'post'); hold('HoldClosed.dc.html', 'closed')

# ================================================================= Production run
_rs = open(__file__.replace('p_records.py', 's_runs.py')).read()
_n2 = {}; exec(compile('from ff import *\n' + _rs[_rs.index('fillers = ['):_rs.index('def oee_row(')], 's_runs', 'exec'), _n2)
fillers, rejects, hourly = _n2['fillers'], _n2['rejects'], _n2['hourly']
def run(name, st='stopped', open_=''):
    erp = st != 'noerp'
    oee = ''.join(f'<div class="meter" style="grid-template-columns:104px minmax(0,1fr) 56px;min-height:44px"><span style="color:var(--ink-gray-8)">{l}</span><span style="display:flex;flex-direction:column;gap:6px"><span class="bar"><i style="width:{p}%"></i></span><span class="qs">{n}</span></span><span class="tab r" style="font-weight:500;color:var(--ink-gray-8)">{p}%</span></div>' for l, p, n in (('Availability', 75, 'Ran 2 h 04 min of 2 h 46 min'), ('Performance', 95, '35,360 sachets against 37,200 at rated speed'), ('Quality', 98.6, '500 of 35,360 sachets rejected')))
    ov = strip(('Good output', '1,743 <small>bags</small>', '70% of 2,490 planned'), ('OEE', '70%', 'Target 80%'), ('Rejects', '1.4%', '500 sachets'), ('Run time', '2 h 04 min', 'of 2 h 46 min')) + sect('Good bags per hour', f'<div class="chartbox" style="max-width:460px" style="max-width:460px">{hourly()}</div>') + sect('OEE', f'<div class="divy">{oee}</div>')
    fr = []
    for i, (n, g, s) in enumerate(fillers):
        if g is None: fr.append(dict(cells=[one(n), num('—'), num('—'), num('—'), num('—'), num('—'), f'<span>{bd("In repair", "violet")}</span>'], n=n)); continue
        fr.append(dict(cells=[one(n), num(f'{g:,}'), num(f'{round(g / (124 / 60)):,}'), num(s), num(rejects[i]), num(f'{[142, 138, 145, 140, 143, 139, 141, 144, 0, 140][i]} °C'), f'<span>{bd("Stopped", "red")}</span>'], n=n))
    fl = table('minmax(0,1fr) 120px 120px 72px 80px 104px 104px', ['Filler', ('Good sachets', 'r'), ('Sachets/h', 'r'), ('Stops', 'r'), ('Rejects', 'r'), ('Jaw temp', 'r'), 'State'], fr, 'LF', False, 40)
    dt = table('72px 104px 120px minmax(0,1fr)', ['Start', 'Lost', 'Where', 'Reason'], [dict(cells=[one(t, 'c tab'), one(d, 'c tab'), one(w, 'c'), one(r or 'Needs a reason')], href='Downtime.dc.html', n=f'{t} {w}') for t, d, _, _, w, r, _, _ in KOY_STOPS], 'LS', False, 44)
    mt = table('minmax(0,1fr) 128px 128px', ['Material', ('Used', 'r'), ('Per 1,000 bags', 'r')], [dict(cells=[one(a), num(b), num(c)], n=a) for a, b, c in (('Treated water', '17.7 m³', '10.2 m³'), ('Sachet film 320 mm', '84.9 kg', '48.7 kg'), ('Date-code ribbon', '42 m', '24 m'))], 'LM', False, 44) + (f'<p class="qs" style="margin:0">Posted to ERPNext as one Manufacture entry when the run ends.</p>' if erp else '')
    al = {'post': alert('red', 'alert-c', 'ERPNext didn’t accept the Manufacture entry', '“Job Card JC-0412 is already completed.” The counts are kept. Reopen the Job Card in ERPNext, then retry.', go('Open JC-0412', 'CompanyERPNext.dc.html', 'ext')), 'noerp': alert('gray', 'info', 'ERPNext isn’t linked', 'Counts, OEE and stops work the same, but nothing posts to stock.', go('Link ERPNext', 'CompanyERPNext.dc.html'))}.get(st, '')
    body = al + views('rtab', ('Overview', ov), ('Fillers', fl), ('Stops', dt), ('Materials', mt))
    bdg = {'post': ('Ended, not posted', 'red')}.get(st, ('Stopped by trip', 'red'))
    pnl = meta([('Status', bd(*bdg)), ('Product', 'Pure water · 50 cl sachet'), ('Pack', 'Bag of 20, 10 L'), *([('Work order', link('WO-0412', 'CompanyERPNext.dc.html'))] if erp else [('Started by', 'Musa A., by hand')]), ('Shift', 'Morning, 06:00 to 14:00'), ('Started', '22 Nov · 06:00'), ('Fillers', 'F1 to F10, F9 out'), ('Trip', link('TRIP-0007', 'Trip.dc.html'))],
               ('Crew', '<div class="divy">' + ''.join(f'<div class="cw">{person(INI[n], n)}<span class="qs">{r}</span></div>' for n, r in (('Musa A.', 'Supervisor'), ('Kemi E.', 'F1 to F5'), ('Sani I.', 'F6 to F10'), ('Grace O.', 'Quality'))) + '</div>'))
    prim = act('Retry posting', 'retryrun', 'solid') if st == 'post' else act('End run', 'endrun', 'solid')
    o = f'<i data-open="{open_}" hidden></i>' if open_ else ''
    write(name, record('RUN-0412', 'Runs.dc.html', K_(('Production runs', 'Runs.dc.html'), ('RUN-0412', None)), '', (go('Work order', 'CompanyERPNext.dc.html', 'ext', 'ghost') if erp else '') + MORE('run') + prim, body + o, pnl, tabs('rtab', 'Overview', ('Fillers', 10), ('Stops', 3), 'Materials'), width=900))
KOY_STOPS = [s for s in D.STOPS if s[3] == 'Koyo 1' and s[0] >= '06:00']
run('RunDetail.dc.html'); run('RunPostFailed.dc.html', 'post'); run('RunNoERPNext.dc.html', 'noerp'); run('RunEndConfirm.dc.html', open_='endrun')

# ================================================================= Shift handover
def handover(name, st='draft'):
    ro = st in ('sub', 'acc')
    nx = [('TRIP-0007 is still open', 'Lead interlock at 08:14, 2 of 7 steps done', ('Tripped', 'red'), 'octagon', 'Trip.dc.html'), ('3 stops have no reason', '07:40 all fillers, 05:32 F7, 01:18 F3', ('Needs a reason', 'amber'), 'clock', 'Downtime.dc.html'), ('Antiscalant 22 h, diesel 41 h', 'MR-0193 raised for antiscalant', ('Low', 'amber'), 'droplet', 'Resources.dc.html')]
    op = '<div class="list">' + ''.join(f'<div class="lr" style="grid-template-columns:20px minmax(0,1fr) 120px;min-height:56px" onclick="location.href=\'{h}\'"><span style="display:flex;color:var(--ink-gray-6)">{ic(i)}</span>{two(a, b)}<span style="justify-self:end">{bd(*c)}</span></div>' for a, b, c, i, h in nx) + '</div>'
    it = [('Finish TRIP-0007: second sample, cause, key reset', 'Bola N.', 'Before restart'), ('Backwash carbon filter, ΔP at 1.3 bar', 'Ibrahim K.', 'Today 16:00'), ('Collect antiscalant from store (MR-0193)', 'Funmi T.', 'Today 15:00'), ('Put F9 back after the jaw heater swap, run 40 test sachets', 'Ibrahim K.', 'Today 10:00')]
    ns = table('minmax(0,1fr) 140px 120px', ['For the next shift', 'Who', 'By'], [dict(cells=[one(a), who(w), one(d, 'c tab')], menu='item', n=a) for a, w, d in it], 'HO', False, 44, None if ro else 'item')
    txt = 'Lead spike started after the grid dropped at 07:40 and the borehole pump restarted. Suspect sediment from T1. The T4 batch from 07:55 to 08:14 is in T5; do not release it.'
    nt = f'<p class="p">{txt}</p>' if ro else f'<div class="stk">{field("Safety and quality", f"<span class={chr(39)}in out ta{chr(39)} data-area><span class=grow>{txt}</span></span>", hint="Shown first to the incoming supervisor.")}{field("Anything else", "<span class=" + chr(39) + "in out ta muted" + chr(39) + " data-area><span class=grow>Optional</span></span>")}</div>'
    ck_ = [('Lead grab sample every 2 hours', '06:30 and 08:30, Grace O.', 1), ('Filler seal and date-code check', '07:05, Kemi E.', 1), ('Diesel dip reading logged', '13:40, Funmi T.' if st != 'draft' else 'Due by 14:00', ro or st == 'block'), ('Filling hall cleaned', '13:50, Sani I.' if ro else 'Due by 14:00', ro)]
    ch = '<div class="divy">' + ''.join(f'<label class="chk"><span class="cb{" on" if d else ""}"{" data-ro" if ro else ""}></span><span>{a}</span><span class="qs tab">{b}</span></label>' for a, b, d in ck_) + '</div>'
    dn = sum(bool(x[2]) for x in ck_)
    fig = strip(('Good output', '1,743 <small>bags</small>', '70% of plan'), ('Downtime', '45 min', '32 min still running'), ('Alarms', '4', '1 not acknowledged'), ('Rejects', '1.4%', '500 sachets')) if not ro else strip(('Good output', '4,910 <small>bags</small>', '68% of plan'), ('Downtime', '1 h 31 min', '1 h 18 min from the trip'), ('Alarms', '6', 'All acknowledged'), ('Rejects', '1.5%', '1,480 sachets'))
    al = {'sub': alert('amber', 'clock', 'Waiting for Bola N. to accept', 'Submitted by Musa A. at 13:58. The morning shift closes when Bola accepts.', act('Remind', 'remind')), 'acc': alert('green', 'check-c', 'Accepted by Bola N. at 14:06', '“T5 nearly full, starting the recycle pump.” The morning shift is closed.'), 'block': alert('red', 'lock', 'The morning shift can’t close yet', 'It is 14:12 and nothing has been submitted, so Bola N. can’t start the afternoon run.')}.get(st, '')
    body = al + sect('This shift', fig, '', 'Final' if ro else 'Updates until you submit') + (sect('Still open', op) if not ro else '') + sect('Handed over', ns, btn('Add item', 'plus') if not ro else '', 'Each item becomes a ToDo') + sect('Notes', nt) + sect('Shift checks', ch, f'<span class="qs">{dn} of 4 done</span>')
    b_ = {'draft': ('Draft', 'gray'), 'sub': ('Submitted', 'amber'), 'acc': ('Accepted', 'green'), 'block': ('Overdue', 'amber')}[st]
    pnl = meta([('State', bd(*b_)), ('Shift', 'Morning, 06:00 to 14:00'), ('Date', 'Sun 22 Nov 2026'), ('Outgoing', 'Musa A.'), ('Incoming', 'Bola N.'), ('Run', link('RUN-0412', 'RunDetail.dc.html'))],
               ('Crew', '<div class="divy">' + ''.join(f'<div class="cw">{person(INI[n], n)}<span class="qs tab"{" style=color:var(--ink-red-7)" if t == "Absent" else ""}>{t}</span></div>' for n, t in (('Kemi E.', '06:02'), ('Sani I.', '05:58'), ('Grace O.', '06:00'), ('Ibrahim K.', '06:10'), ('Ade O.', '06:01'), ('Funmi T.', '07:30'), ('Yusuf B.', 'Absent'))) + '</div>'),
               ('Last handover', f'<p class="ps">Ibrahim K. to Musa A., 06:04. F9 jaw heater was failing and was swapped at 05:32.</p>'))
    acts = go('All handovers', 'HandoverHistory.dc.html', 'history', 'ghost') + ('' if ro else ('<span class="qs">Saved 08:44</span>' if st == 'draft' else '') + act('Submit handover', 'submit', 'solid'))
    write(name, record('Shift handover', 'Handover.dc.html', K_(('Shift handover', 'HandoverHistory.dc.html'), ('Morning to afternoon', None)), '', acts, body, pnl, width=800))
handover('Handover.dc.html'); handover('HandoverSubmitted.dc.html', 'sub'); handover('HandoverAccepted.dc.html', 'acc'); handover('HandoverBlocked.dc.html', 'block')
