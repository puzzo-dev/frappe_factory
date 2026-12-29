"""The plant pages for the other five plants. A sidebar link opened inside Plant B, Plant D, the oil mill, the rice mill or the
poultry farm shows that plant's own records, in the same list component, with the same sidebar and breadcrumb."""
import json
import data as D
from ff import ic
PL = {'Plant B': ('PB', 'PlantB.dc.html', 'LayoutPlantB.dc.html'), 'Plant D': ('PD', 'PlantD.dc.html', 'LayoutPlantD.dc.html'), 'Oil mill': ('OM', 'OilMill.dc.html', 'LayoutOil.dc.html'), 'Rice mill': ('RM', 'RiceMill.dc.html', 'LayoutRice.dc.html'), 'Poultry farm': ('PF', 'PoultryFarm.dc.html', 'LayoutPoultry.dc.html')}
b = lambda s: f'[{D.STATUS.get(s, {"Online": "green", "Good": "green", "Offline": "gray", "On": "green", "Stale": "amber", "Bad": "red", "Low": "amber", "OK": "green", "Off": "gray", "Draft": "gray", "Accepted": "green", "Live": "green"}.get(s, "gray"))}]{s}'
n = lambda v: f'{v:,}'
def lists(p):
    return {
     'Alarms': ('Alarms', 'minmax(0,1.6fr) 130px 120px 140px 110px', ['Alarm', 'Value', 'Limit', 'State', 'Raised'], [[a[2], a[4], a[5], b(a[7]), a[9]] for a in D.ALARMS if a[6] == p]),
     'TripList': ('Interlock trips', '120px minmax(0,1.4fr) 130px 130px 110px minmax(0,1fr)', ['Trip', 'Interlock', 'Reading', 'Tripped', 'Stopped', 'Cause'], [[t[0], t[1], t[2], t[4], t[6], t[7]] for t in D.TRIPS if t[3] == p]),
     'HoldList': ('Quality holds', '100px minmax(0,1.4fr) minmax(0,1fr) 130px 100px minmax(0,1fr)', ['Hold', 'Why', 'Product', 'Held since', 'Status', 'Now'], [[h[0], h[1], h[4], h[6], b(h[7]), h[8]] for h in D.HOLDS if h[3] == p]),
     'Runs': ('Production runs', 'minmax(0,1.4fr) 110px 130px 170px 80px 80px 110px', ['Product', 'Run', 'Started', 'Good output', 'Rejects', 'OEE', 'Status'], [[r[1], r[0], r[5], f'{n(r[6])} of {n(r[7])} {r[8]}', r[9], r[10], b(r[11])] for r in D.RUNS if r[3] == p]),
     'Downtime': ('Downtime', '90px 90px minmax(0,1fr) minmax(0,1.3fr) 120px 110px', ['Start', 'Lost', 'Where', 'Reason', 'Type', 'Logged by'], [[s[0], s[1], s[4], s[5] or b('Needs a reason'), b(s[6]), s[7]] for s in D.STOPS if s[3] == p])}
U_ = {'Plant B': 'Bottle 75 cl, pack of 12, planned in packs', 'Plant D': 'Sachet 50 cl, bag of 20, planned in bags', 'Oil mill': 'Bottle, jerrycan and kilogram, planned in tonnes', 'Rice mill': 'Kilogram, bag of 50 kg, planned in bags', 'Poultry farm': 'Egg, tray of 30, planned in trays; feed in tonnes'}
R = {  # item, on hand, use, time left, state
 'Plant B': [['Bottles 75 cl', '9,800', '1,900 /h', '5.1 h', 'Low'], ['Caps', '42,000', '1,900 /h', '22 h', 'OK'], ['Antiscalant', '61 L', '1.9 L/h', '32 h', 'Low'], ['Raw water T1', '71%', '7.4 m³/h', '11 h', 'OK']],
 'Plant D': [['Sachet film 320 mm', '18 rolls', 'last known', 'at 05:34', 'Stale'], ['Raw water T1', '62%', 'last known', 'at 05:34', 'Stale'], ['Diesel', '35%', 'last known', 'at 05:34', 'Stale']],
 'Oil mill': [['Soybean seed', '46 t', '2.7 t/h', '17 h', 'OK'], ['Bleaching earth', '120 kg', '14 kg/h', '8.6 h', 'Low'], ['Hexane', '3.1 m³', '0.09 m³/h', '34 h', 'OK'], ['1 L bottles', '16,400', '2,500 /h', '6.6 h', 'Low']],
 'Rice mill': [['Paddy in silos', '59 t', '6.2 t/h', '9.5 h', 'OK'], ['50 kg bags', '1,300', '30 /h', '1.8 days', 'OK'], ['Diesel', '31%', '9.8 L/h', '33 h', 'Low']],
 'Poultry farm': [['Feed in bin FB-1', '1.6 t', '0.23 t/h', '7 h', 'Low'], ['Maize in silo', '21 t', '5 t/day', '4.2 days', 'OK'], ['Egg trays', '830', '330 /day', '2.5 days', 'OK'], ['Vaccine, ND+IB', '12 vials', '4 /week', '3 weeks', 'OK']]}
T_ = {  # tag, name, value, range, quality
 'Plant B': [['AT-201.COND', 'Permeate conductivity', '18 µS/cm', 'under 40'], ['RO-1.REJ', 'Salt rejection', '96.1%', 'over 97'], ['PT-201.FEED', 'Feed pressure', '13.1 bar', '10 to 15'], ['FL-1.RATE', 'Filler rate', '1,900 /h', 'plan 2,000']],
 'Plant D': [['AT401.PV', 'Lead at SP-1', '1.4 µg/L', 'under 5'], ['LT-101.LVL', 'Raw water T1', '62%', 'over 25'], ['FT-201.FLOW', 'Permeate flow', '4.4 m³/h', '4 to 6']],
 'Oil mill': [['EX3.AMPS', 'Expeller 3 current', '0 A', 'under 40'], ['CK1.TEMP', 'Cooker temperature', '105 °C', '100 to 110'], ['DEO.VAC', 'Deodorizer vacuum', '3 mbar', 'under 6'], ['FT-01.RATE', 'Seed feed', '2.7 t/h', 'over 3.5']],
 'Rice mill': [['W2.LOAD', 'Whitener 2 load', '96%', 'under 95'], ['D1.MOIST', 'Dryer outlet moisture', '13.8%', '13 to 14.5'], ['S2.LVL', 'Silo S-2 level', '92%', 'under 90'], ['CS1.REJ', 'Color sorter reject', '1.1%', 'under 2']],
 'Poultry farm': [['H3.TEMP', 'House 3 temperature', '31.8 °C', 'under 30'], ['H3.NH3', 'House 3 ammonia', '14 ppm', 'under 25'], ['FB1.LVL', 'Feed bin 1', '18%', 'over 20'], ['WT1.FLOW', 'Water per bird', '228 ml/day', 'about 2× feed']]}
V = {  # device, protocol, tags, seen, state
 'Plant B': [['ThingsBoard', 'tb.koyo.ng, rule chain', '96', '5 s ago', 'Online'], ['PLC-B1', 'Modbus TCP through ThingsBoard', '64', '5 s ago', 'Online'], ['Filler line 1', 'Modbus TCP through ThingsBoard', '32', '5 s ago', 'Online']],
 'Plant D': [['OpsEdge D1', 'Edge box, v0.4.0', '71', '05:34', 'Offline'], ['PLC-D1', 'Modbus TCP', '48', '05:34', 'Offline'], ['Filler PLCs F1 to F6', 'MQTT', '18', '05:34', 'Offline']],
 'Oil mill': [['OpsEdge O1', 'Edge box, v0.4.2', '88', '2 s ago', 'Online'], ['PLC-O1', 'Modbus TCP', '70', '2 s ago', 'Online'], ['Weighbridge', 'Modbus RTU', '4', '8 s ago', 'Online']],
 'Rice mill': [['OpsEdge R1', 'Edge box, v0.4.1', '61', '2 s ago', 'Online'], ['PLC-R1', 'OPC UA', '52', '2 s ago', 'Online'], ['Color sorter', 'MQTT', '9', '3 s ago', 'Online']],
 'Poultry farm': [['OpsEdge P1', 'Edge box, v0.4.2', '74', '10 s ago', 'Online'], ['House controllers H1 to H4', 'Modbus RTU', '56', '10 s ago', 'Online'], ['Egg counter', 'MQTT', '6', '4 s ago', 'Online']]}
F = {'Plant B': 'T1 raw>P-101>MMF-101>CF-201>HP pump>RO-1>T2 permeate>Bottle filler>Shrink wrapper', 'Plant D': 'T1 raw>P-101>MMF-101>CF-201>RO-1>AT-401>UV-301>T4 verify>F1 to F6', 'Oil mill': 'Seed silo>Cleaner>Cooker>EX-1, EX-2, EX-3>Filter press>Neutralizer>Bleacher>Deodorizer>Bottling',
     'Rice mill': 'Intake pit>Pre-cleaner>Dryer D-1>S-1, S-2>Destoner>Husker H-1>Separator>W-1, W-2>Grader>Color sorter>Bagger B-1', 'Poultry farm': 'Maize silo>Hammer mill>Mixer>Feed bin FB-1>H1 to H4>Egg grader>Packer>Cold room'}
S_ = {'Plant B': ('Chidi O.', 'Ngozi E.', 'ThingsBoard'), 'Plant D': ('Kunle A.', 'Peter I.', "On the plant's own box"), 'Oil mill': ('Femi A.', 'Ruth K.', 'On the ERPNext site, with an edge box'), 'Rice mill': ('Sule M.', 'Halima S.', "On the plant's own box, with ERPNext"), 'Poultry farm': ('Amaka F.', 'John U.', "On the plant's own box")}
def views(p):
    v = lists(p); a, c, conn = S_[p]; f = F[p].split('>')
    v['Resources'] = ('Resources', 'minmax(0,1.4fr) 130px 130px 130px 100px', ['Item', 'On hand', 'Use', 'Time left', 'Status'], [r[:4] + [b(r[4])] for r in R[p]])
    q = 'Stale' if p == 'Plant D' else 'Good'
    v['Trends'] = ('Trends', '140px minmax(0,1.4fr) 130px 150px 100px', ['Tag', 'Name', 'Now', 'Normal', 'Quality'], [t + [b(q)] for t in T_[p]])
    v['Handover'] = ('Shift handover', '130px 120px minmax(0,1fr) minmax(0,1fr) 110px', ['Shift', 'Date', 'From', 'To', 'Status'], [['Morning', '22 Nov', a, c, b('Draft')], ['Night', '21 Nov', c, a, b('Accepted')], ['Afternoon', '21 Nov', a, c, b('Accepted')]])
    v['Devices'] = ('Devices and tags', 'minmax(0,1.2fr) minmax(0,1.4fr) 80px 120px 100px', ['Device', 'Connection', 'Tags', 'Last data', 'Status'], [d[:4] + [b(d[4])] for d in V[p]])
    v['AssetFlow'] = ('Process flow', '60px minmax(0,1fr) minmax(0,1fr)', ['Step', 'Asset', 'Feeds into'], [[str(i + 1), x, f[i + 1] if i + 1 < len(f) else 'End of the line'] for i, x in enumerate(f)])
    v['AlarmDefs'] = ('Alarm definitions', 'minmax(0,1.4fr) 150px 130px 80px 80px', ['Definition', 'Tag', 'Normal', 'Priority', 'On'], [[t[1], t[0], t[3], 'P2' if i == 0 else 'P3', b('On')] for i, t in enumerate(T_[p])])
    v['Settings'] = ('Plant settings', '200px minmax(0,1fr)', ['Setting', 'Value'], [['Data comes from', conn], ['Units', U_[p]], ['Shifts', '06:00, 14:00 and 22:00' if p != 'Poultry farm' else '06:00 and 18:00'], ['Supervisors', f'{a}, {c}'], ['Time zone', 'Africa/Lagos, UTC+01:00'], ['Commands', 'Off, monitor only']])
    return v
def counts(p):
    c = lambda x, f: str(sum(1 for r in x if f(r)) or '')
    return dict(a=c(D.ALARMS, lambda r: r[6] == p), t=c(D.TRIPS, lambda r: r[3] == p and r[5] == 'Open'), h=c(D.HOLDS, lambda r: r[3] == p and r[7] == 'Open'), d=c(D.STOPS, lambda r: r[3] == p and not r[5]))
def pack(board):
    o = {}
    for p, (i, h, l) in PL.items():
        t, g, hd, r = views(p)[board]; o[i] = dict(n=p, b=i, h=h, l=l, c=counts(p), t=t, g=g, hd=hd, r=r)
    return o
BOARDS = ('Alarms', 'TripList', 'HoldList', 'Runs', 'Downtime', 'Resources', 'Trends', 'Handover', 'Devices', 'AssetFlow', 'AlarmDefs', 'Settings')
