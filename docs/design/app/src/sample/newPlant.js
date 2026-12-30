// The steps of a new plant, for a rice mill from a template and for a bakery that
// has none. A step is a form plus what it sets up.
import { templates } from './templates'

const f = (label, type, value, more = {}) => ({ label, type, value, ...more })
const sel = (label, value, others = [], more = {}) => f(label, 'select', value, { options: [...new Set([value, ...others].filter(Boolean))], ...more })
const need = { required: true }
const roles = ['Machine Operator', 'Quality Inspector', 'Maintenance Technician', 'Floor Supervisor', 'Storekeeper']
const T = (columns, rows, more) => ({ columns, rows: rows.map((r) => ({ name: r[0], ...Object.fromEntries(columns.map((c, i) => [c.key, r[i]])), options: Object.fromEntries(columns.filter((c) => c.options).map((c) => [c.key, c.options])) })), ...more })

const plants = {
  template: { name: 'Abuja rice mill', code: 'RM2', address: 'Plot 7, Idu Industrial Area, Abuja', store: 'Abuja Stores - KI', pick: 'rice' },
  blank: { name: 'Lagos bakery', code: 'LB', address: '14 Oregun Road, Ikeja, Lagos', store: 'Lagos Stores - KI', pick: 'blank' },
}

const positions = T(
  [{ key: 'title', label: 'Your title', type: 'input', width: 1.3 }, { key: 'role', label: 'Frappe role', type: 'select', options: roles, width: 1.2 }, { key: 'after', label: 'Looks after', type: 'input', width: 1.6 }],
  [['Mixer operator', 'Machine Operator', 'Mixers M1 and M2'], ['Oven operator', 'Machine Operator', 'Ovens O1 to O3'], ['Quality engineer', 'Quality Inspector', 'Dough room, ovens, packing'], ['Packer', 'Machine Operator', 'Packing'], ['Plant engineer', 'Maintenance Technician', 'All equipment'], ['Shift supervisor', 'Floor Supervisor', 'Whole bakery']],
  { move: true },
)
const people = ['Oven operator', 'Quality engineer', 'Mixer operator', 'Packer', 'Plant engineer', 'Shift supervisor']
const fails = ['Batch held', 'Supervisor called', 'Packing held', 'Goes to the handover', 'Nothing more']
const kinds = ['Measure', 'Weigh or count', 'Look and judge', 'Record', 'Round']
const checks = T(
  [{ key: 'title', label: 'Name', type: 'input', width: 1.2 }, { key: 'kind', label: 'Kind', type: 'select', options: kinds, width: 1 }, { key: 'limits', label: 'Passes when', type: 'input', width: 1.2 }, { key: 'often', label: 'How often', type: 'input', width: 1.2 }, { key: 'who', label: 'Position', type: 'select', options: people, width: 1.1 }, { key: 'fail', label: 'If it fails', type: 'select', options: fails, width: 1.1 }],
  [['Core temperature', 'Measure', '93 to 98 °C', '3 loaves each batch', 'Oven operator', 'Batch held'], ['Loaf weight', 'Weigh or count', '490 to 520 g', '10 loaves each batch', 'Quality engineer', 'Batch held'], ['Crust and shape', 'Look and judge', 'Even color, no split', '3 loaves each batch', 'Oven operator', 'Supervisor called'], ['Metal detector', 'Look and judge', 'Test piece rejected', 'Every 2 h', 'Quality engineer', 'Packing held'], ['Burnt loaves', 'Record', 'Oven, cause, count', 'When it happens', 'Oven operator', 'Nothing more'], ['Clean-down', 'Round', '9 points', 'End of each shift', 'Mixer operator', 'Goes to the handover']],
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
const boxes = {
  value: 'box',
  options: [
    { value: 'box', label: 'On the plant’s own box', description: 'Recommended. Works without the internet and holds no company accounts. ERPNext stays on another site.' },
    { value: 'both', label: 'On the plant’s own box, with ERPNext', description: 'Both run at the plant. For very poor internet, or a plant that keeps its own stock and accounts.' },
    { value: 'site', label: 'On the ERPNext site, with an edge box', description: 'The box reads machines, sounds alarms and keeps kiosks working. Other screens need the internet.' },
  ],
}

export function sampleNewPlant(type) {
  const p = plants[type]
  const blank = type === 'blank'
  const all = [
    { value: 'details', label: 'Details', title: 'Name the plant', text: 'One plant is one factory. You can change all of this later in Plant settings.', sections: [{ fields: [f('Plant name', 'text', p.name, need), f('Code', 'text', p.code, { ...need, description: 'Goes in front of run and batch numbers' }), f('Address', 'text', p.address, { wide: true }), sel('Time zone', 'Africa/Lagos, UTC+01:00', ['Africa/Accra, UTC+00:00', 'Africa/Nairobi, UTC+03:00']), sel('Company', 'Koyo Industries', [], need), sel('ERPNext warehouse', p.store, ['Koyo 1 Stores - KI']), sel('Factory Manager', 'Ngozi E.', ['Sule M.', 'Ifeoma D.'])] }] },
    { value: 'industry', label: 'Industry', title: `What does ${p.name} make?`, text: 'The template fills in machines, tags, alarms, positions, checks and kiosks. You can change all of it later.', sections: [{ choices: pick(p.pick) }] },
    ...(blank
      ? [
          { value: 'positions', label: 'Positions', title: `Who works at ${p.name}?`, text: 'Start from common jobs and use your own titles. What a person may do comes from the Frappe role, not from the title.', sections: [{ label: 'Positions', add: 'Add position', table: positions }] },
          { value: 'checks', label: 'Checks', title: 'What do they check and write down?', text: 'Name each check, then set its limits. Most plants begin with five or six.', sections: [{ label: 'Checks and records', add: 'Add check', table: checks }] },
          { value: 'kiosks', label: 'Kiosks', title: 'Four kiosks to start with', text: 'Made from the positions and checks, one for each area. Keep them, change them, or join two on one tablet.', kiosks },
          { value: 'template', label: 'Template', title: 'Keep it as a template', text: 'Your next bakery then starts from here. Plant names, people and tags are left out.', sections: [{ fields: [f('Template name', 'text', 'Bakery', need), sel('Who can use it', 'Only this company', ['Every company on this site'])] }] },
        ]
      : []),
    { value: 'box', label: 'Edge box', title: `Where will ${p.name} run?`, text: 'Pick a setup, then pair the box. Pairing also links it to this ERPNext site.', sections: [{ choices: boxes }], pair: `opsedge pair ${p.code}-4KD-9XT` },
    { value: 'layout', label: 'Layout', title: 'Pick a starting layout', text: 'The plant page draws this layout with live values. You can edit it any time.', layout: blank ? null : 'rice-mill-line', sections: [{ choices: { value: blank ? 'flow' : 'starter', options: [...(blank ? [] : [{ value: 'starter', label: 'The rice milling starter layout', description: 'A milling line of 16 machines, bound to the template’s tags. Move them to match the floor.' }, { value: 'copy', label: 'Copy from Rice mill', description: 'The Kano plant’s layout, version 2. Tags are matched by name, and anything missing is listed.' }]), { value: 'flow', label: 'Draw it from the process flow', description: 'Connect the machines first, and the layout follows.' }, { value: 'blank', label: 'Start blank', description: 'Draw it later by hand.' }] } }] },
  ]
  return {
    ...p,
    steps: all,
    made: blank
      ? [['Positions', '6, in your own titles'], ['Checks and records', '4 checks, 1 record, 1 round'], ['Kiosks', '4'], ['Template', 'Bakery, only this company'], ['Tags', 'None yet, the box finds them']]
      : [['Machines', '16, on the starter layout'], ['Tags', '61, waiting for the box'], ['Alarm definitions', '18, with cause and action'], ['Downtime reasons', '22'], ['Positions', '5, with their checks and kiosks']],
    next: [
      { title: 'Pair the box', text: 'It links the plant to this ERPNext site and starts the readings.', label: 'Show the code', to: 'box' },
      { title: 'Invite people', text: 'Give each person a position and a kiosk.', label: 'Invite people' },
      { title: 'Match the layout to the floor', text: 'Move the machines to where they stand.', label: 'Edit layout' },
    ],
  }
}
export { templates }
