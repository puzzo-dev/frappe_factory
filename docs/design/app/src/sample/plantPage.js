import { preview } from './preview'
import { sourceOf } from '@/data/hmi'

// What each plant page shows. A pinned tag is { tag, value, unit, limit, state }
// with state '' (in limits), 'alert', 'trip', 'old' or 'none' (never received).
const wave = (n, base, swing, seed, digits = 1) =>
  Array.from({ length: n }, (_, i) => +(base + swing * (Math.sin(i / 3.1 + seed) * 0.6 + Math.sin(i * 1.7 + seed * 2) * 0.4)).toFixed(digits))
const P = (tag, value, unit, limit, state = '', history = null) => ({ tag, value, unit, limit, state, history })
const hhmm = (m) => `2026-11-22T${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}:00`
// One reading every two minutes over the last hour, 07:46 to 08:46.
const hour = (values) => values.map((value, i) => ({ time: hhmm(466 + i * 2), value }))
const bars = (rows) => rows.map(([at, good]) => ({ hour: at, good }))

const leadTrip = [1.4, 1.5, 1.4, 1.6, 1.7, 1.9, 2.2, 2.6, 3.1, 3.9, 4.8, 5.9, 6.9, 7.7, 9.4, 9.1, 8.6, 7.9, 7.0, 6.1, 5.2, 4.5, 3.8, 3.3, 2.9, 2.6, 2.4, 2.3, 2.2, 2.1, 2.1]
const leadAlert = [1.4, 1.5, 1.4, 1.5, 1.6, 1.5, 1.6, 1.7, 1.8, 1.8, 1.9, 2.0, 2.1, 2.2, 2.3, 2.5, 2.6, 2.8, 2.9, 3.1, 3.3, 3.5, 3.8, 4.0, 4.3, 4.5, 4.8, 5.0, 5.2, 5.4, 5.6]
const leadRun = [...wave(30, 1.5, 0.25, 1), 1.4]

const koyo = (lead, state, history) => [
  P('AT-401 Lead', lead, 'µg/L', 'Alert 5, trip 8', state, history),
  P('AT-301 pH', '8.0', '', 'Band 7.8 to 8.3', '', wave(31, 8, 0.1, 2, 2)),
  P('AT-302 Conductivity', 186, 'µS/cm', 'Band 150 to 220', '', wave(31, 186, 6, 3, 0)),
  P('AT-303 Turbidity', 0.21, 'NTU', 'Trip at 4', '', wave(31, 0.21, 0.03, 4, 2)),
  P('UV-301 Intensity', 96, '%', 'Trip below 70', '', wave(31, 96, 1, 5, 0)),
  P('FT-201 Permeate', '6.0', 'm³/h', 'Recovery 55%', '', wave(31, 6, 0.2, 6)),
]
const koyoLimits = [
  { value: 8, label: 'Trip 8', color: 'red' },
  { value: 5, label: 'Alert 5', color: 'amber', dashed: true, labelPlacement: 'start-top' },
]
const koyoBase = {
  area: 'Treatment and filling',
  live: 'Live',
  power: [['Grid', 'Off since 07:40'], ['Generator', 'Running, 78 of 120 kW'], ['Diesel', '28%, 41 h left']],
  timeLeft: [['Raw water T1', '14 h', 58], ['Treated water T2', '3.1 h', 70], ['Diesel', '41 h', 28, true], ['Dosing chemicals', '22 h', 62], ['Sachet film', '1.5 days', 50]],
  more: [
    P('LT-101 Raw water', 58, '%', 'Alert under 25', '', wave(31, 58, 2, 7, 0)),
    P('LT-201 Permeate tank', 70, '%', 'Alert under 30', '', wave(31, 70, 2, 8, 0)),
    P('PT-201 HP pump', 12.6, 'bar', 'Band 10 to 15', '', wave(31, 12.6, 0.3, 9)),
    P('DP-102 Carbon filter', 1.3, 'bar', 'Alert at 1.2', 'alert', wave(31, 1.2, 0.08, 10, 2)),
    P('LT-901 Diesel', 28, '%', 'Alert under 30', 'alert', wave(31, 29, 1, 11, 0)),
  ],
}
const koyoShift = (stopped) => [
  { title: 'Good output', value: stopped ? 1743 : 2164, target: 2490, suffix: '', deltaCaption: 'Bags, plan to now', progress: { value: stopped ? 70 : 87 } },
  { title: 'Uptime', value: stopped ? 75 : 94, suffix: '%', deltaCaption: stopped ? '45 min lost, 32 to the trip' : '13 min lost' },
  { title: 'Rejects', value: 1.4, suffix: '%', deltaCaption: '500 sachets' },
]

export const samplePages = {
  'koyo-1': {
    states: {
      trip: {
        label: 'Stopped by a trip',
        ...koyoBase,
        status: 'Tripped',
        values: 'koyo-1.tripped',
        note: { theme: 'red', title: 'Filling stopped by the lead interlock at 08:14', description: 'AT-401 reached 9.4 µg/L against a trip limit of 8. Incoming water is diverted to T5.', action: 'Open trip', route: 'Trip', params: { trip: 'TRIP-0007' } },
        pins: koyo(9.4, 'trip', leadTrip.slice(0, 15)),
        shift: koyoShift(true),
        trend: { title: 'AT-401 lead', subtitle: 'µg/L, last hour', unit: 'µg/L', data: hour(leadTrip), limits: [...koyoLimits, { value: hhmm(494), axis: 'x', label: '08:14', color: 'red', dashed: true, labelPlacement: 'start-top' }] },
        output: { title: 'Good bags per hour', subtitle: 'This shift, stopped at 08:14', unit: 'bags', data: bars([['06:00', 800], ['07:00', 760], ['08:00', 183]]), plan: 900 },
      },
      alert: {
        label: 'Over an alert limit',
        ...koyoBase,
        counts: { alarms: 3, trips: 0, holds: 0 },
        status: 'Alert',
        values: 'koyo-1.alert',
        note: { theme: 'amber', title: 'AT-401 lead is over its alert limit', description: '5.6 µg/L against 5. Production continues. Take a grab sample within 15 min.', action: 'Open alarm', route: 'PlantAlarms' },
        pins: koyo(5.6, 'alert', leadAlert),
        shift: koyoShift(false),
        trend: { title: 'AT-401 lead', subtitle: 'µg/L, last hour', unit: 'µg/L', data: hour(leadAlert), limits: koyoLimits },
        output: { title: 'Good bags per hour', subtitle: 'This shift', unit: 'bags', data: bars([['06:00', 800], ['07:00', 760], ['08:00', 604]]), plan: 900 },
        alarms: [{ id: 'ALM-2295', priority: 2, title: 'AT-401 lead high', value: '5.6 µg/L', limit: 'alert at 5', by: '', raised: '08:42' }],
      },
      run: {
        label: 'Running',
        ...koyoBase,
        counts: { alarms: 2, trips: 0, holds: 0 },
        status: 'Running',
        values: 'koyo-1.running',
        pins: koyo(1.4, '', leadRun),
        shift: koyoShift(false),
        trend: { title: 'AT-401 lead', subtitle: 'µg/L, last hour', unit: 'µg/L', data: hour(leadRun), limits: koyoLimits },
        output: { title: 'Good bags per hour', subtitle: 'This shift', unit: 'bags', data: bars([['06:00', 800], ['07:00', 760], ['08:00', 604]]), plan: 900 },
        alarms: [],
      },
    },
  },
  'oil-mill': {
    states: {
      alert: {
        label: 'A machine is down',
        area: 'Pressing and refining',
        live: 'Live',
        status: 'Alert',
        values: 'oil-mill.alert',
        note: { theme: 'amber', title: 'Expeller EX-3 tripped on motor overload at 07:41', description: 'EX-1 and EX-2 carry the line at 67% of the seed rate.', action: 'Open alarm', route: 'PlantAlarms' },
        pins: [
          P('Seed feed', 2.7, 't/h', 'Plan 4.1', 'alert', [4.1, 4.0, 4.1, 4.1, 4.0, 4.1, 3.4, 2.8, 2.7, 2.7, 2.6, 2.7, 2.7]),
          P('Oil yield', 31.2, '%', 'Of seed weight', '', wave(31, 31.2, 0.5, 1)),
          P('Cooker', 105, '°C', 'Band 100 to 110', '', wave(31, 105, 1.4, 2, 0)),
          P('Deodorizer', 240, '°C', 'Band 235 to 245', '', wave(31, 240, 1.5, 3, 0)),
          P('Refined FFA', 0.05, '%', 'Limit 0.1', '', wave(31, 0.05, 0.005, 4, 3)),
          P('Refined oil tank', 62, '%', '18.6 of 30 t', '', wave(31, 61, 1, 5, 0)),
        ],
        more: [P('EX-1 current', 31, 'A', 'Trip at 40', '', wave(31, 31, 1, 6, 0)), P('EX-2 current', 30, 'A', 'Trip at 40', '', wave(31, 30, 1, 7, 0)), P('Vacuum', 3, 'mbar', 'Alert at 6', '', wave(31, 3, 0.2, 8))],
        shift: [
          { title: 'Oil', value: 6.1, target: 8.4, deltaCaption: 'Tonnes, plan for the shift', progress: { value: 73 } },
          { title: 'Uptime', value: 88, suffix: '%', deltaCaption: 'EX-3 down 1 h 05 min' },
          { title: 'Oil yield', value: 31.2, suffix: '%', deltaCaption: 'Of seed weight' },
        ],
        trend: { title: 'Seed feed', subtitle: 't/h, last hour', unit: 't/h', data: hour([...wave(15, 2.7, 0.08, 2), ...wave(16, 2.7, 0.08, 5)]), limits: [{ value: 3.5, label: 'Alert under 3.5', color: 'amber', dashed: true }] },
        output: { title: 'Oil per hour', subtitle: 'This shift', unit: 't', data: bars([['06:00', 2.6], ['07:00', 2.1], ['08:00', 1.4]]), plan: 2.8 },
        timeLeft: [['Seed in silo', '1.9 days', 70], ['Bleaching earth', '26 h', 30, true], ['1 L bottles', '3.2 days', 64]],
        // The figures of the second product line. The page's own are the first one's.
        lines: {
          bottled: {
            area: 'Bottling', note: null,
            pins: [
              P('Bottles this shift', 6990, '', '582 cartons of 12', '', null),
              P('Bottles', 42, '/min', 'Rated 45', '', wave(31, 42, 0.8, 2, 0)),
              P('Refined oil tank', 62, '%', '18.6 of 30 t', '', wave(31, 61, 1, 5, 0)),
            ],
            more: [],
            shift: [{ title: 'Cartons', value: 582, target: 1800, deltaCaption: 'Plan for the shift', progress: { value: 32 } }, { title: 'Uptime', value: 97, suffix: '%', deltaCaption: '1 stop, label roll 5 min' }, { title: 'Rejects', value: 0.7, suffix: '%', deltaCaption: '49 bottles' }],
            trend: { title: 'Bottles a minute', subtitle: 'Last hour', unit: '/min', data: hour(wave(31, 42, 0.8, 2, 0)), limits: [], min: 35, max: 50 },
            output: { title: 'Cartons per hour', subtitle: 'This shift', unit: 'cartons', data: bars([['06:00', 205], ['07:00', 214], ['08:00', 163]]), plan: 225 },
            timeLeft: [['1 L bottles', '3.2 days', 64], ['Caps', '4.5 days', 70], ['Labels', '1.6 days', 38], ['Cartons', '2.4 days', 52]],
          },
        },
      },
    },
  },
  'plant-b': {
    states: {
      alert: {
        label: 'Over an alert limit',
        area: 'Treatment and bottling',
        live: 'Live',
        status: 'Alert',
        values: 'plant-b.alert',
        note: { theme: 'amber', title: 'RO-1 salt rejection is 96.1%, under the 97% alert', description: 'Permeate is still in spec, so bottling continues. The membrane clean MNT-0080 is 2 days overdue.', action: 'Open alarm', route: 'PlantAlarms' },
        pins: [
          P('Bottles today', 14200, '', '1,183 packs of 12', '', null),
          P('RO salt rejection', 96.1, '%', 'Alert under 97', 'alert', [97.6, 97.5, 97.4, 97.3, 97.2, 97.1, 97.0, 96.8, 96.6, 96.4, 96.3, 96.2, 96.1]),
          P('Permeate conductivity', 14, 'µS/cm', 'Alert at 20, trip at 40', '', wave(31, 14, 0.8, 2, 0)),
          P('Turbidity', 0.12, 'NTU', 'Alert at 1, trip at 4', '', wave(31, 0.12, 0.01, 3, 2)),
          P('Filler rate', 2950, '/h', 'Rated 3,000', '', wave(31, 2950, 40, 4, 0)),
          P('Treated water T2', 58, '%', '5.8 of 10 m³', '', wave(31, 58, 2, 5, 0)),
        ],
        more: [P('Feed pressure', 13.1, 'bar', 'Band 10 to 15', '', wave(31, 13.1, 0.2, 6)), P('UV intensity', 94, '%', 'Trip below 70', '', wave(31, 94, 1, 7, 0))],
        shift: [
          { title: 'Bottles', value: 9860, target: 11000, deltaCaption: 'Plan for the shift', progress: { value: 90 } },
          { title: 'Uptime', value: 94, suffix: '%', deltaCaption: '1 stop, power dip 7 min' },
          { title: 'Rejects', value: 0.8, suffix: '%', deltaCaption: '79 bottles' },
        ],
        trend: { title: 'RO salt rejection', subtitle: '%, last hour', unit: '%', data: hour(wave(31, 96.2, 0.15, 1, 2)), limits: [{ value: 97, label: 'Alert under 97', color: 'amber', dashed: true }], min: 95, max: 98 },
        output: { title: 'Bottles per hour', subtitle: 'This shift', unit: 'bottles', data: bars([['06:00', 2940], ['07:00', 2610], ['08:00', 2230]]), plan: 3000 },
        timeLeft: [['Preforms and caps', '2.1 days', 52], ['Labels', '3.4 days', 68], ['Shrink film', '19 h', 22, true], ['Diesel', '61 h', 55]],
      },
    },
  },
  'rice-mill': {
    states: {
      run: {
        label: 'Running',
        area: 'Milling line',
        live: 'Live',
        status: 'Running',
        values: 'rice-mill.running',
        pins: [
          P('Paddy intake', 6.2, 't/h', 'Plan 6.0', '', wave(31, 6.2, 0.2, 1)),
          P('Head rice yield', 64.5, '%', 'Band 62 to 68', '', wave(31, 64.5, 0.6, 2)),
          P('Broken', 7.8, '%', 'Alert above 10', '', wave(31, 7.8, 0.4, 3)),
          P('Dryer moisture', 13.8, '%', 'Band 13 to 14.5', '', wave(31, 13.8, 0.2, 4)),
          P('W-2 motor load', 96, '%', 'Alert above 95', 'alert', [88, 89, 90, 90, 91, 92, 93, 93, 94, 95, 95, 96, 96]),
          P('Husk to boiler', 1.3, 't/h', 'Fuel for D-1', '', wave(31, 1.3, 0.05, 6, 2)),
        ],
        more: [P('Silo S-2', 92, '%', 'Alert at 90', 'alert', wave(31, 91, 1, 7, 0)), P('Sorter reject', 1.1, '%', 'Alert at 2', '', wave(31, 1.1, 0.1, 8, 2))],
        shift: [
          { title: 'Milled rice', value: 21.6, target: 30, deltaCaption: 'Tonnes, plan for the shift', progress: { value: 72 } },
          { title: 'Uptime', value: 96, suffix: '%', deltaCaption: '1 stop, 9 min' },
          { title: 'Head rice yield', value: 64.5, suffix: '%', deltaCaption: 'Band 62 to 68' },
        ],
        trend: { title: 'W-2 motor load', subtitle: '%, last hour', unit: '%', data: hour([...wave(6, 92, 0.6, 1), ...wave(25, 95.8, 0.6, 2)]), limits: [{ value: 95, label: 'Alert 95', color: 'amber', dashed: true, labelPlacement: 'start-top' }], min: 85, max: 100 },
        output: { title: 'Milled rice per hour', subtitle: 'This shift', unit: 't', data: bars([['06:00', 8.1], ['07:00', 7.4], ['08:00', 6.1]]), plan: 8.5 },
        timeLeft: [['Paddy in silos', '9.5 h', 62], ['50 kg bags', '1.8 days', 45], ['Diesel', '33 h', 24, true]],
      },
    },
  },
  'poultry-farm': {
    states: {
      alert: {
        label: 'Over an alert limit',
        area: 'Layer houses and egg room',
        live: 'Live',
        status: 'Alert',
        values: 'poultry-farm.alert',
        note: { theme: 'amber', title: 'House H3 is at 31.8 °C with all 6 fans and the cooling pad on', description: 'Heat stress cuts the lay rate. Check the pad pump and the drinker flow.', action: 'Open alarm', route: 'PlantAlarms' },
        pins: [
          P('Eggs today', 9870, '', '329 trays of 30', '', null),
          P('Lay rate', 88.4, '%', '14,960 birds in lay', '', wave(31, 88.4, 0.5, 1)),
          P('H3 temperature', 31.8, '°C', 'Alert above 30', 'alert', [27.6, 27.9, 28.3, 28.8, 29.2, 29.7, 30.1, 30.6, 31.0, 31.3, 31.5, 31.7, 31.8]),
          P('H3 ammonia', 14, 'ppm', 'Alert above 25', '', wave(31, 14, 1, 3, 0)),
          P('Feed per bird', 112, 'g/day', 'Band 105 to 120', '', wave(31, 112, 2, 4, 0)),
          P('Water per bird', 228, 'ml/day', 'About 2× feed', '', wave(31, 228, 5, 5, 0)),
        ],
        more: [P('H1 temperature', 24.6, '°C', 'Alert above 30', '', wave(31, 24.6, 0.3, 6)), P('H2 temperature', 25.1, '°C', 'Alert above 30', '', wave(31, 25.1, 0.3, 7)), P('Feed bin FB-1', 18, '%', 'Alert under 20', 'alert', wave(31, 19, 1, 8, 0))],
        shift: [
          { title: 'Eggs', value: 9870, target: 13200, deltaCaption: 'Plan for the day', progress: { value: 75 } },
          { title: 'Mortality today', value: 3, suffix: ' birds', deltaCaption: '0.02% of the flock' },
          { title: 'Feed used today', value: 1.1, target: 1.7, deltaCaption: 'Tonnes' },
        ],
        trend: { title: 'H3 temperature', subtitle: '°C, last hour', unit: '°C', data: hour(Array.from({ length: 31 }, (_, i) => +(28.4 + 3.4 * (1 - Math.exp(-i / 11)) + Math.sin(i) * 0.08).toFixed(1))), limits: [{ value: 30, label: 'Alert 30', color: 'amber', dashed: true, labelPlacement: 'start-top' }], min: 26, max: 34 },
        output: { title: 'Eggs per hour', subtitle: 'Today', unit: 'eggs', data: bars([['06:00', 4210], ['07:00', 3630], ['08:00', 2030]]), plan: 4400 },
        timeLeft: [['Feed in bin', '7 h', 18, true], ['Maize in silo', '4.2 days', 42], ['Egg trays', '2.5 days', 50], ['Diesel', '52 h', 48]],
      },
    },
  },
  'plant-d': {
    states: {
      offline: {
        label: 'Offline',
        area: 'Treatment and filling',
        live: 'Last data 05:34',
        status: 'Offline',
        values: 'plant-d.offline',
        note: { theme: 'gray', icon: 'lucide-wifi-off', title: 'No data for 3 h 12 min', description: 'Last heard at 05:34 over Starlink, and the 4G backup shows no signal. The plant keeps running on its own box and sends the gap when the link returns.', action: 'Open devices', route: 'PlantDevices' },
        pins: [
          P('AT-401 Lead', 1.4, 'µg/L', 'At 05:34', 'old'),
          P('Bags so far', null, '', '', 'none'),
          P('Raw water T1', 62, '%', 'At 05:34', 'old'),
          P('Treated water T2', 48, '%', 'At 05:34', 'old'),
          P('Diesel', 35, '%', 'At 05:34', 'old'),
          P('UV-301 Intensity', 95, '%', 'At 05:34', 'old'),
        ],
        more: [],
        shift: [
          { title: 'Bags', value: null },
          { title: 'Uptime', value: null },
          { title: 'Rejects', value: null },
        ],
        trend: { title: 'AT-401 lead', subtitle: 'µg/L, last hour', unit: 'µg/L', data: [], limits: [] },
        output: { title: 'Good bags per hour', subtitle: 'This shift', unit: 'bags', data: [], plan: 0 },
        timeLeft: [['Raw water T1', 'At 05:34', 62], ['Sachet film', 'At 05:34', 40], ['Diesel', 'At 05:34', 35]],
      },
    },
  },
}

const koyoD = samplePages['plant-d'].states.offline
samplePages['plant-d'].states.connecting = {
  ...koyoD,
  label: 'Waiting for first data',
  live: 'Waiting for first data',
  status: 'Connecting',
  values: 'plant-d.connecting',
  note: { theme: 'blue', title: 'Waiting for the first data from OpsEdge D1', description: 'If nothing arrives in 5 minutes, look at the plant’s Connector settings.', action: 'Open devices', route: 'PlantDevices' },
  pins: koyoD.pins.map((p) => ({ ...p, value: null, limit: '', state: 'none' })),
  timeLeft: koyoD.timeLeft.map(([n]) => [n, '—', 0]),
}
const oil = samplePages['oil-mill'].states.alert
samplePages['oil-mill'].states.delayed = {
  ...oil,
  label: 'Values arriving late',
  live: 'Delayed 1 min 40 s',
  values: 'oil-mill.late',
  note: { theme: 'amber', title: 'Values are 1 min 40 s old', description: 'OpsEdge O1 is connected but slow, with 1,200 messages waiting. Alarms at the plant still fire on time.', action: 'Open devices', route: 'PlantDevices' },
}
const bottles = samplePages['plant-b'].states.alert
samplePages['plant-b'].states.down = {
  ...bottles,
  label: 'ThingsBoard does not answer',
  live: 'Last data 08:21',
  status: 'Offline',
  values: 'plant-b.down',
  note: { theme: 'red', icon: 'lucide-wifi-off', title: 'ThingsBoard has sent nothing since 08:21', description: 'Alarms from this plant can’t arrive until it answers. Watch the machines at the plant, and check the server or its link.', action: 'Open connector', route: 'PlantSettings', query: { tab: 'connector' } },
  pins: bottles.pins.map((p) => ({ ...p, limit: 'At 08:21', state: 'old', history: null })),
}
samplePages['rice-mill'].states.nolayout = { ...samplePages['rice-mill'].states.run, label: 'No layout yet', values: null }

// The plant's own state, or the one picked under Preview in the account menu.
// A plant that was added here has sent nothing yet.
const nothing = (plant, source = sourceOf(plant)) => ({
  label: 'Waiting for first data', live: 'Waiting for first data', status: 'Connecting', values: null, pins: [], more: [], timeLeft: [],
  note: { theme: 'blue', title: `Waiting for the first data from ${source}`, description: 'The page fills in with the first readings that arrive.', action: 'Open devices', route: 'PlantDevices' },
  shift: ['Good output', 'Uptime', 'Rejects'].map((title) => ({ title, value: null })),
  trend: { title: 'First pinned tag', subtitle: 'No reading yet', data: [], limits: [] },
  output: { title: 'Good output per hour', subtitle: 'No run yet', data: [], plan: 0 },
})
export const pageOf = (plant) => samplePages[plant] ?? { states: { connecting: nothing(plant) } }
export const sampleState = (plant) => {
  const { states } = pageOf(plant)
  return states[preview.state] ?? Object.values(states)[0]
}
