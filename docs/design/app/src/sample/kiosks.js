// What each tablet shows on 22 Nov 2026 at 08:46, by block id, and the forms
// behind its buttons.
import { tagsOfPlant, valuesOf } from '@/data/hmi'
import { number } from '@/utils/format'

const f = (label, type, value, more = {}) => ({ label, type, value, ...more })
const pick = (label, value, options, more = {}) => ({ label, type: 'pick', value, options, wide: true, ...more })
const sel = (label, value, others = [], more = {}) => f(label, 'select', value, { options: [...new Set([value, ...others])], ...more })
const need = { required: true }
const M = (name, state, theme, main, second, more) => ({ name, state, theme, main, second, ...more })
const R = (title, note, badge, action, more) => ({ name: title, title, note, badge, action, ...more })
const go = (label, form, row) => ({ label, form, row })

export const people = {
  'Kemi E.': { user: 'kemi.e@koyo1.ng', until: '1 Dec' }, 'Sani I.': { user: 'sani.i@koyo1.ng', until: '30 Nov' }, 'Yusuf B.': { user: 'yusuf.b@koyo1.ng', first: true },
  'Grace O.': { user: 'grace.o@koyo1.ng', until: '29 Nov' }, 'Musa A.': { user: 'musa.a@koyo1.ng', until: '1 Dec' }, 'Ibrahim K.': { user: 'ibrahim.k@koyo1.ng', until: '30 Nov' },
  'Uche N.': { user: 'uche.n@koyofarm.ng', until: '1 Dec' }, 'Zubair B.': { user: 'zubair.b@koyooil.ng', until: '28 Nov' },
}

// Readings come from the same tags and values as the plant drawing.
const tag = (plant, values) => (code) => {
  const t = tagsOfPlant(plant)[code] ?? { 'AT-302.COND': { label: 'Conductivity', unit: 'µS/cm', value: 186, note: 'Band 150 to 220' }, 'AT-303.TURB': { label: 'Turbidity', unit: 'NTU', value: 0.21, note: 'Trip at 4' } }[code]
  const value = t.value ?? valuesOf(values).tags[code]?.value
  const note = t.note ?? (t.lo != null && t.hi != null ? `Band ${t.lo} to ${t.hi}` : t.hi_hi != null ? `Trip at ${t.hi_hi}` : t.hi != null ? `Alert at ${t.hi}` : '')
  return { title: t.label, value, suffix: t.unit === '%' || t.unit === '°C' ? t.unit : ` ${t.unit}`, deltaCaption: note }
}
const reads = (plant, values, codes, fix = {}) => codes.map((c) => ({ ...tag(plant, values)(c), ...fix[c] }))

const trip = { theme: 'red', title: 'Line stopped by the lead interlock at 08:14', text: 'Do not restart. The supervisor is running the recovery steps.' }
const fillers = (from, good) => good.map((g, i) => M(`F${from + i}`, 'Stopped', 'gray', `${number(g)} sachets`, '0 an hour'))
const samples = {
  'koyo-1-t02': { place: 'Fillers F1 to F5', message: trip, fillers: fillers(1, [3486, 3445, 3404, 3363, 3322]), why: { title: 'Why did all fillers stop at 07:40?', note: 'Stopped for 3 min. 1 of 2 stops without a reason.', picked: null } },
  'koyo-1-t03': { place: 'Fillers F6 to F10', message: trip, fillers: [...fillers(6, [3281, 3240, 3199]), M('F9', 'In repair', 'amber', '1,204 sachets', 'MNT-0088'), ...fillers(10, [3117])], why: { title: 'Why did all fillers stop at 07:40?', note: 'Stopped for 3 min. 1 of 3 stops without a reason.', picked: null } },
  'koyo-1-t05': {
    place: 'All machines',
    message: { theme: 'red', title: 'Filling stopped by the lead interlock at 08:14, TRIP-0007', text: 'No repair is open on this trip. Leave key KS-401: the shift supervisor resets it after QA releases the line.' },
    machines: [M('P-101', 'Running', 'green', '10.9 m³/h', 'Borehole pump'), M('CF-102', 'Alert', 'amber', '1.3 bar', 'Carbon filter, backwash at 1.2'), M('RO-1', 'Running', 'green', '6.0 m³/h', 'Reverse osmosis, 58% recovered'), M('UV-301', 'Running', 'green', '96%', 'UV unit, lamp at 6,920 h'), M('DS-1', 'Low stock', 'amber', '38 L', 'Antiscalant, lasts 22 h'), M('GEN-1', 'Running', 'green', '78 kW', 'Generator, 41 h of diesel left'), M('F9', 'In repair', 'blue', '3 h 14 min', 'Filler, MNT-0088'), M('IX-501', 'Running', 'green', '12% used', 'Resin column on T5')],
    jobs: [R('F9, replace the jaw heater, test 40 sachets', 'MNT-0088, planned by Musa A.', ['In progress', 'blue'], go('Finish job', 'finish')), R('CF-102, backwash the carbon filter', 'MNT-0090, due 16:00', ['Open', 'gray'], go('Start job')), R('DP-1, refill antiscalant', 'MNT-0091, 2 drums are on the way', ['Waiting for parts', 'amber'], go('Start job'))],
    alarms: [R('DP-102 carbon filter pressure drop is high', '1.3 bar since 07:52', ['P3', 'gray'], go('Acknowledge')), R('Diesel for less than 48 h', '41 h left. Acknowledged by Musa A.', ['P3', 'gray']), R('F9 jaw temperature low', 'Shelved while MNT-0088 is open', ['Shelved', 'gray'])],
  },
  'koyo-1-t06': {
    place: 'Analysers and holds',
    message: { theme: 'amber', title: 'TRIP-0007 waits for you: sample 2 is due now', text: 'Sample 1 at 08:36 read 2.1 µg/L. Take sample 2 at SP-1. The line stays stopped until you release it.', action: go('Record sample 2', 'sample') },
    analysers: reads('koyo-1', 'koyo-1.tripped', ['AT-401.LEAD', 'AT-302.COND', 'AT-303.TURB', 'UV-301.INT'], { 'AT-401.LEAD': { value: 2, title: 'Lead after UV', deltaCaption: 'Under 3 for 8 of 10 min' }, 'UV-301.INT': { deltaCaption: 'Trip under 70' } }),
    held: [R('L1, 100 bags', '2,000 sachets, 07:56 to 08:03. 2 of 3 tests pass, 1 is at the outside lab.', ['Waiting', 'amber'], go('Decide', 'decide', 'L1')), R('L2, 156 bags and 14 sachets', '3,134 sachets, 08:03 to 08:14. S-3 read 6.8 µg/L.', ['Failed', 'red'], go('Decide', 'decide', 'L2')), R('L3, 2.3 m³ in T5', 'Not filled yet. The template says reprocess through IX-501.', ['Reprocess', 'blue'], go('Decide', 'decide', 'L3'))],
    checks: [R('Lead at SP-1', 'Every 2 h, under 5 µg/L. Paused during the trip.', ['Paused', 'gray']), R('Fill volume', '10 sachets a filler, 490 to 510 ml. Passed at 07:30.', ['Due 09:30', 'gray'], go('Start', 'measure')), R('Seal and leak', '10 sachets a filler. Passed at 06:30.', ['Due 10:30', 'gray'], go('Start', 'measure')), R('Coliform plate', '2 sachets to the lab. Passed yesterday.', ['Due 11:00', 'gray'], go('Start', 'measure'))],
  },
  'poultry-farm-t01': {
    place: 'Houses H1 to H4',
    message: { theme: 'red', title: 'House H3 is at 31.8 °C', text: 'All 6 fans and the cooling pad are on. Check the pad pump and the drinkers.', action: go('Checked') },
    houses: [M('H1', 'Good', 'green', '24.6 °C', '5,000 birds, laying 91%'), M('H2', 'Good', 'green', '25.1 °C', '5,000 birds, laying 89%'), M('H3', 'Hot', 'red', '31.8 °C', '4,960 birds, laying 84%'), M('H4', 'Empty', 'gray', 'Cleaning', 'Next flock 1 Dec')],
    eggs: [{ name: 'H1', last: 116, value: 118 }, { name: 'H2', last: 113, value: 112 }, { name: 'H3', last: 108, value: 99 }],
    round: [true, true, false, false],
    jobs: [R('H3, check the cooling pad pump and float', 'MNT-0089, breakdown', ['In progress', 'blue'], go('Finish job', 'finish'))],
  },
  'poultry-farm-t02': {
    place: 'All houses',
    message: { theme: 'amber', title: 'QH-0032 waits for you: check eggs from House H3', text: 'The house has been over 30 °C since 08:05. 41 trays stay on hold until you check 10 eggs and decide.', action: go('Check the eggs', 'eggs') },
    flock: [M('H1', 'Good', 'green', '1 dead', 'Laying 91%, 112 g feed a bird'), M('H2', 'Good', 'green', 'None dead', 'Laying 89%, 114 g feed a bird'), M('H3', 'Eats less', 'amber', '2 dead', 'Laying 84%, 98 g feed a bird'), M('H4', 'Empty', 'gray', 'No birds', 'Swab due 30 Nov')],
    checks: [R('Egg quality, House H3', '10 eggs, asked for by QH-0032', ['Due now', 'amber'], go('Start', 'eggs')), R('Drinking water, 3 houses', 'Chlorine 2 to 4 ppm, pH 6 to 7.5', ['Due 10:00', 'gray'], go('Start', 'measure')), R('Feed batch FB-118', 'Aflatoxin 20 ppb or less', ['Before use', 'gray'], go('Start', 'measure')), R('Egg quality, H1 and H2', '07:20 and 07:35, every egg passed', ['Passed', 'green'])],
    held: [R('41 trays from House H3', '1,230 eggs, collected since 08:05. Needs the egg check.', ['Waiting', 'amber'], go('Decide', 'decide', 'H3'))],
    vaccines: [R('ND and IB, House H1', '5,000 birds, in the drinking water', ['24 Nov', 'gray']), R('Fowl pox, House H2', '5,000 birds, wing web', ['2 Dec', 'gray'])],
  },
  'oil-mill-t03': {
    place: 'All machines', values: 'oil-mill.alert',
    message: { theme: 'red', title: 'EX-3 tripped on motor overload at 07:41', text: 'EX-1 and EX-2 carry the line at 67% of the seed rate.' },
    readings: reads('oil-mill', 'oil-mill.alert', ['TT-CK', 'EX-1.AMPS', 'EX-2.AMPS', 'TT-DO', 'PT-VAC']),
    jobs: [R('EX-3, inspect the motor and the screw', 'MNT-0087, opened by the 07:41 trip', ['In progress', 'blue'], go('Finish job', 'finish')), R('Deodorizer, clean the steam ejector', 'MNT-0095, due 24 Nov', ['Open', 'gray'], go('Start job'))],
    alarms: [R('EX-3 overload trip', '48 A against 40, at 07:41', ['P2', 'amber'], go('Acknowledge')), R('Seed feed under plan', '2.7 of 4.1 t/h since 07:42', ['P3', 'gray'], go('Acknowledge'))],
  },
  'oil-mill-t01': { place: 'Bottling line', message: null, line: [M('BF-1', 'Running', 'green', '6,998 bottles', '42 a minute'), M('CP-1', 'Running', 'green', '6,995 bottles', '42 a minute'), M('LB-1', 'Running', 'green', '6,990 bottles', '42 a minute'), M('CT-1', 'Running', 'green', '582 cartons', '3 a minute')], why: null },
  'plant-b-t01': {
    place: 'Bottle line', message: { theme: 'amber', title: 'RO-1 salt rejection is 96.1%, under the 97% alert', text: 'The water to the filler is still in spec. Keep bottling.' },
    line: [M('BF-1', 'Running', 'green', '14,200 bottles', '49 a minute'), M('CV-1', 'Running', 'green', '14,190 bottles', '49 a minute'), M('LB-1', 'Running', 'green', '14,130 bottles', '49 a minute'), M('SW-1', 'Running', 'green', '1,177 packs', '4 a minute')],
    readings: reads('plant-b', 'plant-b.alert', ['AT-11.COND', 'AT-12.TURB', 'PT-11']),
    checks: [R('Cap and leak', '10 bottles, pass or fail', ['Due now', 'amber'], go('Start', 'measure')), R('Label and date code', '5 bottles, 08:10', ['Passed', 'green'])], why: null,
  },
  'lagos-bakery-ovens': {
    place: 'Ovens O1 to O3',
    message: { theme: 'amber', title: 'Oven O2 is 12 °C under its set point', text: 'Bake 3 minutes longer, or call the plant engineer.' },
    ovens: [M('O1', 'Running', 'green', '221 °C', '9 min left'), M('O2', 'Under set point', 'amber', '208 °C', '14 min left'), M('O3', 'Off', 'gray', 'Off', 'Next batch 09:20')],
    loaves: [{ name: 'O1', last: 160, value: 640 }, { name: 'O2', last: 128, value: 512 }],
    checks: [R('Core temperature, O1', '3 loaves, 93 to 98 °C', ['Due now', 'amber'], go('Start', 'measure')), R('Crust and shape, O1', '3 loaves, even color, no split', ['Due now', 'amber'], go('Start', 'measure'))],
  },
}
const released = {
  message: { theme: 'green', title: 'Both samples passed: you can release the line', text: 'TRIP-0007 read 2.1 and 1.8 µg/L, both under 3. Whoever releases the line can’t also restart it.', action: go('Release the line', 'release') },
}
// `state` is one moment of the same tablet: released, offline.
export const kioskSample = (code, state) => {
  const s = samples[code] ?? {}
  if (state === 'released') return { ...s, ...released }
  return s
}
kioskSample.states = { released: 'Both samples passed', offline: 'No internet', retry: 'The box does not answer', idle: 'Nobody taps for 9 min' }

// ---- Forms. A saved entry carries the person signed in. `test` is what a check
// measures and the limits it passes between; `kioskWork.js` says what a save changes.
const by = (who) => `Saved as ${who}`
const T = (columns, rows) => ({ columns, rows: rows.map((r) => ({ name: r[0], ...Object.fromEntries(columns.map((c, i) => [c.key, r[i]])), options: Object.fromEntries(columns.filter((c) => c.options).map((c) => [c.key, c.options])) })) })
const eggs = T(
  [{ key: 'egg', label: 'Egg', width: '3rem', phone: true }, { key: 'weight', label: 'Weight, g', type: 'input', width: 1 }, { key: 'shell', label: 'Shell, mm', type: 'input', width: 1 }, { key: 'white', label: 'White, HU', type: 'input', width: 1 }, { key: 'yolk', label: 'Yolk', type: 'select', options: ['Pale', 'Good', 'Dark'], width: 1 }, { key: 'clean', label: 'Clean and whole', type: 'switch', width: 1 }],
  [[1, 60, 0.31], [2, 58, 0.29], [3, 61, 0.3], [4, 62, 0.31], [5, 59, 0.29], [6, 60, 0.3], [7, 58, 0.3], [8, 61, 0.31], [9, 60, 0.29], [10, 61, 0.3]].map(([e, w, s], i) => [String(e), String(w), s.toFixed(2), String(75 + (i % 4)), 'Good', true]),
)
export const tests = {
  'Fill volume': [['Lightest of 10, ml', 490, 510], ['Heaviest of 10, ml', 490, 510]],
  'Seal and leak': [['Sachets that leak, of 10', 0, 0]],
  'Coliform plate': 'lab',
  'Drinking water, 3 houses': [['Chlorine, lowest house, ppm', 2, 4], ['pH', 6, 7.5]],
  'Feed batch FB-118': [['Aflatoxin, ppb', 0, 20]],
  'Core temperature, O1': [['Coolest of 3 loaves, °C', 93, 98]],
  'Crust and shape, O1': [['Loaves with a split or pale crust, of 3', 0, 0]],
}
const between = (lo, hi) => (lo === hi ? `Must be ${lo}` : lo ? `${lo} to ${hi} passes` : `${hi} or less passes`)
const why = { koyo: ['Seal leak', 'Under-fill', 'Over-fill', 'Film misprint', 'No date code', 'Other'], lagos: ['Too hot', 'Too long', 'Oven stopped', 'Other'], oil: ['Under-fill', 'Cap loose', 'Label crooked', 'Dented bottle', 'Leaks', 'Other'] }
const unit = { koyo: 'sachets', lagos: 'loaves', oil: 'bottles' }
const factory = (kiosk) => kiosk.split('-')[0]
const some = (list) => (list.length ? list : ['All machines'])
export const kioskForms = {
  rejects: ({ kiosk, machines }, who) => ({ title: factory(kiosk) === 'lagos' ? 'Log burnt loaves' : 'Log rejects', save: 'Save rejects', done: (v) => `${v['How many']} rejects saved on ${v.Machine}`, size: '2xl', note: by(who), sections: [{ fields: [pick('Machine', some(machines)[0], some(machines), need), pick('Why', null, why[factory(kiosk)] ?? why.koyo, need), f('How many', 'number', '', { ...need, description: `In ${unit[factory(kiosk)] ?? 'units'}. Taken off the good output of this run` })] }] }),
  fault: ({ machines }, who) => ({ title: 'Report a fault', save: 'Report fault', done: 'Fault reported. MNT-0096 is with maintenance', size: '2xl', note: by(who), sections: [{ fields: [pick('Machine', null, some(machines), need), pick('What is wrong', null, ['Leak', 'Noise or vibration', 'Overheating', 'Pressure out of range', 'Won’t start', 'Other'], need), pick('Is it still running?', null, ['Still running', 'Stopped'], need), f('Note', 'textarea', '', { placeholder: 'What you saw or heard' })] }] }),
  spare: ({ jobs, parts }, who) => ({ title: 'Request a spare part', save: 'Request', done: 'Request sent. The storekeeper is told', size: '2xl', note: by(who), sections: [{ fields: [sel('For job', jobs[0] ?? 'No job', [...jobs, 'No job']), pick('Needed by', 'Today', ['Now', 'Today', 'Tomorrow'], need)] }, { label: 'Parts', add: 'Add part', table: T([{ key: 'part', label: 'Part', width: 1.6, phone: true }, { key: 'stock', label: 'In store', width: 1.2 }, { key: 'ask', label: 'Quantity', type: 'input', width: '7rem', phone: true }], parts) }] }),
  sample: (_, who) => ({ title: 'Record a sample', save: 'Save sample', done: (v) => `Sample S-6 saved. It ${Number(v['Result, µg/L']) < 3 ? 'passes' : 'fails'}`, size: '2xl', note: by(who), sections: [{ fields: [pick('For', 'TRIP-0007, sample 2', ['TRIP-0007, sample 2', 'QH-0031, lot L1', 'Routine check'], need), pick('Sample point', 'SP-1, after UV', ['SP-1, after UV', 'SP-2, T4 outlet', 'A filler'], need), sel('Test and method', 'Lead, ASV meter', ['Lead, ICP-MS lab', 'Conductivity'], need), f('Taken at', 'text', '08:47'), f('Result, µg/L', 'number', '', { ...need, description: 'Under 3 passes for release' }), f('Meter photo', 'text', '', { placeholder: 'Tap to take a photo', disabled: true })] }] }),
  measure: ({ row }, who) => {
    const test = tests[row] ?? [['Result', -1e9, 1e9]]
    if (test === 'lab') return { title: row, save: 'Send to the lab', done: 'Sent. The result comes in 24 to 48 h', size: '2xl', note: by(who), sections: [{ fields: [f('Sachets', 'number', 2, need), f('Date code', 'text', '', need), f('Taken at', 'text', '08:47')] }] }
    return { title: row ?? 'Record a check', save: 'Save check', done: (v) => (passes(row, v) ? 'Check saved. It passes' : 'Check saved. It fails, and the shift supervisor is told'), size: '2xl', note: by(who), sections: [{ fields: [...test.map(([label, lo, hi]) => f(label, 'number', '', { ...need, ...(hi < 1e9 ? { description: between(lo, hi) } : {}) })), f('Note', 'textarea', '')] }] }
  },
  complaint: (_, who) => ({ title: 'Log a complaint', save: 'Save', done: 'Complaint logged', size: '2xl', note: by(who), sections: [{ fields: [f('Customer', 'text', '', need), f('Batch or date code', 'text', ''), pick('About', null, ['Taste or smell', 'Leaking', 'Short fill', 'Something inside', 'Other'], need), f('What they said', 'textarea', '', need)] }] }),
  decide: ({ row = 'L2' }, who) => ({
    title: row === 'H3' ? 'Decide 41 trays from House H3' : `Decide lot ${row} of QH-0031`, save: 'Save decision', done: (v) => `${row === 'H3' ? '41 trays' : `Lot ${row}`}: ${v.Decision.toLowerCase()}`, size: '2xl', note: by(who),
    alert: row === 'L2' ? { theme: 'red', title: 'A sample failed, so this lot can’t be released', text: 'S-3 read 6.8 µg/L against a limit of 5.' } : row === 'L1' ? { theme: 'amber', title: 'One result is still at the outside lab', text: 'Releasing now needs a deviation, which a second person approves.' } : null,
    sections: [{ fields: [pick('Decision', row === 'L2' ? 'Scrap' : null, row === 'L2' ? ['Scrap'] : row === 'L3' ? ['Reprocess', 'Drain'] : row === 'L1' ? ['Release with a deviation', 'Scrap'] : ['Release', 'Release with a deviation', 'Scrap'], need), f('Reason', 'textarea', row === 'L2' ? 'Sample S-3 at 6.8 µg/L, above the 5 µg/L limit' : '', { ...need, description: 'Shows on the hold and in the trip report' })] }],
  }),
  release: (_, who) => ({ title: 'Release the line after TRIP-0007', save: 'Release the line', done: 'Released. The supervisor can reset KS-401', note: by(who), sections: [{ fields: [f('Note for the supervisor', 'textarea', '')] }] }),
  eggs: ({ row = 'Egg quality, House H3' }, who) => ({ title: row.startsWith('Egg quality') ? row : 'Egg quality, House H3', save: 'Finish check', done: null, size: '4xl', note: `${by(who)} as the quality engineer`, alert: { theme: 'gray', title: 'Shell at least 0.33 mm, weight 55 to 70 g, white at least 72 HU', text: 'Shells thinner than that crack in the tray.' }, sections: [{ table: eggs }] }),
  eggsFailed: () => ({
    title: 'Egg quality failed in House H3', save: 'Decide the eggs', row: 'H3', done: null, size: '2xl', cancel: 'Later',
    alert: { theme: 'red', title: 'The 41 trays stay on hold', text: 'Heat makes hens lay thinner shells, and the house was over 30 °C for 41 minutes. Ruth K., the farm supervisor, was told on WhatsApp.' },
    sections: [{ table: { columns: [{ key: 'name', label: 'Test', width: 1.2, phone: true }, { key: 'value', label: 'Average', width: 1, phone: true }, { key: 'limits', label: 'Passes when', width: 1.2 }, { key: 'state', label: 'Result', type: 'badge', theme: { Passed: 'green', Failed: 'red' }, width: '6rem', phone: true }], rows: [{ name: 'Shell thickness', value: '0.30 mm', limits: 'At least 0.33', state: 'Failed' }, { name: 'Egg weight', value: '60 g', limits: '55 to 70', state: 'Passed' }, { name: 'White', value: '77 HU', limits: 'At least 72', state: 'Passed' }, { name: 'Clean and whole', value: '10 of 10', limits: 'All', state: 'Passed' }] } }],
  }),
  dead: (_, who) => ({ title: 'Log dead birds', save: 'Save', done: (v) => `${v['How many']} dead birds saved for ${v.House}`, note: by(who), sections: [{ fields: [pick('House', null, ['H1', 'H2', 'H3'], need), f('How many', 'number', '', need), pick('Looks like', null, ['Heat', 'Sick', 'Injured', 'Not clear'], need)] }] }),
  weigh: (_, who) => ({ title: 'Weigh birds', save: 'Save', done: (v) => `Saved. The average is ${(v['Total weight, kg'] / v['Birds weighed']).toFixed(2)} kg`, note: by(who), sections: [{ fields: [pick('House', null, ['H1', 'H2', 'H3'], need), f('Birds weighed', 'number', 20, need), f('Total weight, kg', 'number', '', need)] }] }),
  examine: (_, who) => ({ title: 'Examine a dead bird', save: 'Save', done: 'Examination saved', size: '2xl', note: by(who), sections: [{ fields: [pick('House', null, ['H1', 'H2', 'H3'], need), pick('Main finding', null, ['Heat stress', 'Breathing', 'Gut', 'Injury', 'Not clear'], need), f('What you saw', 'textarea', ''), sel('Send to the vet lab', 'No', ['Yes'])] }] }),
  vaccine: (_, who) => ({ title: 'Log a vaccination', save: 'Save', done: 'Vaccination saved', size: '2xl', note: by(who), sections: [{ fields: [pick('House', null, ['H1', 'H2', 'H3'], need), sel('Vaccine', 'ND and IB', ['Fowl pox', 'Gumboro'], need), f('Batch', 'text', '', need), f('Birds', 'number', 5000, need)] }] }),
  round: ({ row, points }, who) => ({ title: row, save: 'Finish round', done: (v) => (v['part 0'].every((p) => p.ok) ? 'Round saved. Every point is fine' : `Round saved. ${v['part 0'].filter((p) => !p.ok).length} points to look at`), note: by(who), sections: [{ table: T([{ key: 'point', label: 'Point', width: 1, phone: true }, { key: 'ok', label: 'Fine', type: 'switch', width: '5rem', phone: true }], points.map((p) => [p, false])) }] }),
  finish: ({ row }, who) => ({ title: `Finish: ${row}`, save: 'Finish job', done: 'Job done', note: by(who), sections: [{ fields: [f('What was done', 'textarea', '', need), sel('Parts used', 'As planned', ['None', 'Others'])] }] }),
}
export const passes = (row, v) => (tests[row] ?? []).every?.(([label, lo, hi]) => +v[label] >= lo && +v[label] <= hi) ?? true
