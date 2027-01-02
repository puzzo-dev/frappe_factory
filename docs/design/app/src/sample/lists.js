// Sample rows for every list, dated around 22 Nov 2026 at 08:46. The newest
// rows are written out; older ones are made from them so that paging, filters
// and counts have something to work on.
import { bomRows, itemRows } from './boms'
import { shiftAt, shiftRows } from './shifts'
import { reactive } from 'vue'
import { ago, today } from './dates'
import { deviceRows, tagRows } from './devices'
import { alarms, workOrders } from './records'
import { plants } from './plants'
import { workOf } from './settings/industries'
import { allLayouts, areaTitle, devicesIn, allPlants, assetOf, devicesOfPlant, plantDocs, symbols, tagsOfPlant } from '@/data/hmi'
import { kiosks as kioskDocs } from '@/data/kiosks'
import { kinds } from '@/hmi/looks'
import { deviceNamed } from '@/data/deviceNamed'
import { faultsOf, follow, rejectedShare, rejectsOf, runAt, withDevice } from './links'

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
// Where an alarm is: the location of the ERPNext asset behind its device.
const placeOf = (plant, source) => {
  const code = devicesOfPlant(plant)[source] ? source : Object.entries(tagsOfPlant(plant)).find(([k]) => k === source || k.startsWith(`${source}.`))?.[1].device
  return code ? assetOf(plant, code)?.location.replace(/ - [^-]*$/, '') : { 'SP-2': 'Verification' }[source] ?? ''
}
const active = alarms.map((a) => ({
  name: a.id, title: a.title, priority: `P${a.priority}`, plant: a.plant, site: site[a.plant], source: a.source, area: placeOf(a.plant, a.source),
  reading: a.value, limit: a.limit, state: a.id === 'ALM-0552' ? 'Cleared, not acknowledged' : a.by ? 'Acknowledged' : 'Unacknowledged', by: a.by, raised: today(a.raised),
}))
const shelved = rows(['name', 'title', 'priority', 'plant', 'source', 'reading', 'limit', 'by', 'raised', 'ended'], [
  ['ALM-2270', 'F9 jaw temperature low', 'P3', K, 'F9', '96 °C', 'alert under 130', 'Musa A.', today('05:32'), today('14:00')],
  ['ALM-0866', 'H1 light level low', 'P3', P, 'H1', '4 lux', 'alert under 10', 'Amaka F.', today('06:40'), today('10:00')],
]).map((r) => ({ ...r, state: 'Shelved', area: placeOf(r.plant, r.source) }))
const closedSeed = rows(['title', 'priority', 'plant', 'source', 'reading', 'limit', 'by', 'lasted'], [
  ['RO permeate flow low', 'P3', K, 'FT-201', '4.6 m³/h', 'alert under 5', 'Sani I.', 15],
  ['Filler air pressure low', 'P2', B, 'PT-11', '4.9 bar', 'alert under 5.5', 'Chidi O.', 12],
  ['Diesel runway under 48 h', 'P3', K, 'LT-901', '44 h', 'alert under 48', 'Musa A.', 330],
  ['T4 failed verification', 'P2', K, 'SP-2', '5.4 µg/L', 'alert at 5', 'Bola N.', 28],
  ['Deodorizer vacuum low', 'P2', O, 'DO-1', '7 mbar', 'alert at 6', 'Femi A.', 35],
  ['DP-102 carbon filter ΔP high', 'P2', K, 'DP-102', '1.4 bar', 'alert at 1.2', 'Ibrahim K.', 55],
  ['Silo S-2 nearly full', 'P3', R, 'S-2', '91%', 'alert at 90', 'Sule M.', 84],
  ['H3 temperature high', 'P2', P, 'H3', '30.6 °C', 'alert at 30', 'Amaka F.', 41],
])
const closedTimes = [[1, '13:05'], [1, '10:40'], [1, '06:00'], [2, '15:22'], [3, '17:12'], [4, '09:10'], [5, '11:36'], [6, '14:20']]
const closed = [
  ...closedSeed.map((r, i) => ({ ...r, name: `ALM-${2269 - i * 3}`, raised: back(...closedTimes[i]) })),
  { ...active[0], name: 'ALM-2198', reading: '8.6 µg/L', by: 'Musa A.', raised: nov(14, '11:02'), lasted: 38 },
  ...older(closedSeed, 200, 9, 0.31, (i) => `ALM-${2190 - i * 2}`, (r, i, at) => ({ raised: at, lasted: r.lasted + (i * 7) % 40 })),
].map((r) => ({ ...r, state: 'Closed', area: placeOf(r.plant, r.source) }))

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
  ['IL-B1', 'RO conductivity high', B, 'AT-11', '40 µS/cm', 'The filler line', 4, oct(28, '09:00')],
  ['IL-B2', 'Turbidity high', B, 'AT-12', '4 NTU', 'The filler line', 5, oct(28, '09:20')],
  ['IL-O1', 'Deodorizer vacuum lost', O, 'PT-VAC', '8 mbar', 'Deodorizer feed', 3, oct(20, '15:00')],
  ['IL-R1', 'Metal detector reject', R, 'MD-1', '3 pieces', 'Bagger', 1, oct(12, '11:30')],
  ['IL-P1', 'House temperature high', P, 'H1 to H4', '33 °C', 'Starts every fan and calls the farm technician', 2, oct(8, '08:00')],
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
]

// Downtime
const stopSeed = rows(['at', 'lost', 'plant', 'where', 'reason', 'type', 'by', 'state'], [
  [today('08:14'), 32, K, 'All fillers', 'Quality hold, interlock IL-01', 'Unplanned', 'Automatic', 'Stopped'],
  [today('07:41'), 65, O, 'Expeller EX-3', 'Motor overload', 'Unplanned', 'Femi A.', 'Stopped'],
  [today('07:40'), 3, K, 'All fillers', '', 'Unplanned', 'Automatic', 'Over'],
  [today('07:21'), 6, K, 'F4', 'Film change or splice', 'Unplanned', 'Kemi E.', 'Over'],
  [today('07:05'), 9, R, 'Pre-cleaner', 'Screen blinding', 'Unplanned', 'Sule M.', 'Over'],
  [today('06:55'), 4, R, 'Husker H-1', '', 'Unplanned', 'Automatic', 'Over'],
  [today('06:40'), 4, K, 'F2', 'Jaw jam', 'Unplanned', 'Sani I.', 'Over'],
  [today('06:12'), 5, P, 'Egg grader', 'Egg grader jam', 'Unplanned', 'Amaka F.', 'Over'],
  [today('05:32'), 194, K, 'F9', 'Maintenance, jaw heater', 'Planned', 'Musa A.', 'Stopped'],
  [today('05:32'), 2, K, 'F7', '', 'Unplanned', 'Automatic', 'Over'],
  [today('05:10'), 7, B, 'BF-1', 'Power dip', 'Unplanned', 'Chidi O.', 'Over'],
  [today('02:10'), 14, K, 'F9', 'Seal temperature low', 'Unplanned', 'Ibrahim K.', 'Over'],
  [today('01:18'), 5, K, 'F3', '', 'Unplanned', 'Automatic', 'Over'],
])
const downtime = [
  ...stopSeed.map((r, i) => ({ ...r, name: `STOP-${1042 - i}`, state: r.state === 'Over' && !r.reason ? 'Needs a reason' : r.state })),
  ...older(stopSeed.filter((r) => r.reason && r.state === 'Over'), 196, 1, 0.15, (i) => `STOP-${1029 - i}`, (r, i) => ({ lost: 2 + (r.lost + i * 5) % 26 })),
].map((r) => ({ ...r, ended: r.state === 'Stopped' ? '' : plus(r.at, r.lost) }))

// Production
const products = { [K]: ['Pure water, 50 cl sachet', 'bags', 7200], [D]: ['Pure water, 50 cl sachet', 'bags', 6000], [B]: ['Bottled water, 75 cl', 'bottles', 18000], [O]: ['Refined soybean oil, bulk', 't', 8.4], [R]: ['Parboiled long grain, 50 kg', 'bags', 300], [P]: ['Table eggs, tray of 30', 'trays', 440] }
// Where a plant is in ERPNext: its Plant Floor and the warehouses its orders use.
const erpOf = (d) => ({ company: d.company, floor: d.plant_floor, source: d.source_warehouse, wip: d.wip_warehouse, finished: d.fg_warehouse, scrap: d.scrap_warehouse })
// Read from the plant each time, so a warehouse changed on the plant is used at once.
export const inERPNext = new Proxy({}, { get: (_, id) => erpOf(plantDocs[id]) })
const workstations = { [K]: ['Sachet line'], [D]: ['Sachet line'], [B]: ['Filler line'], [O]: ['Refinery', 'Bottling line'], [R]: ['Mill line'], [P]: ['Egg room'] }
export const lines = new Proxy(workstations, { get: (all, id) => all[id] ?? ['Line 1'] })
// What the Oil mill's second product line makes, from the first one's oil.
const bottled = ['Refined soybean oil, 1 L', 'cartons', 1800]
const run = (name, plant, shift, at, good, planned, rejects, oee, state) => ({ name, item: products[plant][0], unit: products[plant][1], plant, site: site[plant], shift, at, good, planned, done: Math.min(100, Math.round((good / planned) * 100)), rejects, oee, state, line: lines[plant][0] })
// A plant makes one order a day; the oldest runs share the oldest order.
const newest = { [K]: 412, [B]: 790, [R]: 233, [O]: 118, [P]: 51, [D]: 309 }
// Every run that is over had a work order of its own, numbered back from the newest.
const numbers = { ...newest }
const orderBefore = (plant) => `WO-${String(--numbers[plant]).padStart(4, '0')}`
const runs = [
  run('RUN-0412', K, 'Morning', today('06:00'), 1743, 7200, 1.4, 70, 'Stopped by trip'),
  run('RUN-0790', B, 'Morning', today('06:00'), 14200, 18000, 0.8, 82, 'Running'),
  run('RUN-0118', O, 'Morning', today('06:00'), 6.1, 8.4, 0.6, 61, 'Running'),
  run('RUN-0233', R, 'Morning', today('06:00'), 432, 600, 1.1, 88, 'Running'),
  run('RUN-0051', P, 'Morning', today('05:30'), 329, 440, 2.3, 79, 'Running'),
  run('RUN-0411', K, 'Night', nov(21, '22:00'), 4780, 7200, 1.9, 64, 'Completed'),
  run('RUN-0410', K, 'Afternoon', nov(21, '14:00'), 6935, 7200, 2.2, 86, 'Completed'),
  run('RUN-0409', K, 'Morning', nov(21, '06:00'), 5746, 7200, 1.7, 73, 'Completed'),
  run('RUN-0408', K, 'Night', nov(20, '22:00'), 7090, 7200, 1.5, 89, 'Completed'),
  run('RUN-0407', K, 'Afternoon', nov(20, '14:00'), 6770, 8000, 2.0, 78, 'Not posted'),
  ...Array.from({ length: 330 }, (_, i) => {
    const plant = [K, B, R, O, K, P, D][i % 7]
    const shift = ['Night', 'Afternoon', 'Morning'][i % 3]
    const planned = products[plant][2]
    const share = 0.72 + ((i * 37) % 27) / 100
    const good = plant === O ? Math.round(planned * share * 10) / 10 : Math.round(planned * share)
    return run(`RUN-0${String(406 - i).padStart(3, '0')}`, plant, shift, back(3 + Math.floor(i / 7), { Night: '22:00', Afternoon: '14:00', Morning: '06:00' }[shift]), good, planned, 0.6 + ((i * 7) % 19) / 10, Math.round(share * 92), 'Completed')
  }),
  ...[['RUN-0121', 'Morning', today('06:00'), 582, 0.7, 84, 'Running'], ['RUN-0120', 'Afternoon', nov(21, '14:00'), 1712, 0.9, 88, 'Completed'], ['RUN-0119', 'Morning', nov(21, '06:00'), 1655, 1.2, 85, 'Completed'], ['RUN-0117', 'Morning', nov(20, '06:00'), 1690, 0.8, 87, 'Completed']].map(([name, shift, at, good, rejects, oee, state]) => ({ ...run(name, O, shift, at, good, bottled[2], rejects, oee, state), item: bottled[0], unit: bottled[1], line: 'Bottling line' })),
].map((r, i) => {
  // A run is planned for its whole shift. It starts and ends when the line does.
  const planned_start = `${r.at.slice(0, 11)}${{ Morning: '06', Afternoon: '14', Night: '22' }[r.shift]}:00:00`
  const now = ['Running', 'Stopped by trip'].includes(r.state)
  const at = now ? r.at : plus(planned_start, (i * 11) % 34)
  const order = r.line === 'Bottling line' ? (now ? 'WO-0121' : 'WO-0120') : now ? { [K]: 'WO-0412', [B]: 'WO-0790', [O]: 'WO-0118', [R]: 'WO-0233', [P]: 'WO-0051' }[r.plant] : ''
  return { ...r, at, order, planned_start, planned_end: plus(planned_start, 480), ended: now ? '' : plus(planned_start, 480 - ((i * 17) % 46) + ((i * 7) % 28)) }
})
// A run is for what its work order asks: what came out of it, rounded down, once it is over.
for (const r of runs) if (r.ended && r.line !== 'Bottling line') {
  const size = 10 ** (Math.floor(Math.log10(r.good)) - 1)
  r.planned = +(Math.floor(r.good / size + 1e-9) * size).toFixed(1)
  r.done = 100
}
for (const r of [...runs].sort((x, y) => y.at.localeCompare(x.at))) r.order ||= orderBefore(r.plant)
const orderDates = { Today: '2026-11-22', Tomorrow: '2026-11-23', Yesterday: '2026-11-21' }
const itemCodes = { 'WO-0412': 'PW-50CL', 'WO-0118': 'RSO-BULK', 'WO-0790': 'BW-75CL', 'WO-0233': 'PLG-50', 'WO-0051': 'EGG-T30', 'WO-0309': 'PW-50CL' }
const daysBefore = (day, n) => new Date(Date.parse(day) - n * 86400000).toISOString().slice(0, 10)
const wo = (name, item, code, plant, made, planned, unit, due, state, days = 0) => ({ name, item, code, bom: `BOM-${code}-001`, plant, site: site[plant], made, planned, unit, done: Math.min(100, Math.round((made / planned) * 100)), start: daysBefore(due, days), due, state, warehouse: inERPNext[plant].finished })
const orders = [
  ...workOrders.map((w) => wo(w.id, w.item, itemCodes[w.id], w.plant, w.done, w.planned, w.unit, orderDates[w.due], w.status, { 'WO-0233': 2, 'WO-0309': 2, 'WO-0790': 1 }[w.id])),
  wo('WO-0413', 'Pure water, 50 cl sachet', 'PW-50CL', K, 0, 7200, 'bags', '2026-11-22', 'Not Started'),
  wo('WO-0052', 'Layer mash, bulk', 'FEED-LM', P, 1.2, 2, 't', '2026-11-22', 'In Process'),
  wo('WO-0414', 'Pure water, 50 cl sachet', 'PW-50CL', K, 0, 7200, 'bags', '2026-11-23', 'Not Started'),
  wo('WO-0791', 'Bottled water, 75 cl', 'BW-75CL', B, 0, 18000, 'bottles', '2026-11-23', 'Not Started'),
  wo('WO-0119', 'Refined soybean oil, bulk', 'RSO-BULK', O, 0, 8.4, 't', '2026-11-23', 'Not Started'),
  wo('WO-0121', 'Refined soybean oil, 1 L', 'RSO-1L', O, 582, 1800, 'cartons', '2026-11-22', 'In Process'),
  wo('WO-0122', 'Refined soybean oil, 5 L', 'RSO-5L', O, 0, 900, 'cartons', '2026-11-25', 'Not Started', 1),
  wo('WO-0120', 'Refined soybean oil, 1 L', 'RSO-1L', O, 5057, 5400, 'cartons', '2026-11-21', 'Completed', 1),
  wo('WO-0234', 'Parboiled long grain, 25 kg', 'PLG-25', R, 0, 800, 'bags', '2026-11-26', 'Not Started', 2),
  wo('WO-0310', 'Pure water, 50 cl sachet', 'PW-50CL', D, 0, 10000, 'bags', '2026-11-27', 'Not Started', 2),
  wo('WO-0053', 'Table eggs, tray of 30', 'EGG-T30', P, 0, 440, 'trays', '2026-11-23', 'Not Started'),
  // The ones that are done: what was ordered is what their run made, rounded down.
  ...runs.filter((r) => r.ended && r.line !== 'Bottling line').map((r) => {
    const code = { [K]: 'PW-50CL', [B]: 'BW-75CL', [R]: 'PLG-50', [O]: 'RSO-BULK', [P]: 'EGG-T30', [D]: 'PW-50CL' }[r.plant]
    // ERPNext has nothing yet of a run that it did not take.
    const posted = r.state === 'Completed'
    return { ...wo(r.order, r.item, code, r.plant, posted ? r.good : 0, r.planned, r.unit, r.ended.slice(0, 10), posted ? 'Completed' : 'In Process'), start: r.planned_start.slice(0, 10), run: r }
  }),
]

// Job cards: one an operation, on a workstation of the plant.
const operations = { [K]: [['Filling and sealing', 'Sachet line'], ['Bagging', 'Packing table']], [D]: [['Filling and sealing', 'Sachet line'], ['Bagging', 'Packing table']], [B]: [['Filling and capping', 'Filler line'], ['Labelling', 'Labeller']], [O]: [['Pressing', 'Press hall'], ['Refining', 'Refinery']], [R]: [['Milling', 'Mill line'], ['Bagging', 'Bagging scale']], [P]: [['Grading', 'Egg room'], ['Traying', 'Egg room']] }
const jobCards = orders.flatMap((o) =>
  (o.code === 'FEED-LM' ? [['Mixing', 'Feed mixer']] : /^RSO-\dL/.test(o.code) ? [['Bottling', 'Bottling line'], ['Packing in cartons', 'Bottling line']] : operations[o.plant]).map(([operation, workstation], i) => {
    const start = o.run ? plus(o.run.planned_start, i * 20) : `${o.start}T${i ? '07' : '06'}:00:00`
    const end = o.run ? plus(o.run.planned_end, i * 20) : o.start === o.due ? `${o.due}T${i ? '22' : '21'}:00:00` : `${o.due}T20:00:00`
    const made = o.state === 'Completed' ? o.made : i ? Math.floor(o.made * (o.unit === 't' ? 9.6 : 0.96)) / (o.unit === 't' ? 10 : 1) : o.made
    return { name: `JC-${o.name.slice(3)}${i ? '-2' : ''}`, order: o.name, item: o.item, plant: o.plant, site: o.site, operation, workstation, made, planned: o.planned, unit: o.unit, done: Math.min(100, Math.round((made / o.planned) * 100)), state: { 'In Process': o.name === 'WO-0412' ? 'On Hold' : 'Work In Progress', Completed: 'Completed' }[o.state] ?? 'Open', start, end, ended: o.run && o.state === 'Completed' ? plus(o.run.ended, i * 20) : o.state === 'Completed' ? plus(end, -40) : '' }
  }),
)

for (const o of orders) delete o.run
for (const o of orders) Object.assign(o, { job_cards: jobCards.filter((c) => c.order === o.name).length, runs: runs.filter((r) => r.order === o.name).length })

// Maintenance
const job = (name, title, machine, plant, kind, assigned, due, state) => ({ name, title, device: machine, machine, plant, site: site[plant], kind, assigned, start: daysBefore(due, { Preventive: 1, Planned: 1, Condition: 0, Breakdown: 0 }[kind]), due, state })
const jobs = [
  job('MNT-0080', 'Clean the membranes in place', 'RO-1', B, 'Preventive', 'Chidi O.', '2026-11-20', 'Overdue'),
  job('MNT-0087', 'Inspect motor and screw after the overload', 'EX-3', O, 'Breakdown', 'Femi A.', '2026-11-22', 'Open'),
  job('MNT-0089', 'Check the cooling pad pump and float', 'H3-PAD', P, 'Breakdown', 'Amaka F.', '2026-11-22', 'In progress'),
  job('MNT-0088', 'Replace the jaw heater, test 40 sachets', 'F9', K, 'Planned', 'Ibrahim K.', '2026-11-22', 'In progress'),
  job('MNT-0090', 'Backwash the carbon filter', 'CF-102', K, 'Condition', 'Ibrahim K.', '2026-11-22', 'Open'),
  job('MNT-0091', 'Refill antiscalant from MR-0193', 'DS-1', K, 'Planned', 'Ibrahim K.', '2026-11-22', 'Waiting for parts'),
  job('MNT-0085', 'Bearing check, every 500 h', 'W-2', R, 'Preventive', 'Sule M.', '2026-11-23', 'Open'),
  job('MNT-0092', 'Grease the elevator bearings', 'E-1', R, 'Preventive', 'Sule M.', '2026-11-25', 'Open'),
  job('MNT-0093', 'Service the generator, every 250 h', 'GEN-1', K, 'Preventive', 'Ibrahim K.', '2026-11-26', 'Open'),
  job('MNT-0094', 'Calibrate the lead analyser', 'AT-401', K, 'Preventive', 'Bola N.', '2026-11-28', 'Open'),
  ...Array.from({ length: 48 }, (_, i) => {
    const s = [['Replace the jaw heater', 'F3', K, 'Planned', 'Ibrahim K.'], ['Backwash the media filter', 'MMF-101', K, 'Preventive', 'Ibrahim K.'], ['Change the filler seals', 'BF-1', B, 'Preventive', 'Chidi O.'], ['Clear a blocked nipple line', 'H2', P, 'Breakdown', 'Amaka F.'], ['Change the husker rollers', 'H-1', R, 'Condition', 'Sule M.'], ['Clean the filter press cloths', 'FP-1', O, 'Preventive', 'Femi A.']][i % 6]
    return job(`MNT-00${pad(79 - i)}`, ...s, back(2 + i, '00:00').slice(0, 10), 'Done')
  }),
]

// Config versions, Koyo 1
const versions = rows(['name', 'title', 'by', 'state', 'at'], [
  ['v18', 'AT-401 alert limit 4 to 5 µg/L', 'Ngozi E.', 'Live', nov(18, '16:20')],
  ['v17', 'EM-1 power factor alert under 0.8', 'Ibrahim K.', 'Replaced', nov(12, '09:41')],
  ['v16', 'F1 to F10 jaw temperature alert under 130 °C', 'Ibrahim K.', 'Replaced', nov(3, '14:05')],
  ['v15', 'DP-102 shown in bar', 'Ngozi E.', 'Replaced', oct(24, '11:30')],
  ['v14', 'LT-901 diesel alert 25 to 30%', 'Ibrahim K.', 'Replaced', oct(15, '10:02')],
]).map((r) => ({ ...r, plant: K, site: site[K] }))

// Kiosks: what is saved on each one, with what its tablet last said.
const tablets = {
  'koyo-1-t02': ['Online', ago(4), 'v0.4.2'], 'koyo-1-t03': ['Online', ago(3), 'v0.4.2'], 'koyo-1-t05': ['Online', ago(6), 'v0.4.2'], 'koyo-1-t06': ['Online', ago(2), 'v0.4.2'],
  'oil-mill-t01': ['Online', ago(5), 'Browser'], 'plant-b-t01': ['Online', ago(4), 'Browser'], 'oil-mill-t03': ['Offline', today('07:12'), 'v0.4.1'], 'poultry-farm-t01': ['Online', ago(8), 'v0.4.2'], 'poultry-farm-t02': ['Online', ago(3), 'v0.4.2'],
}
export const kioskRow = (k) => {
  const [state = 'Not registered', seen = '', version = ''] = tablets[k.kiosk_code] ?? []
  return {
    name: k.kiosk_code, title: k.title, plant: k.plant, site: site[k.plant], place: k.place ?? '', tablet: k.tablet, runs: k.runs_on,
    positions: k.positions.join(', '), areas: k.areas.map((a) => areaTitle(k.plant, a)).join(', '), devices: k.areas.flatMap((a) => devicesIn(k.plant, a)).length, manages: k.areas.flatMap((a) => devicesIn(k.plant, a)), people: new Set(k.people.map((p) => p.user)).size, blocks: k.blocks.length, state, seen, version,
  }
}
const kiosks = Object.values(kioskDocs).filter((k) => site[k.plant]).map(kioskRow)
const positions = rows(['title', 'plant', 'after', 'role'], [
  ['Filling operator', K, 'Fillers F1 to F10', 'Machine Operator'],
  ['Quality engineer', K, 'Water from SP-1 to the sachet, held product', 'Quality Inspector'],
  ['Electrical engineer', K, 'Grid, generator, changeover switch and boards', 'Maintenance Technician'],
  ['Plant engineer', K, 'All equipment', 'Maintenance Technician'],
  ['Shift supervisor', K, 'The shift and its trips', 'Floor Supervisor'],
  ['House attendant', P, 'Houses H1 to H4', 'Machine Operator'],
  ['Quality engineer', P, 'Bird health, eggs, feed and drinking water', 'Quality Inspector'],
  ['Feed mill operator', P, 'Hammer mill, mixer and bins', 'Machine Operator'],
  ['Farm technician', P, 'Fans, pads, grader and generator', 'Maintenance Technician'],
  ['Farm supervisor', P, 'The shift and the flock plan', 'Floor Supervisor'],
  ['Bottling operator', O, 'Bottle filler and cartoner', 'Machine Operator'],
  ['Press operator', O, 'Cooker and expellers', 'Machine Operator'],
  ['Quality engineer', O, 'Refined oil, seed and cake', 'Quality Inspector'],
  ['Plant engineer', O, 'All equipment', 'Maintenance Technician'],
  ['Shift supervisor', O, 'The shift', 'Floor Supervisor'],
  ['Filler operator', B, 'Filler, labeller and shrink wrapper', 'Machine Operator'],
  ['Quality engineer', B, 'Water, bottles and held product', 'Quality Inspector'],
  ['Plant engineer', B, 'All equipment', 'Maintenance Technician'],
  ['Shift supervisor', B, 'The shift and its trips', 'Floor Supervisor'],
  ['Filling operator', D, 'Fillers F1 to F6', 'Machine Operator'],
  ['Quality engineer', D, 'Water, sachets and held product', 'Quality Inspector'],
  ['Plant engineer', D, 'All equipment', 'Maintenance Technician'],
  ['Shift supervisor', D, 'The shift and its trips', 'Floor Supervisor'],
  ['Mill operator', R, 'Husker to sorter', 'Machine Operator'],
  ['Quality engineer', R, 'Paddy, rice grade and metal', 'Quality Inspector'],
  ['Plant engineer', R, 'All equipment', 'Maintenance Technician'],
  ['Shift supervisor', R, 'The shift', 'Floor Supervisor'],
]).map((r) => ({ ...r, checks: workOf(r.plant, r.title).checks.length, records: workOf(r.plant, r.title).records.length, name: `${r.plant}-${r.title.toLowerCase().replaceAll(' ', '-')}` }))

// Straight from the library, the devices and the layouts, so the list can't tell another story.
const usedIn = (code) => allPlants().flatMap((p) => Object.values(devicesOfPlant(p))).filter((d) => d.symbol === code).length
const symbolRows = [
  ...Object.entries(kinds).map(([code, k]) => ({ name: code, kind: code, title: k.label, pack: 'Connections', owner: 'Built in', version: '', ports: null, reads: 'What it follows', used: allLayouts().filter((l) => l.connections.some((c) => c.kind === code)).length })),
  ...Object.values(symbols).map((s) => ({ name: `${s.symbol_code}-v${s.version}`, title: s.symbol_name, pack: s.pack, owner: s.is_standard ? 'Built in' : 'Your company', version: `v${s.version}`, ports: s.ports.length, reads: s.reads.join(', '), used: usedIn(s.symbol_code) })),
]

const urgency = { Tripped: 0, Offline: 1, Alert: 2, Running: 3 }
const plantRows = plants.map((p) => ({
  ...p, name: p.id, title: p.name, plant: p.id, urgency: urgency[p.status], industry: plantDocs[p.id].industry, company: plantDocs[p.id].company, head: plantDocs[p.id].plant_head, runs: plantDocs[p.id].runs_on, kiosks: kiosks.filter((k) => k.plant === p.id).length,
  alarms: p.status === 'Offline' ? null : active.filter((a) => a.plant === p.id).length,
  trips: trips.filter((t) => t.plant === p.id && !['Closed', 'Restarted'].includes(t.state)).length,
  holds: holds.filter((h) => h.plant === p.id && h.state !== 'Closed').length,
  stops: p.status === 'Offline' ? null : downtime.filter((d) => d.plant === p.id && d.at >= today('00:00')).length,
  link: p.status === 'Offline' ? 'Offline' : 'Live',
}))

// ---- The links between them, see links.js
const lineOfDevice = (plant, code) => (plant === O ? (/^(BF|CP|LB|CT)-/.test(code) ? 'Bottling line' : 'Refinery') : undefined)
const one = (d) => (Array.isArray(d) ? d[0] : d)
const lockOf = (t) => interlocks.find((l) => l.plant === t.plant && t.interlock.startsWith(l.name))
const rejects = rejectsOf(runs, shiftRows)
for (const run of runs) if (run.rejects) run.rejects = rejectedShare(run, rejects.filter((x) => x.run === run.name).reduce((n, x) => n + x.quantity, 0))
const stops = sites(downtime).map((s) => {
  const row = withDevice(s, s.where)
  return { ...row, shift: shiftAt(s.at).shift, run: runAt(runs, s.plant, s.at, lineOfDevice(s.plant, one(row.device)))?.name ?? '' }
})
const faults = faultsOf(jobs, shiftRows, site)
for (const x of faults) {
  jobs.find((j) => j.name === x.job).fault = x.name
  if (x.stop) stops.find((s) => s.name === x.stop).fault = x.name
}
// A hold names one run. A complaint comes later, so it takes the run before it.
const holdRun = (h) => runAt(runs, h.plant, h.at) ?? runs.filter((r) => r.plant === h.plant && r.at <= h.at).sort((a, b) => b.at.localeCompare(a.at))[0]
const heldRows = sites(holds).map((h, i) => ({ ...h, run: holdRun(h)?.name ?? '', item: holdRun(h)?.item ?? '', closed: h.state === 'Closed' ? plus(h.at, 1500 + ((i * 7) % 11) * 260) : '' }))
const tripRows = sites(trips).map((t) => {
  const lock = lockOf(t)
  return { ...t, device: deviceNamed(t.plant, / to /.test(lock?.source ?? '') ? t.reading : lock?.source) ?? '', run: runAt(runs, t.plant, t.at)?.name ?? '', restarted: t.state === 'Closed' ? plus(t.at, t.stopped) : '' }
})
const alarmRowsNow = [...active.map((a) => ({ ...a, cleared: a.state.startsWith('Cleared') ? today('08:32') : '' })), ...shelved, ...closed.map((a) => ({ ...a, cleared: plus(a.raised, a.lasted) }))].map((a) => ({ ...a, device: deviceNamed(a.plant, a.source) ?? '' }))

export const sampleLists = reactive({
  plants: plantRows,
  alarms: alarmRowsNow,
  trips: tripRows,
  interlocks: interlocks.map((l) => ({ ...l, trips: trips.filter((t) => t.plant === l.plant && t.interlock.startsWith(l.name)).length })),
  holds: heldRows,
  downtime: stops, rejects, production: runs, workOrders: orders, jobCards,
  items: itemRows, boms: bomRows,
  maintenance: jobs, faults: [], shifts: sites(shiftRows), devices: deviceRows(), tags: tagRows(), versions, kiosks, positions, symbols: symbolRows,
})
// A fault reads its status from its job, so it is added once the jobs are in place.
export const newFault = (row) => follow(row, () => sampleLists.maintenance)
sampleLists.faults = faults.map(newFault)
