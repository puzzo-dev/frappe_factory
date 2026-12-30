// Sample rows for every list, dated around 22 Nov 2026 at 08:46. The newest
// rows are written out; older ones are made from them so that paging, filters
// and counts have something to work on.
import { reactive } from 'vue'
import { ago, today } from './dates'
import { layoutInfo } from './layouts'
import { alarms, workOrders } from './records'
import { plants } from './plants'
import { layouts, symbols, tagsOfPlant, valuesOf } from '@/data/hmi'
import { kinds } from '@/hmi/looks'

const site = Object.fromEntries(plants.map((p) => [p.id, p.name]))
const K = 'koyo-1', O = 'oil-mill', B = 'plant-b', R = 'rice-mill', P = 'poultry-farm', D = 'plant-d'
const nov = (d, t) => `2026-11-${String(d).padStart(2, '0')}T${t}:00`
const oct = (d, t) => `2026-10-${String(d).padStart(2, '0')}T${t}:00`
const back = (days, t) => {
  const d = new Date(Date.UTC(2026, 10, 22) - days * 86400000)
  return `${d.toISOString().slice(0, 10)}T${t}:00`
}
const plus = (iso, min) => new Date(Date.parse(`${iso}Z`) + min * 60000).toISOString().slice(0, 19)
const pad = (n) => String(n).padStart(2, '0')
const rows = (keys, list) => list.map((r) => { const o = Object.fromEntries(keys.map((k, i) => [k, r[i]])); return { ...o, site: site[o.plant] } })
// Older rows: the same records again, further back, with other times.
const older = (from, count, startDays, step, name, change = () => ({})) =>
  Array.from({ length: count }, (_, i) => {
    const r = from[(i * 5 + (i >> 2)) % from.length]
    const time = `${pad((i * 7 + 5) % 24)}:${pad((i * 13 + 4) % 60)}`
    return { ...r, name: name(i, r), at: back(startDays + Math.floor(i * step), time), ...change(r, i, back(startDays + Math.floor(i * step), time)) }
  })
const sites = (list) => list.map((r) => ({ ...r, site: site[r.plant] }))

// Alarms
const areas = { 'AT-401': 'Polishing', 'SP-2': 'Verification', 'DP-102': 'Pretreatment', 'LT-901': 'Utilities', 'EX-3': 'Pressing', 'FT-01': 'Intake', 'RO-1': 'Treatment', 'W-2': 'Whitening', 'LT-S2': 'Intake', 'TT-H3': 'House 3', 'FB-1': 'Feed mill', 'TT-F9': 'Filling', 'LX-H1': 'House 1', 'FT-201': 'RO', 'PT-11': 'Filling', 'PT-D1': 'Refining' }
const active = alarms.map((a) => ({
  name: a.id, title: a.title, priority: `P${a.priority}`, plant: a.plant, site: site[a.plant], source: a.source, area: areas[a.source],
  reading: a.value, limit: a.limit, state: a.id === 'ALM-0552' ? 'Cleared, not acknowledged' : a.by ? 'Acknowledged' : 'Unacknowledged', by: a.by, raised: today(a.raised),
}))
const shelved = rows(['name', 'title', 'priority', 'plant', 'source', 'reading', 'limit', 'by', 'raised', 'ended'], [
  ['ALM-2270', 'F9 jaw temperature low', 'P3', K, 'TT-F9', '96 °C', 'alert under 130', 'Musa A.', today('05:32'), today('14:00')],
  ['ALM-0866', 'H1 light level low', 'P3', P, 'LX-H1', '4 lux', 'alert under 10', 'Amaka F.', today('06:40'), today('10:00')],
]).map((r) => ({ ...r, state: 'Shelved', area: areas[r.source] }))
const closedSeed = rows(['title', 'priority', 'plant', 'source', 'reading', 'limit', 'by', 'lasted'], [
  ['RO permeate flow low', 'P3', K, 'FT-201', '4.6 m³/h', 'alert under 5', 'Sani I.', 15],
  ['Filler line 1 air pressure low', 'P2', B, 'PT-11', '4.9 bar', 'alert under 5.5', 'Chidi O.', 12],
  ['Diesel runway under 48 h', 'P3', K, 'LT-901', '44 h', 'alert under 48', 'Musa A.', 330],
  ['T4 failed verification', 'P2', K, 'SP-2', '5.4 µg/L', 'alert at 5', 'Bola N.', 28],
  ['Deodorizer vacuum low', 'P2', O, 'PT-D1', '7 mbar', 'alert at 6', 'Femi A.', 35],
  ['DP-102 carbon filter ΔP high', 'P2', K, 'DP-102', '1.4 bar', 'alert at 1.2', 'Ibrahim K.', 55],
  ['Silo S-2 nearly full', 'P3', R, 'LT-S2', '91%', 'alert at 90', 'Halima S.', 84],
  ['H3 temperature high', 'P2', P, 'TT-H3', '30.6 °C', 'alert at 30', 'Amaka F.', 41],
])
const closedTimes = [[1, '13:05'], [1, '10:40'], [1, '06:00'], [2, '15:22'], [3, '17:12'], [4, '09:10'], [5, '11:36'], [6, '14:20']]
const closed = [
  ...closedSeed.map((r, i) => ({ ...r, name: `ALM-${2269 - i * 3}`, raised: back(...closedTimes[i]) })),
  { ...active[0], name: 'ALM-2198', reading: '8.6 µg/L', by: 'Musa A.', raised: nov(14, '11:02'), lasted: 38 },
  ...older(closedSeed, 200, 9, 0.31, (i) => `ALM-${2190 - i * 2}`, (r, i, at) => ({ raised: at, lasted: r.lasted + (i * 7) % 40 })),
].map((r) => ({ ...r, state: 'Closed', area: areas[r.source] }))

// Interlock trips
const tripKeys = ['name', 'interlock', 'reading', 'plant', 'state', 'phase', 'at', 'stopped', 'hold']
const tripSeed = rows(tripKeys, [
  ['TRIP-0007', 'IL-01 Lead high-high', 'AT-401 9.4 µg/L', K, 'Sampling', 'Two results under 3 µg/L', today('08:14'), 32, 'QH-0031'],
  ['TRIP-0006', 'IL-01 Lead high-high', 'AT-401 8.6 µg/L', K, 'Closed', 'Borehole pump restart', nov(14, '11:02'), 72, 'QH-0029'],
  ['B-TRIP-0012', 'IL-B2 Turbidity high', '4.6 NTU', B, 'Closed', 'Sand filter breakthrough', nov(12, '16:40'), 48, 'QH-0027'],
  ['O-TRIP-0004', 'IL-O1 Deodorizer vacuum lost', '9 mbar', O, 'Closed', 'Steam ejector nozzle worn', nov(9, '13:25'), 125, 'QH-0026'],
  ['R-TRIP-0002', 'IL-R1 Metal detector reject', '3 pieces', R, 'Closed', 'Screen wire broken', nov(4, '10:10'), 25, 'QH-0024'],
  ['TRIP-0005', 'IL-02 Turbidity high', 'AT-303 4.3 NTU', K, 'Closed', 'Media filter backwash overdue', nov(3, '19:47'), 41, 'QH-0025'],
  ['P-TRIP-0003', 'IL-P1 House temperature high', 'H2 33 °C', P, 'Closed', 'Tunnel fan belt slipped', oct(30, '14:20'), 90, ''],
  ['TRIP-0004', 'IL-03 UV intensity low', 'UV-301 64%', K, 'Closed', 'Lamp sleeve fouled, cleaned', oct(27, '09:15'), 22, 'QH-0023'],
  ['O-TRIP-0003', 'IL-O1 Deodorizer vacuum lost', '11 mbar', O, 'Closed', 'Cooling water lost', oct(21, '07:02'), 190, 'QH-0022'],
  ['B-TRIP-0011', 'IL-B1 RO conductivity high', '42 µS/cm', B, 'Closed', 'Membrane O-ring', oct(16, '11:48'), 35, 'QH-0020'],
])
const codes = { [K]: 'TRIP', [B]: 'B-TRIP', [O]: 'O-TRIP', [R]: 'R-TRIP', [P]: 'P-TRIP' }
const last = { [K]: 3, [B]: 10, [O]: 2, [R]: 1, [P]: 2 }
const trips = [
  ...tripSeed,
  ...older(tripSeed.slice(1), 26, 40, 6, (i, r) => (last[r.plant] > 0 ? `${codes[r.plant]}-${String(last[r.plant]--).padStart(4, '0')}` : null), (r, i) => ({ hold: '', stopped: r.stopped + (i * 11) % 30 })).filter((r) => r.name),
]

const interlocks = rows(['name', 'title', 'plant', 'source', 'limit', 'action', 'trips', 'tested'], [
  ['IL-01', 'Lead high-high', K, 'AT-401', '8 µg/L', 'All fillers, and diverts water to T5', 2, nov(1, '10:00')],
  ['IL-02', 'Turbidity high', K, 'AT-303', '4 NTU', 'All fillers, and diverts water to T5', 2, nov(1, '10:20')],
  ['IL-03', 'UV intensity low', K, 'UV-301', 'Under 70%', 'All fillers', 1, nov(1, '10:40')],
  ['IL-B1', 'RO conductivity high', B, 'AT-11', '40 µS/cm', 'Filler lines 1 and 2', 4, oct(28, '09:00')],
  ['IL-B2', 'Turbidity high', B, 'AT-12', '4 NTU', 'Filler lines 1 and 2', 5, oct(28, '09:20')],
  ['IL-O1', 'Deodorizer vacuum lost', O, 'PT-D1', '8 mbar', 'Deodorizer feed', 3, oct(20, '15:00')],
  ['IL-R1', 'Metal detector reject', R, 'MD-1', '3 pieces', 'Bagger', 1, oct(12, '11:30')],
  ['IL-P1', 'House temperature high', P, 'TT-H1 to H4', '33 °C', 'Starts every fan and calls the farm technician', 2, oct(8, '08:00')],
])

// Quality holds. A trip's step is the first one not done; a closed trip has none.
const holdSeed = rows(['name', 'reason', 'source', 'plant', 'held', 'at', 'state', 'outcome'], [
  ['QH-0032', 'H3 above 30 °C for 30 min', 'Alarm rule', P, '41 trays', today('08:35'), 'On hold', 'Waiting for the shell and weight check'],
  ['QH-0031', 'Lead trip, TRIP-0007', 'Interlock trip', K, '256 bags', today('08:14'), 'On hold', '1 of 3 lots waiting for the lab'],
  ['QH-0030', 'Coliform plate failed', 'Routine check', K, '40 bags', nov(18, '07:30'), 'Closed', 'Scrapped'],
  ['QH-0029', 'Lead trip, TRIP-0006', 'Interlock trip', K, '430 bags', nov(14, '11:02'), 'Closed', '310 released with deviation, 120 scrapped'],
  ['QH-0027', 'Turbidity trip, B-TRIP-0012', 'Interlock trip', B, '2,400 bottles', nov(12, '16:40'), 'Closed', 'Released'],
  ['QH-0026', 'Vacuum lost, O-TRIP-0004', 'Interlock trip', O, '1.8 t', nov(9, '13:25'), 'Closed', 'Reworked, deodorized again'],
  ['QH-0028', 'Customer complaint, taste', 'By hand', K, '120 bags', nov(6, '15:10'), 'Closed', 'Released, lab clear'],
  ['QH-0024', 'Metal detector, R-TRIP-0002', 'Interlock trip', R, '38 bags', nov(4, '10:10'), 'Closed', 'Released after a sieve check'],
  ['QH-0025', 'Turbidity trip, TRIP-0005', 'Interlock trip', K, '180 bags', nov(3, '19:47'), 'Closed', 'Released, all samples pass'],
  ['QH-0023', 'UV trip, TRIP-0004', 'Interlock trip', K, '64 bags', oct(27, '09:15'), 'Closed', 'Scrapped'],
  ['QH-0021', 'Seal leak', 'Routine check', K, '35 bags', oct(19, '10:20'), 'Closed', 'Reworked, resealed and recounted'],
  ['QH-0019', 'Date code missing', 'Routine check', K, '210 bags', oct(11, '14:05'), 'Closed', 'Released with deviation'],
])
const holds = [
  ...holdSeed,
  ...older(holdSeed.filter((h) => h.state === 'Closed' && !h.reason.includes('TRIP')), 18, 46, 4.5, (i) => `QH-${String(18 - i).padStart(4, '0')}`),
]

// Downtime
const stopSeed = rows(['at', 'lost', 'plant', 'where', 'reason', 'type', 'by', 'state'], [
  [today('08:14'), 32, K, 'All fillers', 'Quality hold, interlock IL-01', 'Unplanned', 'PLC', 'Stopped'],
  [today('07:41'), 65, O, 'Expeller EX-3', 'Motor overload', 'Unplanned', 'Femi A.', 'Stopped'],
  [today('07:40'), 3, K, 'All fillers', '', 'Unplanned', 'PLC', 'Over'],
  [today('07:21'), 6, K, 'F4', 'Film change or splice', 'Unplanned', 'Kemi E.', 'Over'],
  [today('07:05'), 9, R, 'Pre-cleaner', 'Screen blinding', 'Unplanned', 'Sule M.', 'Over'],
  [today('06:55'), 4, R, 'Husker H-1', '', 'Unplanned', 'PLC', 'Over'],
  [today('06:40'), 4, K, 'F2', 'Jaw jam', 'Unplanned', 'Sani I.', 'Over'],
  [today('06:12'), 5, P, 'Egg grader', 'Egg grader jam', 'Unplanned', 'Amaka F.', 'Over'],
  [today('05:32'), 194, K, 'F9', 'Maintenance, jaw heater', 'Planned', 'Musa A.', 'Stopped'],
  [today('05:32'), 2, K, 'F7', '', 'Unplanned', 'PLC', 'Over'],
  [today('05:10'), 7, B, 'Filler line 1', 'Power dip', 'Unplanned', 'Chidi O.', 'Over'],
  [today('02:10'), 14, K, 'F9', 'Seal temperature low', 'Unplanned', 'Ibrahim K.', 'Over'],
  [today('01:18'), 5, K, 'F3', '', 'Unplanned', 'PLC', 'Over'],
])
const downtime = [
  ...stopSeed.map((r, i) => ({ ...r, name: `STOP-${1042 - i}`, state: r.state === 'Over' && !r.reason ? 'Needs a reason' : r.state })),
  ...older(stopSeed.filter((r) => r.reason && r.state === 'Over'), 196, 1, 0.15, (i) => `STOP-${1029 - i}`, (r, i) => ({ lost: 2 + (r.lost + i * 5) % 26 })),
].map((r) => ({ ...r, ended: r.state === 'Stopped' ? '' : plus(r.at, r.lost) }))

// Production
const products = { [K]: ['Pure water, 50 cl sachet', 'bags', 7200], [D]: ['Pure water, 50 cl sachet', 'bags', 6000], [B]: ['Bottled water, 75 cl', 'bottles', 18000], [O]: ['Refined soybean oil, 1 L', 't', 8.4], [R]: ['Parboiled long grain, 50 kg', 'bags', 300], [P]: ['Table eggs, tray of 30', 'trays', 440] }
// Where a plant is in ERPNext: its Plant Floor and the warehouses its orders use.
export const inERPNext = Object.fromEntries(plants.map((p) => [p.id, { company: p.id === P ? 'Koyo Farms Ltd' : 'Koyo Industries Ltd', floor: p.name, source: `${p.name} Stores - KI`, wip: `${p.name} WIP - KI`, finished: `${p.name} Finished Goods - KI`, scrap: `${p.name} Scrap - KI` }]))
export const lines = { [K]: ['Sachet line'], [D]: ['Sachet line'], [B]: ['Filler line 1', 'Filler line 2'], [O]: ['Refinery'], [R]: ['Mill line'], [P]: ['Egg room'] }
const run = (name, plant, shift, at, good, planned, rejects, oee, state) => ({ name, item: products[plant][0], unit: products[plant][1], plant, site: site[plant], shift, at, good, planned, done: Math.min(100, Math.round((good / planned) * 100)), rejects, oee, state, line: lines[plant][Number(name.slice(-1)) % lines[plant].length] })
// A plant makes one order a day; the oldest runs share the oldest order.
const newest = { [K]: 412, [B]: 790, [R]: 233, [O]: 118, [P]: 51, [D]: 309 }
const orderOf = (plant, day) => `WO-0${String(newest[plant] - Math.min(5, Math.round((Date.parse('2026-11-22') - Date.parse(day)) / 86400000))).padStart(3, '0')}`
const runs = [
  run('RUN-0412', K, 'Morning', today('06:00'), 1743, 2490, 1.4, 70, 'Stopped by trip'),
  run('RUN-0790', B, 'Morning', today('06:00'), 14200, 18000, 0.8, 82, 'Running'),
  run('RUN-0118', O, 'Morning', today('06:00'), 6.1, 8.4, 0.6, 61, 'Running'),
  run('RUN-0233', R, 'Morning', today('06:00'), 432, 600, 1.1, 88, 'Running'),
  run('RUN-0051', P, 'Morning', today('05:30'), 329, 440, 2.3, 79, 'Running'),
  run('RUN-0411', K, 'Night', nov(21, '22:00'), 4780, 7200, 1.9, 64, 'Completed'),
  run('RUN-0410', K, 'Afternoon', nov(21, '14:00'), 6935, 7200, 2.2, 86, 'Completed'),
  run('RUN-0409', K, 'Morning', nov(21, '06:00'), 5746, 7200, 1.7, 73, 'Completed'),
  run('RUN-0408', K, 'Night', nov(20, '22:00'), 7090, 7200, 1.5, 89, 'Completed'),
  run('RUN-0407', K, 'Afternoon', nov(20, '14:00'), 6770, 8000, 2.0, 78, 'Not posted'),
  ...Array.from({ length: 142 }, (_, i) => {
    const plant = [K, B, R, O, K, P, D][i % 7]
    const shift = ['Night', 'Afternoon', 'Morning'][i % 3]
    const planned = products[plant][2]
    const share = 0.72 + ((i * 37) % 27) / 100
    const good = plant === O ? Math.round(planned * share * 10) / 10 : Math.round(planned * share)
    return run(`RUN-0${String(406 - i).padStart(3, '0')}`, plant, shift, back(2 + Math.floor(i / 7), { Night: '22:00', Afternoon: '14:00', Morning: '06:00' }[shift]), good, planned, 0.6 + ((i * 7) % 19) / 10, Math.round(share * 92), 'Completed')
  }),
].map((r, i) => {
  // A run is planned for its whole shift. It starts and ends when the line does.
  const planned_start = `${r.at.slice(0, 11)}${{ Morning: '06', Afternoon: '14', Night: '22' }[r.shift]}:00:00`
  const at = i < 5 ? r.at : plus(planned_start, (i * 11) % 34)
  const order = i < 5 ? { [K]: 'WO-0412', [B]: 'WO-0790', [O]: 'WO-0118', [R]: 'WO-0233', [P]: 'WO-0051' }[r.plant] : orderOf(r.plant, r.at.slice(0, 10))
  return { ...r, at, order, planned_start, planned_end: plus(planned_start, 480), ended: i < 5 ? '' : plus(planned_start, 480 - ((i * 17) % 46) + ((i * 7) % 28)) }
})
const orderDates = { Today: '2026-11-22', Tomorrow: '2026-11-23', Yesterday: '2026-11-21' }
const itemCodes = { 'WO-0412': 'PW-50CL', 'WO-0118': 'RSO-1L', 'WO-0790': 'BW-75CL', 'WO-0233': 'PLG-50', 'WO-0051': 'EGG-T30', 'WO-0309': 'PW-50CL' }
const daysBefore = (day, n) => new Date(Date.parse(day) - n * 86400000).toISOString().slice(0, 10)
const wo = (name, item, code, plant, made, planned, unit, due, state, days = 0) => ({ name, item, code, plant, site: site[plant], made, planned, unit, done: Math.min(100, Math.round((made / planned) * 100)), start: daysBefore(due, days), due, state, warehouse: inERPNext[plant].finished })
const orders = [
  ...workOrders.map((w) => wo(w.id, w.item, itemCodes[w.id], w.plant, w.done, w.planned, w.unit, orderDates[w.due], w.status, { 'WO-0233': 2, 'WO-0309': 2, 'WO-0790': 1 }[w.id])),
  wo('WO-0413', 'Pure water, 50 cl sachet', 'PW-50CL', K, 0, 7200, 'bags', '2026-11-22', 'Not Started'),
  wo('WO-0052', 'Layer mash, bulk', 'FEED-LM', P, 1.2, 2, 't', '2026-11-22', 'In Process'),
  wo('WO-0414', 'Pure water, 50 cl sachet', 'PW-50CL', K, 0, 7200, 'bags', '2026-11-23', 'Not Started'),
  wo('WO-0791', 'Bottled water, 75 cl', 'BW-75CL', B, 0, 18000, 'bottles', '2026-11-23', 'Not Started'),
  wo('WO-0119', 'Refined soybean oil, 5 L', 'RSO-5L', O, 0, 6, 't', '2026-11-25', 'Not Started', 1),
  wo('WO-0234', 'Parboiled long grain, 25 kg', 'PLG-25', R, 0, 800, 'bags', '2026-11-26', 'Not Started', 2),
  wo('WO-0310', 'Pure water, 50 cl sachet', 'PW-50CL', D, 0, 10000, 'bags', '2026-11-27', 'Not Started', 2),
  wo('WO-0053', 'Table eggs, tray of 30', 'EGG-T30', P, 0, 440, 'trays', '2026-11-23', 'Not Started'),
  ...Array.from({ length: 24 }, (_, i) => {
    const plant = [K, B, R, O, P][i % 5]
    const [item, unit, planned] = products[plant]
    const days = plant === K || plant === P ? 0 : 1 + (i % 2)
    return wo({ [K]: 'WO-0', [B]: 'WO-0', [R]: 'WO-0', [O]: 'WO-0', [P]: 'WO-00' }[plant] + ({ [K]: 411, [B]: 789, [R]: 232, [O]: 117, [P]: 50 }[plant] - Math.floor(i / 5)), item, { [K]: 'PW-50CL', [B]: 'BW-75CL', [R]: 'PLG-50', [O]: 'RSO-1L', [P]: 'EGG-T30' }[plant], plant, planned, planned, unit, back(1 + Math.floor(i / 5) * (days + 1), '00:00').slice(0, 10), 'Completed', days)
  }),
]

// Job cards: one an operation, on a workstation of the plant.
const operations = { [K]: [['Filling and sealing', 'Sachet line'], ['Bagging', 'Packing table']], [D]: [['Filling and sealing', 'Sachet line'], ['Bagging', 'Packing table']], [B]: [['Filling and capping', 'Filler line 1'], ['Labelling', 'Labeller']], [O]: [['Refining', 'Refinery'], ['Bottling', 'Bottle filler']], [R]: [['Milling', 'Mill line'], ['Bagging', 'Bagging scale']], [P]: [['Grading', 'Egg room'], ['Traying', 'Egg room']] }
const jobCards = orders.flatMap((o) =>
  (o.code === 'FEED-LM' ? [['Mixing', 'Feed mixer']] : operations[o.plant]).map(([operation, workstation], i) => {
    const start = `${o.start}T${i ? '07' : '06'}:00:00`
    const end = o.start === o.due ? `${o.due}T${i ? '22' : '21'}:00:00` : `${o.due}T20:00:00`
    const made = o.state === 'Completed' ? o.planned : i ? Math.floor(o.made * (o.unit === 't' ? 9.6 : 0.96)) / (o.unit === 't' ? 10 : 1) : o.made
    return { name: `JC-${o.name.slice(3)}${i ? '-2' : ''}`, order: o.name, item: o.item, plant: o.plant, site: o.site, operation, workstation, made, planned: o.planned, unit: o.unit, done: Math.min(100, Math.round((made / o.planned) * 100)), state: { 'In Process': o.name === 'WO-0412' ? 'On Hold' : 'Work In Progress', Completed: 'Completed' }[o.state] ?? 'Open', start, end, ended: o.state === 'Completed' ? plus(end, -40) : '' }
  }),
)

// Maintenance
const job = (name, title, machine, plant, kind, assigned, due, state) => ({ name, title, machine, plant, site: site[plant], kind, assigned, start: daysBefore(due, { Preventive: 1, Planned: 1, Condition: 0, Breakdown: 0 }[kind]), due, state })
const jobs = [
  job('MNT-0080', 'Clean the membranes in place', 'RO-1', B, 'Preventive', 'Chidi O.', '2026-11-20', 'Overdue'),
  job('MNT-0087', 'Inspect motor and screw after the overload', 'EX-3', O, 'Breakdown', 'Femi A.', '2026-11-22', 'Open'),
  job('MNT-0089', 'Check the cooling pad pump and float', 'H3', P, 'Breakdown', 'Amaka F.', '2026-11-22', 'In progress'),
  job('MNT-0088', 'Replace the jaw heater, test 40 sachets', 'F9', K, 'Planned', 'Ibrahim K.', '2026-11-22', 'In progress'),
  job('MNT-0090', 'Backwash the carbon filter', 'CF-102', K, 'Condition', 'Ibrahim K.', '2026-11-22', 'Open'),
  job('MNT-0091', 'Refill antiscalant from MR-0193', 'DP-1', K, 'Planned', 'Ibrahim K.', '2026-11-22', 'Waiting for parts'),
  job('MNT-0085', 'Bearing check, every 500 h', 'W-2', R, 'Preventive', 'Sule M.', '2026-11-23', 'Open'),
  job('MNT-0092', 'Grease the elevator bearings', 'BE-1', R, 'Preventive', 'Sule M.', '2026-11-25', 'Open'),
  job('MNT-0093', 'Service the generator, every 250 h', 'Gen-1', K, 'Preventive', 'Ibrahim K.', '2026-11-26', 'Open'),
  job('MNT-0094', 'Calibrate the lead analyser', 'AT-401', K, 'Preventive', 'Bola N.', '2026-11-28', 'Open'),
  ...Array.from({ length: 48 }, (_, i) => {
    const s = [['Replace the jaw heater', 'F3', K, 'Planned', 'Ibrahim K.'], ['Backwash the media filter', 'MF-1', K, 'Preventive', 'Ibrahim K.'], ['Change the filler seals', 'Line 2', B, 'Preventive', 'Chidi O.'], ['Clear a blocked nipple line', 'H2', P, 'Breakdown', 'Amaka F.'], ['Change the husker rollers', 'H-1', R, 'Condition', 'Sule M.'], ['Clean the filter press cloths', 'FP-1', O, 'Preventive', 'Femi A.']][i % 6]
    return job(`MNT-00${pad(79 - i)}`, ...s, back(2 + i, '00:00').slice(0, 10), 'Done')
  }),
]

// Shift handovers, Koyo 1
const change = { '06:00': ['Night to morning', 'Ibrahim K.', 'Musa A.'], '14:00': ['Morning to afternoon', 'Musa A.', 'Bola N.'], '22:00': ['Afternoon to night', 'Bola N.', 'Ibrahim K.'] }
const late = [4, 6, 11, 2, 3, 9, 41, 5, 1, 7]
const handovers = Array.from({ length: 64 }, (_, i) => {
  const time = ['14:00', '06:00', '22:00'][i % 3]
  const days = Math.floor((i + 1) / 3)
  const [title, from, to] = change[time]
  const m = late[(i + 9) % 10]
  const at = back(days, time)
  return { name: `HO-${412 - i}`, change: title, plant: K, site: site[K], at, from, to, items: i ? (i * 3) % 5 : 6, state: !i ? 'Draft' : m > 30 ? 'Signed late' : 'Signed', signed: i ? at.replace(':00:00', `:${pad(m)}:00`) : '' }
})

// Devices and tags, Koyo 1
const devices = rows(['name', 'title', 'what', 'protocol', 'address', 'tags', 'state', 'firmware', 'seen'], [
  ['opsedge-k1', 'OpsEdge K1', 'Reads and keeps every other device', 'Edge agent', '192.168.10.10', 0, 'Online', 'v0.4.2', ago(2)],
  ['plc-1', 'PLC-1', 'Treatment and filling', 'Modbus TCP', '192.168.10.20:502', 48, 'Online', '3.2.1', ago(2)],
  ['at-401', 'AT-401 analyser', 'Lead at SP-1 and SP-2', 'Modbus RTU', 'COM1, unit 4', 6, 'Online', '1.8', ago(3)],
  ['filler-plcs', 'Filler PLCs F1 to F10', 'Ten sachet fillers', 'MQTT', 'factory/koyo/filler/+', 60, 'Online', '2.0.4', ago(1)],
  ['gen-1', 'Gen-1 controller', 'Generator', 'Modbus RTU', 'COM2, unit 1', 12, 'Online', '7.31', ago(5)],
  ['f11', 'Filler PLC F11', 'Looks like an eleventh sachet filler', 'MQTT', 'factory/koyo/filler/11', 6, 'Found', '', today('07:58')],
  ['vfd-501', 'VFD at 192.168.10.44', 'Looks like a pump drive', 'Modbus TCP', '192.168.10.44:502', 9, 'Found', '', today('07:12')],
  ['lt-902', 'Level sensor LT-902', 'Looks like a second diesel tank', 'Modbus TCP', '192.168.10.47:502', 2, 'Found', '', nov(21, '16:40')],
  ['em-1', 'EM-1 energy meter', 'Grid incomer', 'Modbus TCP', '192.168.10.31:502', 6, 'Offline', '4.0', ago(7800)],
]).map((r) => ({ ...r, plant: K, site: site[K] }))
const tag = (name, title, address, unit, poll, deadband, value, quality = 'Good', interlock = '', device = 'PLC-1') => ({ name, title, address, poll, deadband, reading: `${value}${unit && unit !== '%' ? ' ' : ''}${unit}`, quality, interlock, device, write: 'No', plant: K, site: site[K] })
const live = valuesOf('koyo-1.tripped').tags
const onOff = (v) => (typeof v === 'boolean' ? (v ? 'On' : 'Off') : String(v ?? ''))
const tags = [
  tag('AT-401.LEAD', 'Lead at SP-1', 'IR 30001, 4 to 20 mA', 'µg/L', '2 s', '0.05', '2.1', 'Good', 'IL-01', 'AT-401 analyser'),
  tag('AT-303.TURB', 'Turbidity', 'HR 40107, F32', 'NTU', '2 s', '0.01', '0.21', 'Good', 'IL-02'),
  tag('UV-301.INT', 'UV intensity', 'IR 30011, U16 ÷10', '%', '5 s', '0.5', '96', 'Good', 'IL-03'),
  tag('AT-301.PH', 'pH after remineralization', 'HR 40103, F32', '', '2 s', '0.02', '8.0'),
  tag('AT-302.COND', 'Conductivity', 'HR 40105, F32', 'µS/cm', '2 s', '1', '186'),
  tag('LT-401.LVL', 'T4 level', 'HR 40121, F32', 'm³', '2 s', '0.01', '0.02'),
  tag('XV-301.ZS', 'Diverter position', 'DI 10017', '', '1 s', 'Any change', 'T5'),
  tag('P-401.RUN', 'Fill pump running', 'Coil 00033', '', '1 s', 'Any change', 'Off'),
  tag('P-401.HZ', 'Fill pump speed', 'HR 40141, U16 ÷10', 'Hz', '2 s', '0.5', '0.0'),
  tag('IL-01.PERM', 'Filler run permissive', 'Coil 00001', '', '1 s', 'Any change', '0', 'Good', 'IL-01'),
  tag('DP-102.DP', 'Carbon filter ΔP', 'HR 40109, F32', 'bar', '5 s', '0.02', '1.3'),
  tag('KS-401.RST', 'Panel key switch', 'DI 10021', '', '1 s', 'Any change', '0'),
  tag('LT-101.LVL', 'Raw water T1 level', 'HR 40113, F32', '%', '5 s', '0.5', '58'),
  tag('LT-201.LVL', 'Permeate T2 level', 'HR 40117, F32', '%', '5 s', '0.5', '70'),
  tag('FT-201.FLOW', 'Permeate flow', 'HR 40125, F32', 'm³/h', '2 s', '0.05', '6.0'),
  tag('PT-201.PRES', 'HP pump pressure', 'HR 40129, F32', 'bar', '2 s', '0.1', '12.6'),
  tag('GEN-1.KW', 'Generator load', 'HR 40011, F32', 'kW', '5 s', '0.5', '78', 'Good', '', 'Gen-1 controller'),
  tag('LT-901.LVL', 'Diesel level', 'HR 40015, F32', '%', '30 s', '0.5', '28', 'Good', '', 'Gen-1 controller'),
  tag('EM-1.KW', 'Grid power', 'HR 40001, F32', 'kW', '5 s', '0.5', '0', 'Old', '', 'EM-1 energy meter'),
  tag('EM-1.PF', 'Power factor', 'HR 40009, F32', '', '5 s', '0.01', '0.92', 'Old', '', 'EM-1 energy meter'),
  ...Array.from({ length: 10 }, (_, i) => tag(`F${i + 1}.COUNT`, `F${i + 1} good sachets`, `factory/koyo/filler/${i + 1}/good`, '', '1 s', '1', String(3486 - i * 41), 'Good', '', 'Filler PLCs')),
  ...Array.from({ length: 10 }, (_, i) => tag(`F${i + 1}.TJAW`, `F${i + 1} jaw temperature`, `factory/koyo/filler/${i + 1}/tjaw`, '°C', '1 s', '1', i === 8 ? '96' : String(141 + (i % 4)), i === 8 ? 'Bad' : 'Good', '', 'Filler PLCs')),
]
// Every other tag the plant's layouts read, from the same definitions they use.
const listed = new Set(tags.map((t) => t.name))
for (const [name, t] of Object.entries(tagsOfPlant(K))) if (!listed.has(name)) tags.push(tag(name, t.label, t.unit ? `HR 402${String(tags.length).padStart(2, '0')}, F32` : `DI 100${tags.length}`, t.unit, t.unit ? '5 s' : '1 s', t.unit ? '0.5' : 'Any change', onOff(live[name]?.value)))
const versions = rows(['name', 'title', 'by', 'state', 'at'], [
  ['v18', 'AT-401 alert limit 4 to 5 µg/L', 'Ngozi E.', 'Live', nov(18, '16:20')],
  ['v17', 'Added EM-1 energy meter with 6 tags', 'Ibrahim K.', 'Replaced', nov(12, '09:41')],
  ['v16', 'F9 and F10 moved to MQTT', 'Ibrahim K.', 'Replaced', nov(3, '14:05')],
  ['v15', 'DP-102 shown in bar', 'Ngozi E.', 'Replaced', oct(24, '11:30')],
  ['v14', 'Poll time of all levels 2 s to 5 s', 'Ibrahim K.', 'Replaced', oct(15, '10:02')],
]).map((r) => ({ ...r, plant: K, site: site[K] }))

// A device counts the tags that are read from it.
for (const d of devices) d.tags = tags.filter((t) => t.device === d.title || (d.name === 'filler-plcs' && t.device === 'Filler PLCs')).length || (d.state === 'Found' ? d.tags : 0)
// Plant and kiosk setups
const setups = rows(['name', 'title', 'plant', 'kind', 'template', 'changes', 'by', 'at'], [
  ['koyo-1-page', 'Koyo 1 page', K, 'Plant page', 'Sachet and bottled water v3', 4, 'Ngozi E.', nov(18, '16:20')],
  ['koyo-1-t02', 'Filling hall T-02', K, 'Kiosk', 'Line', 2, 'Ngozi E.', nov(3, '10:11')],
  ['koyo-1-t03', 'Filling hall T-03', K, 'Kiosk', 'Line', 0, '', ''],
  ['koyo-1-t05', 'Maintenance T-05', K, 'Kiosk', 'Maintenance', 0, '', ''],
  ['koyo-1-t06', 'Quality lab T-06', K, 'Kiosk', 'Quality', 1, 'Ngozi E.', nov(9, '12:30')],
  ['poultry-farm-page', 'Poultry farm page', P, 'Plant page', 'Poultry farm v1', 6, 'Ifeoma D.', nov(20, '09:15')],
  ['poultry-farm-t01', 'Houses T-01', P, 'Kiosk', 'Houses', 3, 'Ifeoma D.', nov(20, '09:40')],
  ['poultry-farm-t02', 'Flock and egg lab T-02', P, 'Kiosk', 'Quality', 2, 'Ifeoma D.', nov(19, '15:05')],
  ['oil-mill-page', 'Oil mill page', O, 'Plant page', 'Edible oil v1', 2, 'Zainab U.', nov(12, '11:20')],
  ['oil-mill-t03', 'Engineers T-03', O, 'Kiosk', 'Maintenance', 4, 'Zainab U.', nov(12, '11:55')],
  ['oil-mill-t01', 'Bottling T-01', O, 'Kiosk', 'Line', 0, '', ''],
  ['rice-mill-page', 'Rice mill page', R, 'Plant page', 'Rice milling v2', 1, 'Sule M.', oct(30, '08:50')],
  ['plant-b-page', 'Plant B page', B, 'Plant page', 'Sachet and bottled water v3', 1, 'Tunde B.', nov(6, '14:00')],
  ['plant-d-page', 'Plant D page', D, 'Plant page', 'Sachet and bottled water v2', 0, 'Kunle A.', oct(14, '10:30')],
]).map((r) => ({ ...r, state: r.name === 'plant-d-page' ? 'New version' : r.changes ? 'Changed' : 'Same' }))
const positions = rows(['title', 'plant', 'after', 'role', 'checks', 'records', 'state'], [
  ['Filling operator', K, 'Fillers F1 to F10', 'Machine Operator', 1, 2, 'Same'],
  ['Quality engineer', K, 'Water from SP-1 to the sachet, held product', 'Quality Inspector', 5, 2, 'Changed'],
  ['Plant engineer', K, 'All equipment', 'Maintenance Technician', 0, 2, 'Same'],
  ['Shift supervisor', K, 'The shift, trips and handover', 'Floor Supervisor', 0, 2, 'Same'],
  ['Storekeeper', K, 'Main store', 'Storekeeper', 0, 0, 'Same'],
  ['House attendant', P, 'Houses H1 to H4', 'Machine Operator', 2, 3, 'Same'],
  ['Quality engineer', P, 'Bird health, eggs, feed and drinking water', 'Quality Inspector', 4, 4, 'Changed'],
  ['Feed mill operator', P, 'Hammer mill, mixer and bins', 'Machine Operator', 0, 1, 'Same'],
  ['Farm technician', P, 'Fans, pads, grader and generator', 'Maintenance Technician', 0, 2, 'Same'],
  ['Farm supervisor', P, 'The shift and the flock plan', 'Floor Supervisor', 0, 2, 'Same'],
  ['Bottling operator', O, 'Bottle filler and cartoner', 'Machine Operator', 2, 2, 'Same'],
  ['Press operator', O, 'Cooker and expellers', 'Machine Operator', 1, 2, 'Changed'],
  ['Quality engineer', O, 'Refined oil, seed and cake', 'Quality Inspector', 4, 1, 'Same'],
  ['Plant engineer', O, 'All equipment', 'Maintenance Technician', 0, 2, 'Same'],
  ['Shift supervisor', O, 'The shift and handover', 'Floor Supervisor', 0, 2, 'Same'],
  ['Mill operator', R, 'Husker to sorter', 'Machine Operator', 2, 2, 'Same'],
  ['Quality engineer', R, 'Paddy, rice grade and metal', 'Quality Inspector', 5, 1, 'Same'],
  ['Plant engineer', R, 'All equipment', 'Maintenance Technician', 0, 2, 'Same'],
  ['Shift supervisor', R, 'The shift and handover', 'Floor Supervisor', 0, 2, 'Same'],
]).map((r) => ({ ...r, name: `${r.plant}-${r.title.toLowerCase().replaceAll(' ', '-')}` }))

// Straight from the library and the layouts, so the list can't tell another story.
const usedIn = (code) => Object.values(layouts).filter((l) => l.items.some((i) => i.symbol === code)).length
const symbolRows = [
  ...Object.entries(kinds).map(([code, k]) => ({ name: code, kind: code, title: k.label, pack: 'Connections', owner: 'Built in', version: '', ports: null, reads: 'What it follows', used: Object.values(layouts).filter((l) => l.connections.some((c) => c.kind === code)).length })),
  ...Object.values(symbols).map((s) => ({ name: `${s.symbol_code}-v${s.version}`, title: s.symbol_name, pack: s.pack, owner: s.is_standard ? 'Built in' : 'Your company', version: `v${s.version}`, ports: s.ports.length, reads: s.reads.join(', '), used: usedIn(s.symbol_code) })),
]

const layoutRows = Object.values(layouts).map((l) => {
  const { by, at, draft } = layoutInfo[l.name]
  return {
    name: l.name, plant: l.plant, title: l.title, area: l.area, items: l.items.length, connections: l.connections.length, live: `v${l.version}`,
    draft: draft ? `v${l.version + 1}` : '', state: draft?.pending ? 'Pending approval' : draft ? 'Draft open' : 'Published', by: draft?.by ?? by, at: draft?.at ?? at,
  }
})

const urgency = { Tripped: 0, Offline: 1, Alert: 2, Running: 3 }
const plantRows = plants.map((p) => ({
  ...p, name: p.id, title: p.name, plant: p.id, urgency: urgency[p.status],
  alarms: p.status === 'Offline' ? null : active.filter((a) => a.plant === p.id).length,
  trips: trips.filter((t) => t.plant === p.id && !['Closed', 'Restarted'].includes(t.state)).length,
  holds: holds.filter((h) => h.plant === p.id && h.state !== 'Closed').length,
  stops: p.status === 'Offline' ? null : downtime.filter((d) => d.plant === p.id && d.at >= today('00:00')).length,
  link: p.status === 'Offline' ? 'Offline' : 'Live',
}))

export const sampleLists = reactive({
  plants: plantRows,
  alarms: [...active.map((a) => ({ ...a, cleared: a.state.startsWith('Cleared') ? today('08:32') : '' })), ...shelved, ...closed.map((a) => ({ ...a, cleared: plus(a.raised, a.lasted) }))],
  trips: sites(trips).map((t) => ({ ...t, restarted: t.state === 'Closed' ? plus(t.at, t.stopped) : '' })),
  interlocks,
  holds: sites(holds).map((h, i) => ({ ...h, closed: h.state === 'Closed' ? plus(h.at, 1500 + ((i * 7) % 11) * 260) : '' })),
  downtime: sites(downtime), production: runs, workOrders: orders, jobCards,
  maintenance: jobs, handovers, devices, tags, versions, setups, positions, symbols: symbolRows, layouts: layoutRows,
})
