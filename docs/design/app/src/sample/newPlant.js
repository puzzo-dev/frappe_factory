// The steps of a new plant, for a rice mill from a template and for a bakery that
// has none. A step is a form plus what it sets up.
import { symbols } from '@/data/hmi'
import { templates } from './templates'
import { hasERPNext } from '@/stores/session'

const f = (label, type, value, more = {}) => ({ label, type, value, ...more })
const sel = (label, value, others = [], more = {}) => f(label, 'select', value, { options: [...new Set([value, ...others].filter(Boolean))], ...more })
const need = { required: true }
const roles = ['Machine Operator', 'Quality Inspector', 'Maintenance Technician', 'Floor Supervisor']
const T = (columns, rows, more) => ({ columns, rows: rows.map((r) => ({ name: r[0], ...Object.fromEntries(columns.map((c, i) => [c.key, r[i]])), options: Object.fromEntries(columns.filter((c) => c.options).map((c) => [c.key, c.options])) })), ...more })

const plants = {
  template: { name: 'Abuja rice mill', code: 'RM2', address: 'Plot 7, Idu Industrial Area, Abuja', at: 'Abuja', head: 'Sule M.', pick: 'rice' },
  blank: { name: 'Lagos bakery', code: 'LB', address: '14 Oregun Road, Ikeja, Lagos', at: 'Lagos', head: 'Ifeoma D.', pick: 'blank' },
}
// The ERPNext assets at each plant’s location. Every one can become a device: the
// code on its plate and the icon that fits it are filled in, for a person to check.
const A = (at, year, from, list) => list.map(([asset_name, asset_category, code, symbol, area], i) => ({ name: `ACC-ASS-${year}-${String(from + i).padStart(5, '0')}`, asset_name, asset_category, item_code: asset_name.replace(/ \d+$/, '').toUpperCase().replace(/ /g, '-'), location: at, status: 'Submitted', code, symbol, area }))
const assets = {
  template: A('Abuja rice mill', 2026, 211, [['Intake pit', 'Tank', 'PIT', 'hopper', 'Intake'], ['Bucket elevator 1', 'Conveyor', 'E-1', 'bucket-elevator', 'Intake'], ['Pre-cleaner', 'Machine', 'PC-1', 'pre-cleaner', 'Intake'], ['Paddy silo 1', 'Tank', 'S-1', 'silo', 'Intake'], ['Destoner', 'Machine', 'DS-1', 'destoner', 'Milling'], ['Husker', 'Machine', 'H-1', 'husker', 'Milling'], ['Paddy separator', 'Machine', 'PS-1', 'paddy-separator', 'Milling'], ['Whitener 1', 'Machine', 'W-1', 'whitener', 'Milling'], ['Length grader', 'Machine', 'GR-1', 'grader', 'Milling'], ['Bagger', 'Machine', 'B-1', 'bagger', 'Bagging'], ['Generator', 'Power', 'GEN-1', 'generator', 'Power']]),
  blank: A('Lagos bakery', 2026, 236, [['Flour silo', 'Tank', 'S-1', 'silo', 'Dough room'], ['Spiral mixer 1', 'Machine', 'M1', 'machine-generic', 'Dough room'], ['Spiral mixer 2', 'Machine', 'M2', 'machine-generic', 'Dough room'], ['Deck oven 1', 'Machine', 'O1', 'machine-generic', 'Ovens'], ['Deck oven 2', 'Machine', 'O2', 'machine-generic', 'Ovens'], ['Deck oven 3', 'Machine', 'O3', 'machine-generic', 'Ovens'], ['Cooling conveyor', 'Conveyor', 'CV-1', 'conveyor-belt', 'Packing'], ['Slicer and bagger', 'Machine', 'SL-1', 'bagger', 'Packing'], ['Metal detector', 'Machine', 'MD-1', 'machine-generic', 'Packing'], ['Generator', 'Power', 'GEN-1', 'generator', 'Power']]),
}
const icons = Object.values(symbols).filter((x) => x.status === 'Published' && x.symbol_code !== 'junction').map((x) => ({ label: x.symbol_name, value: x.symbol_code })).sort((a, b) => a.label.localeCompare(b.label))
// Without ERPNext nobody has listed the machines yet, so rows are typed in.
const machineTable = () => ({
  columns: [{ key: 'title', label: 'Machine or sensor', type: 'input', width: 1.6, phone: true }, { key: 'code', label: 'Code', type: 'input', width: 1, phone: true }, { key: 'area', label: 'Area', type: 'input', width: 1.1 }, { key: 'place', label: 'Location', type: 'input', width: 1.2 }, { key: 'symbol', label: 'Icon', type: 'select', options: icons, width: 1.3 }],
  remove: true,
  rows: [['Main machine', 'M-1', 'Process', '', 'machine-generic']].map(([title, code, area, place, symbol]) => ({ name: code, title, code, area, place, symbol, options: { symbol: icons } })),
})
const deviceTable = (list) => ({
  // A device is one ERPNext asset, so a row can be taken out here but not made up.
  add: false,
  columns: [{ key: 'title', label: 'Asset in ERPNext', type: 'symbol', width: 1.6, phone: true }, { key: 'name', label: 'Asset ID', width: 1.2 }, { key: 'code', label: 'Code', type: 'input', width: 1, phone: true }, { key: 'area', label: 'Area', type: 'input', width: 1.1 }, { key: 'symbol', label: 'Icon', type: 'select', width: 1.3 }],
  remove: true,
  rows: list.map((a) => ({ name: a.name, title: a.asset_name, code: a.code, area: a.area, symbol: a.symbol, asset: a, options: { symbol: icons } })),
})

const positions = T(
  [{ key: 'title', label: 'Your title', type: 'input', width: 1.3 }, { key: 'role', label: 'Frappe role', type: 'select', options: roles, width: 1.2 }, { key: 'after', label: 'Looks after', type: 'input', width: 1.6 }],
  [['Mixer operator', 'Machine Operator', 'Mixers M1 and M2'], ['Oven operator', 'Machine Operator', 'Ovens O1 to O3'], ['Quality engineer', 'Quality Inspector', 'Dough room, ovens, packing'], ['Packer', 'Machine Operator', 'Packing'], ['Plant engineer', 'Maintenance Technician', 'All equipment'], ['Shift supervisor', 'Floor Supervisor', 'Whole bakery']],
  { move: true },
)
const people = ['Oven operator', 'Quality engineer', 'Mixer operator', 'Packer', 'Plant engineer', 'Shift supervisor']
const fails = ['Batch held', 'Supervisor called', 'Packing held', 'Opens a job', 'Nothing more']
const kinds = ['Measure', 'Weigh or count', 'Look and judge', 'Record', 'Round']
const checks = T(
  [{ key: 'title', label: 'Name', type: 'input', width: 1.2 }, { key: 'kind', label: 'Kind', type: 'select', options: kinds, width: 1 }, { key: 'limits', label: 'Passes when', type: 'input', width: 1.2 }, { key: 'often', label: 'How often', type: 'input', width: 1.2 }, { key: 'who', label: 'Position', type: 'select', options: people, width: 1.1 }, { key: 'fail', label: 'If it fails', type: 'select', options: fails, width: 1.1 }],
  [['Core temperature', 'Measure', '93 to 98 °C', '3 loaves each batch', 'Oven operator', 'Batch held'], ['Loaf weight', 'Weigh or count', '490 to 520 g', '10 loaves each batch', 'Quality engineer', 'Batch held'], ['Crust and shape', 'Look and judge', 'Even color, no split', '3 loaves each batch', 'Oven operator', 'Supervisor called'], ['Metal detector', 'Look and judge', 'Test piece rejected', 'Every 2 h', 'Quality engineer', 'Packing held'], ['Burnt loaves', 'Record', 'Oven, cause, count', 'When it happens', 'Oven operator', 'Nothing more'], ['Clean-down', 'Round', '9 points', 'End of each shift', 'Mixer operator', 'Opens a job']],
)
const kiosks = [
  { name: 'ovens', title: 'Ovens', positions: 'Oven operator, Shift supervisor', blocks: ['Ovens O1, O2, O3', 'Loaves baked', 'Checks', 'Log burnt loaves', 'Report a fault', 'Call supervisor'] },
  { name: 'quality', title: 'Quality bench', positions: 'Quality engineer', blocks: ['Checks', 'Held product', 'Readings', 'Report a fault', 'Call supervisor'] },
  { name: 'dough', title: 'Dough room', positions: 'Mixer operator', blocks: ['Mixers M1 and M2', 'Batches mixed', 'Clean-down', 'Report a fault', 'Call supervisor'] },
  { name: 'packing', title: 'Packing', positions: 'Packer, Plant engineer', blocks: ['Packing line', 'Bags packed', 'My jobs', 'Report a fault', 'Call supervisor'] },
]

const pick = (value) => ({
  value,
  options: [...templates.map((t) => ({ value: t.id, label: t.name, description: t.about })), { value: 'blank', label: 'Set up a new type of factory', description: 'A bakery, a paint factory, anything else. You name the jobs people do and what they check, and the kiosks are made from that.' }],
})
// Each plant picks what reads its machines and where its own Frappe Factory runs.
export const edgeTools = [
  { value: 'OpsEdge', label: 'OpsEdge', description: 'Its own app on a box at the plant. It reads the machines, keeps every reading there and sounds alarms without the internet.' },
  { value: 'ThingsBoard', label: 'ThingsBoard', description: 'A ThingsBoard server you already have. Readings stay there, and alarms need the link to it.' },
]
const places = () => (hasERPNext.value
  ? [
      { value: 'box', label: 'On the plant’s own box', description: 'Recommended. Screens and kiosks work without the internet, and the box holds no company accounts. ERPNext stays on another site.' },
      { value: 'both', label: 'On the plant’s own box, with ERPNext', description: 'Both run at the plant. For very poor internet, or a plant that keeps its own stock and accounts.' },
      { value: 'site', label: 'On the ERPNext site', description: 'Screens need the internet. With OpsEdge, its box still sounds alarms and keeps kiosks working.' },
    ]
  : [
      { value: 'box', label: 'On the plant’s own box', description: 'Recommended. Screens and kiosks work without the internet.' },
      { value: 'site', label: 'On your own Frappe site', description: 'Screens need the internet. With OpsEdge, its box still sounds alarms and keeps kiosks working.' },
    ])

export const boxName = (code) => `OpsEdge ${code}`
export function sampleNewPlant(type) {
  const p = plants[type]
  const blank = type === 'blank'
  const store = (kind) => `${p.at} ${kind} - KI`
  const house = (label, kind, more) => sel(label, store(kind), [`Koyo 1 ${kind} - KI`], more)
  const erp = hasERPNext.value
  const steps = [
    { value: 'details', label: 'Details', title: 'Name the plant', text: 'One plant is one factory. You can change all of this later on the plant.', sections: [
      { fields: [f('Plant name', 'text', p.name, need), f('Code', 'text', p.code, { ...need, description: 'Goes in front of run and batch numbers.' }), f('Address', 'text', p.address, { wide: true }), sel('Time zone', 'Africa/Lagos', ['Africa/Accra', 'Africa/Nairobi']), sel('Plant head', p.head, ['Ngozi E.', 'Sule M.', 'Ifeoma D.'], need)] },
      // One row is a plant with one line, and nothing else asks about it.
      { label: 'Product lines', add: 'Add a line', table: { remove: true, columns: [{ key: 'title', label: 'Name', type: 'input', width: 1, phone: true }, { key: 'makes', label: 'What it makes', type: 'input', width: 1.6 }], rows: [{ name: 'line-1', title: 'Line 1', makes: '' }] } },
      ...(erp ? [{ label: 'In ERPNext', fields: [sel('Company', 'Koyo Industries Ltd', ['Koyo Farms Ltd'], need), sel('Plant floor', p.name, ['Koyo 1'], { description: 'Its workstations are the ones this plant runs on.' }), house('Source warehouse', 'Stores'), house('Work in progress warehouse', 'WIP'), house('Finished goods warehouse', 'Finished Goods', { ...need, description: 'A work order belongs to this plant when it finishes here.' }), house('Scrap warehouse', 'Scrap')] }] : []),
    ] },
    { value: 'industry', label: 'Industry', title: 'What does it make?', text: 'This fills in units, alarm definitions, downtime reasons, positions, checks and kiosks. You can change all of it later.', sections: [{ choices: pick(p.pick) }] },
    ...(blank
      ? [
          { value: 'positions', label: 'Positions', title: 'Who works there?', text: 'Start from common jobs and use your own titles. What a person may do comes from the Frappe role, not from the title.', sections: [{ label: 'Positions', add: 'Add position', table: positions }] },
          { value: 'checks', label: 'Checks', title: 'What do they check and write down?', text: 'Name each check, then set its limits. Most plants begin with five or six.', sections: [{ label: 'Checks and records', add: 'Add check', table: checks }] },
          { value: 'kiosks', label: 'Kiosks', title: 'Four kiosks to start with', text: 'Made from the positions and checks, one for each area. Change what each one shows, or join two on one tablet later.', kiosks },
          { value: 'template', label: 'Template', title: 'Keep it as a template', text: 'Your next bakery then starts from here. Plant names, people, devices and tags are left out.', sections: [{ fields: [f('Template name', 'text', 'Bakery', need), sel('Who can use it', 'Only this company', ['Every company on this site'])] }] },
        ]
      : []),
    { value: 'box', label: 'Edge tool', title: 'What reads the machines?', text: 'Both give Frappe Factory the same devices, tags and alarms. You can change it later under Plant settings, Connector.', sections: [{ label: 'Edge tool', choices: { value: 'OpsEdge', options: edgeTools } }, { label: 'Where Frappe Factory runs', choices: { value: 'box', options: places() } }] },
    { value: 'devices', label: 'Devices', title: 'What stands there?', ...(erp
      ? { text: 'These are the assets ERPNext has at this location. Each one you keep becomes a device, with a code, an icon and the area it stands in. Each area gets a drawing of its own and somebody who looks after it. What reads a device is linked later.', sections: [{ label: 'Devices', table: deviceTable(assets[type]) }] }
      : { text: 'Add each machine and sensor, with the code on its plate, the area it stands in and an icon. Maker and serial number go on the device later, and so does what reads it.', sections: [{ label: 'Devices', add: 'Add a machine', table: machineTable() }] }) },
    { value: 'layout', label: 'Layout', title: 'Start the layout', text: 'Each area has a drawing with its own devices and the connections between them, and the whole plant shows them together. You can change it any time.', sections: [{ choices: { value: 'place', options: [
      { value: 'place', label: 'Place every device', description: 'Each one on the drawing of its area, in the order of the last step. You move them and join them with connections.' },
      { value: 'flow', label: 'Draw it from the process flow', description: 'First say which device feeds which. The layout is then drawn from that.' },
      { value: 'blank', label: 'Start blank', description: 'Draw it later by hand.' },
    ] } }] },
  ]
  return { ...p, blank, steps, kiosks: blank ? kiosks : [], template: templates.find((t) => t.id === p.pick) }
}
export { templates }
