"""List pages. Each function draws both the plant list (scope='plant', Koyo 1) and the company list (scope='company'),
from the same rows, columns, filters and row actions; the company list only adds the Plant column and filter."""
from ui import *
import data as D

def scoped(scope, rows, col):  return rows if scope == 'company' else [r for r in rows if r[col] == 'Koyo 1']
def crumbs(scope, name):       return ((name, None),) if scope == 'company' else (*KC, (name, None))
def pcol(scope, p):            return [one(p, 'c')] if scope == 'company' else []
def phead(scope):              return ['Plant'] if scope == 'company' else []
def pf(scope):                 return [fsel('Plant', PLANT_OPTS)] if scope == 'company' else []
def pw(scope, w='112px '):     return w if scope == 'company' else ''
badge = lambda s: f'<span>{bd(s, D.STATUS.get(s, "gray"))}</span>'
EXPORT = btn('Export', 'download', 'ghost')
AREAS = ['All areas', 'Pretreatment', 'Polishing', 'Verification', 'Filling', 'Utilities']
PRIO = fsel('Priority', ['All priorities', 'P1', 'P2', 'P3'])

# ================================================================= Alarms
def alarm_rows(rows, scope, tab, h=''):
    out = []
    for a in rows:
        i, p, t, src, v, lim, pl, st, by, at, age, href = a[:12]
        why = a[12] if len(a) > 12 else ''
        last = [who(by)] if tab != 'Active' else [who(by) if by else '<span class="qs">Nobody yet</span>']
        out.append(dict(cells=[f'<span>{prio(p)}</span>', two(t, src + (f' · {why}' if why else ''), 'b' if st in ('Unacknowledged', 'Escalated') else ''), *pcol(scope, pl), num(v, lim), badge(st), *last, num(at, age)],
                        tab=tab, href=href, menu={'Active': 'alarm', 'Shelved': 'shelved', 'History': 'alarmold'}[tab], x=f'P{p} {st}'))
    return out
def alarms(name, scope='plant', on='Active', note='', active=None, rows=None, count=None, override=None):
    act = scoped(scope, D.ALARMS, 6) if active is None else active
    sh, hi = scoped(scope, D.SHELVED, 6), scoped(scope, D.HISTORY, 6)
    un = sum(a[7] in ('Unacknowledged', 'Escalated', 'Cleared') for a in act)
    tb = ['Active', 'Shelved', 'History']
    all_ = alarm_rows(act, scope, 'Active') + alarm_rows(sh, scope, 'Shelved') + alarm_rows(hi, scope, 'History')
    cols = f'44px minmax(0,1.5fr) {pw(scope)}104px 128px 124px 116px'
    heads = ['', 'Alarm', *phead(scope), ('Value', 'r'), 'State', 'Acknowledged by', ('Raised', 'r')]
    cnt = count or f'{un} not acknowledged'
    b = bar(tabbtn(('Active', len(act)), ('Shelved', len(sh)), 'History', on=tb.index(on), group='tab', attrs=' data-list="L"'),
            [*pf(scope), fsel('Area', AREAS) if scope == 'plant' else '', PRIO], 'Search', cnt)
    body = override if override is not None else table(cols, heads, all_, 'L', True, 56, 'alarm', none='bell|No alarms match|Try another word or clear the filters.')
    acts = pick('alarms', ('Acknowledge', 'check'), ('Shelve', 'bell-off')) + EXPORT
    live = LIVE if scope == 'plant' else ''
    list_page(name, 'Alarms', 'CoAlarms.dc.html' if scope == 'company' else 'Alarms.dc.html', crumbs(scope, 'Alarms'), live + acts, note + b + body, scope,
              **({'counts': {'Interlock trips': '1', 'Quality holds': '1', 'Downtime': '3'}} if active == [] else {}))

alarms('Alarms.dc.html')
alarms('CoAlarms.dc.html', 'company')
alarms('AlarmsShelved.dc.html', on='Shelved')
alarms('AlarmsHistory.dc.html', on='History')
K = D.KOYO(D.ALARMS, 6)
def swap(rows, id_, state, by=None): return [tuple(list(r[:7]) + [state, r[8] if by is None else by] + list(r[9:])) if r[0] == id_ else r for r in rows]
alarms('AlarmsCleared.dc.html', note=alert('amber', 'bell', 'AT-401 lead trip cleared at 08:41, but nobody has acknowledged it', 'It stays here and keeps escalating until someone does.', btn('Acknowledge')), active=swap(K, 'ALM-2291', 'Cleared', ''))
alarms('AlarmsEscalated.dc.html', note=alert('red', 'siren', 'T4 failed verification went up to Tunde B.', 'Its response time is 15 min. Musa A. was told at 08:41 and Tunde B. at 08:46, both on WhatsApp.', go('Open alarm', 'AlarmDetail.dc.html')), active=swap(K, 'ALM-2294', 'Escalated'))
alarms('AlarmsFlood.dc.html', note=alert('red', 'alert-t', '23 alarms in 10 minutes', '19 follow from the 08:14 trip, so they are held under it. The 4 that need action are listed here.', go('See the 19 held', 'Trip.dc.html')), count='<b style="font-weight:500;color:var(--ink-red-7)">23 in 10 min</b> · 1 not acknowledged')
alarms('AlarmsNone.dc.html', active=[], count='Last one cleared at 10:05', override=empty('bell', 'No active alarms at Koyo 1', 'DP-102 carbon filter ΔP high was the last. It cleared at 10:05 and Ibrahim K. acknowledged it.', go('Open history', 'AlarmsHistory.dc.html')))
# company list, shown as the example of every list's loading, empty, no match and failed state
sk = lambda w: f'<span class="sk" style="width:{w}"></span>'
skel = '<div class="list" aria-busy="true"><div class="lh" style="grid-template-columns:44px minmax(0,1.5fr) 112px 104px 128px 124px 116px 24px"><span></span><span>Alarm</span><span>Plant</span><span class="r">Value</span><span>State</span><span>Acknowledged by</span><span class="r">Raised</span><span></span></div>' + ''.join(
    f'<div class="lr" style="grid-template-columns:44px minmax(0,1.5fr) 112px 104px 128px 124px 116px 24px;min-height:56px;cursor:default">{sk("26px")}<span class="c">{sk(f"{a}%")}<span class="sk" style="width:{b}%;margin-top:8px"></span></span>{sk("64px")}<span class="r" style="display:flex">{sk("56px")}</span>{sk("92px")}{sk("72px")}<span class="r" style="display:flex">{sk("44px")}</span><span></span></div>' for a, b in ((52, 34), (44, 30), (60, 26), (38, 32), (50, 24), (46, 36), (56, 28), (42, 30))) + '</div>'
def colist(name, override, count, active=None, q=None):
    alarms(name, 'company', count=count, override=override, active=active)
    if q:
        p = RAW + name; h = open(p).read()
        h = h.replace('<span class="grow">Search</span>', f'<span class="grow" data-val>{q}</span>', 1); open(p, 'w').write(h)
colist('ListLoading.dc.html', skel, 'Loading')
colist('ListEmpty.dc.html', empty('bell', 'No active alarms in any plant', 'All 6 plants are reporting. The last alarm closed at 11:30.', go('Open history', 'AlarmsHistory.dc.html')), '', active=[])
colist('ListNoResults.dc.html', empty('search', 'No alarms match “XV-9”', 'Try the tag without the number, or search History.', '<button type="button" class="btn" data-clearq>Clear search</button>'), '0 of 11', q='XV-9')
colist('ListFailed.dc.html', empty('alert-c', 'Could not load alarms', 'The server did not answer (502). Plants keep raising and sending alarms meanwhile.', '<button type="button" class="btn solid" data-retry>Try again</button>'), '')

# ================================================================= Interlock trips
def trips(name, scope):
    r = scoped(scope, D.TRIPS, 3); il = scoped(scope, D.INTERLOCKS, 4)
    rows = [dict(cells=[two(i, f'{a} · {b}'), *pcol(scope, p), one(w, 'c tab'), badge(s), num(d), one(c, 'c'), one(h_ or '—', 'c qs')], href=h, tab=s, n=i) for i, a, b, p, w, s, d, c, h_, h in r]
    ir = [dict(cells=[two(n, t), *pcol(scope, p), one(at, 'c tab'), one(rs, 'c'), num(c), badge(st)], n=n) for n, t, at, rs, p, c, st in il]
    t = table(f'minmax(0,1.6fr) {pw(scope)}120px 88px 104px minmax(0,1.1fr) 88px', ['Trip and interlock', *phead(scope), 'Tripped', 'State', ('Stopped for', 'r'), 'Cause or step', 'Quality hold'], rows, 'L', False, 56,
              foot=more(len(rows), 23) if scope == 'company' else '', none='octagon|No trips match|Try another word or clear the filters.')
    i = table(f'minmax(0,1.4fr) {pw(scope)}minmax(0,.9fr) minmax(0,1.4fr) 104px 96px', ['Interlock', *phead(scope), 'Trips at', 'Reset', ('This year', 'r'), 'State'], ir, 'LI', False, 56, none='octagon|No interlocks match|Try another word or clear the filters.')
    fl = lambda id_, *o: bar(tabbtn('Trips', ('Interlocks', len(il)), group='view', on=0), [*pf(scope), *o], 'Search', '', '')
    b = views('view', ('Trips', bar(tabbtn('Trips', ('Interlocks', len(il)), group='view'), [*pf(scope), fsel('State', ['Open and closed', 'Open', 'Closed'])], 'Search', f'1 open · {"58" if scope == "company" else "41"} min median stop') + t),
              ('Interlocks', bar(tabbtn('Trips', ('Interlocks', len(il)), group='view', on=0), [*pf(scope)], 'Search', 'Wired in the PLC, read only here') + i))
    list_page(name, 'Interlock trips', name, crumbs(scope, 'Interlock trips'), EXPORT, b, scope)
trips('TripList.dc.html', 'plant'); trips('CoTrips.dc.html', 'company')

# ================================================================= Quality holds
def holds(name, scope):
    r = scoped(scope, D.HOLDS, 3)
    rows = [dict(cells=[two(i, f'{why} · {l}'), *pcol(scope, p), num(q, m), one(w, 'c tab'), badge(s), one(o, 'c')], href=h, tab=s, n=i) for i, why, l, p, q, m, w, s, o, h in r]
    no = sum(x[7] == 'Open' for x in r)
    t = table(f'minmax(0,1.3fr) {pw(scope)}180px 132px 88px minmax(0,1.3fr)', ['Hold', *phead(scope), ('Held', 'r'), 'Opened', 'State', 'Outcome'], rows, 'L', False, 56,
              foot=more(len(rows), 34 if scope == 'company' else 19), none='shield|No holds match|Try another word or clear the filters.')
    b = bar(tabbtn(('Open', no, 'Open'), ('All', '', ''), on=1, group='tab', attrs=' data-list="L"'), [*pf(scope), fsel('Opened by', ['Any source', 'Trip', 'Routine check', 'Alarm rule', 'By hand'], {'Trip': 'TRIP'})], 'Search', f'{no} open')
    list_page(name, 'Quality holds', name, crumbs(scope, 'Quality holds'), EXPORT + solid('Hold product', 'plus'), b + t, scope)
holds('HoldList.dc.html', 'plant'); holds('CoHolds.dc.html', 'company')

# ================================================================= Production runs and work orders
f_ = lambda v: f'{v:,}' if isinstance(v, int) else str(v)
def prog(d, p, u):
    pc = round(d / p * 100)
    return f'<span class="pg"><span class="tab"><span>{f_(d)} <span class="qs">of {f_(p)} {u}</span></span><span class="qs">{pc}%</span></span><span class="bar"><i style="width:{pc}%"></i></span></span>'
def run_view(scope):
    r = scoped(scope, D.RUNS, 3)
    rows = [dict(cells=[two(p, f'{i} · {o}'), *pcol(scope, pl), two(sh, t), prog(g, pn, u), num(rj), num(oe), badge(s)], href=h, tab=s, n=f'{i} · {p}', mm=o) for i, p, o, pl, sh, t, g, pn, u, rj, oe, s, h in r]
    return table(f'minmax(0,1.3fr) {pw(scope)}136px minmax(0,1.2fr) 72px 64px 128px', ['Product and run', *phead(scope), 'Shift', 'Good output', ('Rejects', 'r'), ('OEE', 'r'), 'Status'], rows, 'L', False, 56, none='play|No runs match|Try another word or clear the filters.')
def order_view(scope):
    r = scoped(scope, D.ORDERS, 3)
    rows = [dict(cells=[two(p, f'{o} · {it}'), *pcol(scope, pl), prog(d, pn, u), one(due, 'c'), badge(s)], href=h, tab=s, n=f'{o} · {p}') for o, p, it, pl, d, pn, u, due, s, h in r]
    return table(f'minmax(0,1.3fr) {pw(scope)}minmax(0,1.4fr) 104px 136px', ['Item and work order', *phead(scope), 'Done', 'Due', 'Status'], rows, 'LO', False, 56, none='play|No work orders match|Try another word or clear the filters.')
def production(name, scope, extra=''):
    c = scope == 'company'
    tb = lambda: tabbtn('Runs', 'Work orders', group='view', on=1 if c else 0)
    st = fsel('Status', ['Any status', 'Running', 'Stopped by trip', 'Completed'])
    so = fsel('Status', ['Any status', 'In process', 'Not started', 'Stopped by trip', 'Overdue'])
    v = views('view', ('Runs', bar(tb(), [*pf(scope), *([fsel('Shift', ['All shifts', 'Morning', 'Afternoon', 'Night'])] if not c else []), st], 'Search', '81% of plan today' if c else '84% of plan this week') + run_view(scope)),
              ('Work orders', bar(tb(), [*pf(scope), so], 'Search', 'From ERPNext' if scope == 'company' else 'From ERPNext, 1 min ago') + order_view(scope)))
    t = 'Production' if c else 'Production runs'
    list_page(name, t, name, crumbs(scope, t), EXPORT + (go('Open in ERPNext', 'CompanyERPNext.dc.html', 'ext') if c else solid('Start run', 'plus')), v + extra, 'plant' if extra else scope)
production('Runs.dc.html', 'plant'); production('RunStart.dc.html', 'plant', '<i data-open="runstart" hidden></i>'); production('CoProduction.dc.html', 'company')

# ================================================================= Downtime
TN = 526
def lane(name, parts):
    col = {'run': 'var(--surface-green-3)', 'stop': 'var(--surface-red-6)', 'unc': 'var(--surface-amber-5)', 'plan': 'var(--surface-violet-3)', 'off': 'var(--surface-gray-3)'}
    s = ''.join(f'<i style="left:{a / TN * 100:.2f}%;width:{max((b - a) / TN * 100, .4):.2f}%;background:{col[k]}"></i>' for a, b, k in parts)
    return f'<div class="lane"><span>{name}</span><span class="tk">{s}</span></div>'
def m_(h, m): return h * 60 + m
def timeline(scope):
    if scope == 'plant':
        st = {'F2': [(400, 404, 'stop')], 'F3': [(78, 83, 'unc')], 'F4': [(441, 447, 'stop')], 'F7': [(332, 334, 'unc')], 'F9': [(130, 144, 'stop'), (332, TN, 'plan')]}
        ln = ''.join(lane(f'F{i}', [(0, TN, 'run'), *st.get(f'F{i}', []), *([(460, 463, 'unc'), (494, TN, 'stop')] if i != 9 else [])]) for i in range(1, 11))
    else:
        L = {'Koyo 1': [(460, 463, 'unc'), (494, TN, 'stop')], 'Plant B': [(310, 317, 'stop')], 'Plant D': [(334, TN, 'off')], 'Oil mill': [(461, TN, 'stop')], 'Rice mill': [(415, 419, 'unc'), (425, 434, 'stop')], 'Poultry farm': [(372, 377, 'stop')]}
        ln = ''.join(lane(p, [(0, TN, 'run'), *x]) for p, x in L.items())
    tk = ''.join(f'<span style="left:{m / TN * 100:.2f}%{"" if m == 0 else ";transform:translateX(-50%)"}">{m // 60:02d}:00</span>' for m in range(0, 481, 60)) 
    lg = ''.join(f'<span><i style="background:{c}"></i>{l}</span>' for l, c in (('Running', 'var(--surface-green-3)'), ('Stopped', 'var(--surface-red-6)'), ('Needs a reason', 'var(--surface-amber-5)'), ('Planned', 'var(--surface-violet-3)'), *([('No data', 'var(--surface-gray-3)')] if scope == 'company' else [])))
    return f'<div class="lanes{" wide" if scope == "company" else ""}">{ln}<div class="lane ax"><span></span><span class="tk">{tk}</span></div></div><div class="lg">{lg}</div>'
def reasons(scope):
    p = [('Motor overload', 65), ('Quality hold · interlock', 32), ('Seal temperature low', 14), ('Needs a reason', 14), ('Screen blinding', 9), ('Power dip', 7), ('Film change or splice', 6), ('Egg grader jam', 5), ('Jaw jam', 4)] if scope == 'company' else [('Quality hold · interlock', 108), ('Film change or splice', 72), ('Jaw jam', 58), ('Power dip or changeover', 46), ('Waiting for treated water', 31), ('Seal temperature low', 22), ('Needs a reason', 14)]
    mx, tot, cum, o = p[0][1], sum(v for _, v in p), 0, []
    for l, v in p:
        cum += v
        o.append(dict(cells=[one(l), f'<span class="bar lg"><i{" class=a" if l == "Needs a reason" else ""} style="width:{v / mx * 100:.0f}%"></i></span>', num(f'{v // 60} h {v % 60:02d} min' if v >= 60 else f'{v} min'), num(f'{round(cum / tot * 100)}%')], n=l))
    return table('220px minmax(0,1fr) 96px 88px', ['Reason', '', ('Lost', 'r'), ('Running total', 'r')], o, 'LR', False, 40)
def reason_pick(r, i): return f'<span class="in amber" data-k="reason" data-i="{i}" data-o="{E_("Pick a reason|Power dip|Generator changeover|Jaw jam|Film change or splice|Seal temperature low|Waiting for treated water|Waiting for film|No operator")}"><span class="grow">{r or "Pick a reason"}</span>{ic("chev-d", "i s35")}</span>'
def downtime(name, scope='plant', note='', given=(), out=None):
    r = scoped(scope, D.STOPS, 3); rows = []; need = 0
    for i, (t, d, run, p, w, why, ty, by) in enumerate(r):
        g = why or ('Power dip' if t in given else '')
        need += not g
        rows.append(dict(cells=[one(t, 'c tab'), f'<span class="c tab">{d}{" <span class=qs>so far</span>" if run else ""}</span>', *pcol(scope, p), one(w, 'c'), (one(g) if g else f'<span class="c" style="overflow:visible">{reason_pick("", i)}</span>'), badge(ty), who(by) if by in INI else one(by, 'c qs')],
                         tab=ty + ('' if g else ' Needs a reason'), menu='stop', n=f'{t} · {w}', x='' if g else 'needs a reason', href='Trip.dc.html' if by == 'TRIP-0007' else ''))
    c = scope == 'company'
    tl = f'<b style="font-weight:500;color:var(--ink-amber-8)">{need} need a reason</b>' if need else 'All have a reason'
    stops = table(f'64px 128px {pw(scope)}120px minmax(0,1.4fr) 104px 128px', ['Start', 'Lost', *phead(scope), 'Where', 'Reason', 'Type', 'Logged by'], rows, 'L', False, 44, 'stop', none='clock|No stops match|Try another word or clear the filters.')
    tb = lambda: tabbtn('Stops', 'Timeline', 'Reasons', group='view')
    v = views('view', ('Stops', bar(tb(), [*pf(scope), fsel('Show', ['All stops', 'Needs a reason', 'Unplanned', 'Planned'])], 'Search', f'{"2 h 36 min" if c else "1 h 06 min"} unplanned today · {tl}') + stops),
              ('Timeline', bar(tb(), [], 'Search', 'Today, 00:00 to 08:46').split('<span class="in muted"')[0] + '</div>' + timeline(scope)),
              ('Reasons', bar(tb(), [fsel('Period', ['Today', 'This week', 'This month'])] if c else [fsel('Period', ['This week', 'Today', 'This month'])], 'Search', 'Unplanned time lost').split('<span class="in muted"')[0] + '</div>' + reasons(scope)))
    counts = {'counts': {'Alarms': '4', 'Interlock trips': '1', 'Quality holds': '1', 'Downtime': str(need) if need else ''}} if not c else {}
    list_page(name, 'Downtime', 'CoDowntime.dc.html' if c else 'Downtime.dc.html', crumbs(scope, 'Downtime'), EXPORT + solid('Log downtime', 'plus'), note + v, scope, **counts)
downtime('Downtime.dc.html'); downtime('CoDowntime.dc.html', 'company')
downtime('DowntimeSaved.dc.html', given=('07:40',))
downtime('DowntimeAllGiven.dc.html', given=('07:40', '05:32', '01:18'))

# ================================================================= Maintenance
def jobs(rows, tab): return [dict(cells=[two(t, i), one(p, 'c'), one(k, 'c'), who(w), one(d, 'c tab'), badge(s)], tab=tab, menu='job', n=t, x=s) for t, i, p, k, w, d, s in rows]
MT = lambda: tabbtn(('Open', len(D.JOBS)), 'Done', 'Preventive', group='view')
JC, JH = 'minmax(0,1.5fr) 112px 104px 136px 108px 136px', ['Job', 'Plant', 'Kind', 'Assigned to', 'Due', 'State']
JF = lambda: [fsel('Plant', PLANT_OPTS), fsel('Kind', ['All kinds', 'Breakdown', 'Planned', 'Preventive', 'Condition'])]
pv = [dict(cells=[one(a), one(p, 'c'), one(e, 'c'), num(d)], n=a) for a, p, e, d in D.PREVENTIVE]
list_page('CoMaint.dc.html', 'Maintenance', 'CoMaint.dc.html', (('Maintenance', None),), EXPORT + solid('New job', 'plus'), views('view',
    ('Open', bar(MT(), JF(), 'Search', '2 breakdowns · 1 overdue') + table(JC, JH, jobs(D.JOBS, 'Open'), 'L', False, 56, 'job', none='wrench|No jobs match|Try another word or clear the filters.')),
    ('Done', bar(MT(), JF(), 'Search', '1 h 40 min mean time to repair') + table(JC, JH, jobs(D.JOBS_DONE, 'Done'), 'LD', False, 56, none='wrench|No jobs match|Try another word or clear the filters.')),
    ('Preventive', bar(MT(), [fsel('Plant', PLANT_OPTS)], 'Search', 'Jobs open by themselves when due') + table('minmax(0,1.5fr) 160px 200px 120px', ['Task', 'Plant', 'Interval', ('Next due in', 'r')], pv, 'LP', False, 44, none='wrench|Nothing matches|Try another word or clear the filters.'))), 'company')

# ================================================================= Reports
RH = {'Shift production summary': 'CoProduction.dc.html', 'OEE by plant and machine': 'Dashboard.dc.html', 'Downtime by reason': 'CoDowntime.dc.html', 'Alarms and trips': 'CoAlarms.dc.html', 'Quality holds and releases': 'CoHolds.dc.html', 'Resource use per unit': 'Resources.dc.html', 'Flock and lay rate': 'PoultryFarm.dc.html', 'Yield and recovery': 'RiceMill.dc.html'}
reps = [('Shift production summary', 'Output, plan, OEE, stops and rejects per plant and shift', 'Every shift end', 'WhatsApp', 'All plants'), ('OEE by plant and machine', 'Availability, performance and quality by day', 'Monday 07:00', 'Email', 'All plants'),
        ('Downtime by reason', 'Minutes lost by reason, machine and plant', '', '', 'All plants'), ('Alarms and trips', 'Standing alarms, floods, time to acknowledge and restart', 'Monday 07:00', 'Email', 'All plants'),
        ('Quality holds and releases', 'Held, released, reworked and scrapped, with sign-offs', 'Monthly, 1st', 'Email', 'All plants'), ('Resource use per unit', 'Water per bag, diesel per 1,000 bags, kWh per tonne', '', '', 'All plants'),
        ('Flock and lay rate', 'Birds, mortality, lay rate, feed and water per bird', 'Daily 18:00', 'WhatsApp', 'Poultry farm'), ('Yield and recovery', 'Head rice, broken, oil yield and refining loss', '', '', 'Rice mill, Oil mill')]
rr = [dict(cells=[two(t, d), one(p, 'c'), one(s or 'Not scheduled', 'c' if s else 'c qs'), one(v or '—', 'c qs')], href=RH[t], menu='report', n=t) for t, d, s, v, p in reps]
list_page('CoReports.dc.html', 'Reports', 'CoReports.dc.html', (('Reports', None),), solid('New report', 'plus'), bar('', [fsel('Plant', PLANT_OPTS, {'Koyo 1': 'All plants|Koyo', 'Plant B': 'All plants', 'Plant D': 'All plants', 'Oil mill': 'All plants|Oil', 'Rice mill': 'All plants|Rice', 'Poultry farm': 'All plants|Poultry'}), fsel('Schedule', ['Any schedule', 'Scheduled', 'Not scheduled'], {'Scheduled': '!Not scheduled'})], 'Search', '8 reports') + table('minmax(0,2fr) 160px 160px 104px', ['Report', 'Plants', 'Sent', 'By'], rr, 'L', False, 56, 'report', none='bars|No reports match|Try another word or clear the filters.'), 'company')

# ================================================================= Past handovers
hos = [('22 Nov · 14:00', 'Morning to afternoon', 'Musa A.', 'Bola N.', 'Draft', '', 'Handover.dc.html'), ('22 Nov · 06:00', 'Night to morning', 'Ibrahim K.', 'Musa A.', 'Signed', '06:04', ''), ('21 Nov · 22:00', 'Afternoon to night', 'Bola N.', 'Ibrahim K.', 'Signed', '22:06', ''), ('21 Nov · 14:00', 'Morning to afternoon', 'Musa A.', 'Bola N.', 'Signed', '14:02', ''),
       ('21 Nov · 06:00', 'Night to morning', 'Ibrahim K.', 'Musa A.', 'Signed', '06:11', ''), ('20 Nov · 22:00', 'Afternoon to night', 'Bola N.', 'Ibrahim K.', 'Signed', '22:03', ''), ('20 Nov · 14:00', 'Morning to afternoon', 'Musa A.', 'Bola N.', 'Signed', '14:09', ''), ('20 Nov · 06:00', 'Night to morning', 'Ibrahim K.', 'Musa A.', 'Signed late', '06:41', ''),
       ('19 Nov · 22:00', 'Afternoon to night', 'Bola N.', 'Ibrahim K.', 'Signed', '22:05', ''), ('19 Nov · 14:00', 'Morning to afternoon', 'Musa A.', 'Bola N.', 'Signed', '14:01', ''), ('19 Nov · 06:00', 'Night to morning', 'Ibrahim K.', 'Musa A.', 'Signed', '06:07', '')]
hr = [dict(cells=[one(t, 'c tab'), one(s), who(a), who(b), f'<span>{bd(st, {"Signed late": "amber"}.get(st, "gray"))}</span>', num(at or '—')], href=h, n=f'{s}, {t}') for t, s, a, b, st, at, h in hos]
list_page('HandoverHistory.dc.html', 'All handovers', 'HandoverHistory.dc.html', (*KC, ('Shift handover', 'Handover.dc.html'), ('All handovers', None)), EXPORT,
          bar('', [fsel('Shift', ['All shifts', 'Night to morning', 'Morning to afternoon', 'Afternoon to night']), fsel('State', ['Any state', 'Draft', 'Signed', 'Signed late'])], 'Search', '10 of 10 signed, 1 late') + table('132px minmax(0,1fr) 160px 160px 112px 80px', ['Shift change', 'Handover', 'From', 'To', 'State', ('Signed', 'r')], hr, 'L', False, 44, none='clipboard|No handovers match|Try another word or clear the filters.'))
