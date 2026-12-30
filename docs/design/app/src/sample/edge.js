// OpsEdge on its own local page, at Koyo 1 or at the Oil mill: what the box reads (/hmi/edge), and
// what it last said. This is another app than Frappe Factory. It talks to the
// machines and keeps the readings in its own TimescaleDB; Frappe Factory reads
// them from here.
import { reactive, ref } from 'vue'
import koyo from '/hmi/edge/koyo-1.json'
import oil from '/hmi/edge/oil-mill.json'
import { deviceRow, tagRow } from './devices'

const F = (label, value, badge) => ({ label, value, badge })
const f = (label, type, value, more = {}) => ({ label, type, value, ...more })
const sel = (label, value, others = [], more = {}) => f(label, 'select', value, { options: [...new Set([value, ...others].filter(Boolean))], ...more })
const need = { required: true }
// A box serves one plant. PREVIEW ONLY: which of the two boxes is open.
export const here = ref('koyo-1')
const places = { 'koyo-1': { plant: 'Koyo 1', name: 'OpsEdge K1', host: 'koyo1.factory.local' }, 'oil-mill': { plant: 'Oil mill', name: 'OpsEdge O1', host: 'erp.ivarse.ng' } }
export const place = () => places[here.value]
const boxes = reactive(JSON.parse(JSON.stringify({ 'koyo-1': koyo, 'oil-mill': oil })))
const box = new Proxy({}, { get: (_, key) => boxes[here.value][key] })
export const protocols = ['Modbus TCP', 'Modbus RTU', 'OPC UA', 'MQTT']
const rates = ['500 ms', '1 s', '2 s', '5 s', '10 s', '1 min']

const silent = (code, state) => (here.value === 'koyo-1' && code === 'EM-1') || (state === 'offline' && box.devices[code].read_through === 'Generator controller')
const tagsOf = (code) => Object.keys(box.tags).filter((k) => box.tags[k].device === code)
export const devices = (state) => Object.entries(box.devices).map(([code, d]) => ({
  name: code, title: d.name, through: d.read_through, protocol: d.protocol, address: d.address, tags: tagsOf(code).length,
  answer: silent(code, state) ? 'None' : `${d.protocol === 'Modbus RTU' ? 41 : 11 + (code.length % 4)} ms`, state: silent(code, state) ? 'Offline' : 'Online',
}))
const now = (key) => {
  try {
    return tagRow(here.value, key)
  } catch {
    return { title: key.split('.')[1], reading: { STATE: 'stopped', SPEED: '0', COUNT: '0', TJAW: '24', LVL: '61', RUN: 'On', PRES: '6.4', HOURS: '0', FAULT: 'Off' }[key.split('.')[1]] ?? '0', quality: 'Good' }
  }
}
export const tags = () => Object.entries(box.tags).map(([key, t]) => {
  const { title, reading, quality } = now(key)
  return { name: key, title, device: t.device, register: t.register, every: t.every, scale: t.scale, deadband: t.deadband ?? 'Any change', reading, quality, at: quality === 'Old' ? '06:36:02' : '08:46:11' }
})
const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
const controllers = () => new Set(Object.values(box.devices).map((d) => d.read_through))

// ---- Forms: this is the one place where these are set.
export const forms = {
  device: (row) => {
    const d = box.devices[row?.name]
    const known = Object.values(box.devices).find((x) => x.read_through === 'PLC-1')
    return {
      title: d ? `Edit ${row.name}` : 'Add device', save: d ? 'Save' : 'Add', done: d ? 'Saved. The box reads it this way now' : 'Added. Frappe Factory can link it to an asset now', size: '2xl',
      sections: [
        { fields: [f('Code', 'text', row?.name ?? '', { ...need, disabled: !!d, placeholder: 'P-102' }), f('Name', 'text', d?.name ?? row?.title ?? '', { ...need, placeholder: 'Raw water pump 2' })] },
        { label: 'How it is read', fields: [
          sel('Read through', d?.read_through ?? row?.through ?? 'PLC-1', [...controllers(), 'Its own port'], { description: 'The PLC, controller or gateway its values are in.' }),
          sel('Protocol', d?.protocol ?? row?.protocol ?? known.protocol, protocols), f('Address', 'text', d?.address ?? row?.address ?? known.address, { ...need, wide: true, placeholder: '192.168.10.41:502' }),
        ] },
      ],
      insert: (v) => void (box.devices[v.Code.trim()] = { name: v.Name, read_through: v['Read through'], protocol: v.Protocol, address: v.Address }),
    }
  },
  tag: (row) => {
    const t = box.tags[row?.name]
    return {
      title: t ? `Edit ${row.name}` : 'Add tag', save: t ? 'Save' : 'Add', done: t ? 'Saved. The next reading uses it' : 'Added. The first reading is on its way', size: '2xl',
      sections: [{ fields: [
        f('Device', 'combobox', t?.device ?? null, { ...need, placeholder: 'Select a device', options: Object.entries(box.devices).map(([value, d]) => ({ value, label: value, description: d.name })) }), f('Tag', 'text', row?.name ?? '', { ...need, disabled: !!t, placeholder: 'P-102.RUN' }),
        f('Register or topic', 'text', t?.register ?? '', { ...need, placeholder: 'HR 40012, F32' }), sel('Read every', t?.every ?? '5 s', rates), f('Scaling', 'text', t?.scale ?? 'None', { placeholder: 'Divide by 10' }), f('Deadband', 'number', t?.deadband ?? '', { description: 'A smaller change is not stored.' }),
      ] }],
      insert: (v) => void (box.tags[v.Tag.trim()] = { device: v.Device, register: v['Register or topic'], every: v['Read every'], scale: v.Scaling || 'None', deadband: v.Deadband === '' ? null : Number(v.Deadband) }),
    }
  },
}
export const removeDevice = (code) => {
  for (const k of tagsOf(code)) delete box.tags[k]
  delete box.devices[code]
}
export const removeTag = (key) => void delete box.tags[key]
export const linked = (code) => {
  try {
    return deviceRow(here.value, code).title
  } catch {
    return null
  }
}

// ---- Status
const row = (name, note, state = 'Running') => ({ name, note, state })
const card = (title, value, deltaCaption) => ({ title, value, deltaCaption })
export const status = (state) => {
  const all = devices()
  const services = (note, s) => [row('Agent', `Reads ${count(all.length, 'device')} through ${controllers().size} controllers`), row('TimescaleDB', '41 of 400 GB used, last reading stored at 08:46:11'), row('Local broker', '2 clients'), row('Local alarms', here.value === 'koyo-1' ? '4 active, siren silenced at 08:15' : '2 active'), row('Link to Frappe Factory', note, s)]
  const facts = (clock = F('Clock', 'Synced 4 min ago')) => [clock, F('Disk', '41% used, encrypted'), F('Memory', '6.1 of 16 GB'), F('Processor', '18%'), F('Power', 'On the UPS, 92%. Mains from the generator'), F('Version', `OpsEdge ${installed.version}`)]
  const cards = (link) => [card('Devices', `${all.filter((d) => d.state === 'Online').length} of ${all.length}`, `${count(Object.keys(box.tags).length, 'tag')}${here.value === 'koyo-1' ? ', EM-1 does not answer' : ''}`), card('Values a minute', '1,204', 'Last hour'), card('Kept on this box', '90 days', 'Raw readings, 41 of 400 GB'), link]
  if (state === 'down') return {
    alert: { theme: 'amber', title: 'Frappe Factory has not read since 08:33', text: 'The box keeps reading the machines and storing every value. Frappe Factory gets the gap, in order, once it is back.', action: 'Try again' },
    cards: cards(card('Frappe Factory', 'Not reading', 'Since 08:33')), services: services(`Waits for ${place().host}`, 'Trying again'), box: facts(),
  }
  if (state === 'clock') return {
    alert: { theme: 'amber', title: 'The clock of this box may be 4 minutes off', text: 'Readings are stored with a wrong time until it is synced. Allow UDP 123 to a time server, or use the plant’s router as one.', action: 'Sync now' },
    cards: cards(card('Frappe Factory', 'Reading', '2 s ago')), services: services(`${place().host}, read 2 s ago`), box: facts(F('Clock', 'Not synced for 3 days')),
  }
  return { cards: cards(card('Frappe Factory', 'Reading', '2 s ago')), services: services(`${place().host}, read 2 s ago`), box: facts() }
}
export const values = Array.from({ length: 31 }, (_, i) => ({ time: `2026-11-22T${i < 7 ? '07' : '08'}:${String((46 + i * 2) % 60).padStart(2, '0')}:00`, value: 1204 + Math.round(14 * Math.sin(i / 2.3)) - (i === 5 ? 180 : 0) }))

// ---- Readings: the box's own TimescaleDB
export const storage = reactive({
  facts: [F('Database', 'TimescaleDB on this box', ['Running', 'green']), F('Used', '41 of 400 GB'), F('Stored', '7.4 million readings a day'), F('Read by', 'Frappe Factory only, through this box'), F('Backup', 'Hourly values, every Sunday at 02:00')],
  keep: [
    { name: 'raw', label: 'Every reading', text: 'Compressed after 3 days.', value: '90 days', options: ['30 days', '90 days', '180 days'] },
    { name: 'minute', label: 'One value a minute', text: 'Lowest, highest, average and last.', value: '2 years', options: ['1 year', '2 years', '5 years'] },
    { name: 'hour', label: 'One value an hour', text: '', value: 'Always', options: ['5 years', 'Always'] },
    { name: 'gap', label: 'When Frappe Factory is away', text: 'What waits is handed over in order.', value: '7 days', options: ['3 days', '7 days', '14 days'] },
  ],
})

// ---- Scan
export const found = reactive([
  { name: '192.168.10.44', address: '192.168.10.44:502', what: 'Modbus TCP, 9 registers', looks: 'A pump drive', state: 'Found' }, { name: '192.168.10.52', address: '192.168.10.52:502', what: 'Modbus TCP, 4 registers', looks: 'A flow meter', state: 'Found' },
  { name: '192.168.10.20', address: '192.168.10.20:502', what: 'Modbus TCP', looks: 'PLC-1', state: 'Known' }, { name: '192.168.10.31', address: '192.168.10.31:502', what: 'Modbus TCP', looks: 'EM-1 energy meter', state: 'Known' },
  { name: '192.168.10.47', address: '192.168.10.47:502', what: 'Modbus TCP, 2 registers', looks: 'LT-902 diesel tank level', state: 'Known' }, { name: 'COM2, unit 1', address: 'COM2, unit 1', what: 'Modbus RTU', looks: 'Generator controller', state: 'Known' },
])
export const registers = [['40001', '17204', 'A counter, rising'], ['40003', '12.5', 'Speed, Hz'], ['40005', '4.2', 'Current, A'], ['40011', '1', 'A run bit'], ['40021', '742, or 74.2 with ÷10', 'Load, %']].map(([name, value, looks]) => ({ name, value, looks }))

const L = (at, level, from, text) => ({ name: at, at, level, from, text })
// What is installed on the box. An update changes it.
export const installed = reactive({ version: '0.4.2' })
export const logs = reactive([
  L('08:46:11', 'Info', 'Link', 'Frappe Factory read 412 values'), L('08:41:02', 'Warning', 'Agent', 'F9.COUNT has no new value for 3 reads'), L('08:14:00', 'Info', 'Local alarms', 'AT-401 lead trip, stack light on'), L('07:58:30', 'Info', 'Set-up', 'F11 added with 4 tags by ibrahim.k'),
  L('07:40:08', 'Info', 'Agent', 'Power changed from grid to generator, 8 s gap'), L('06:36:32', 'Error', 'Agent', 'EM-1 stopped answering at 192.168.10.31'), L('06:02:15', 'Info', 'Agent', 'Power changed from generator to grid, 6 s gap'), L('05:32:10', 'Info', 'Agent', 'F9 is in maintenance. Read every 10 s'),
  L('05:12:44', 'Error', 'Link', 'Frappe Factory did not read for 4 min. Values are kept here'), L('03:00:00', 'Info', 'TimescaleDB', 'Data older than 3 days compressed, 4.1 to 0.4 GB'), L('02:14:51', 'Warning', 'Agent', 'Generator controller did not answer 3 times, then did'), L('00:00:05', 'Info', 'Clock', 'In sync, 3 ms off'),
])
export const network = (paired) => paired
  ? [F('Plant LAN', '192.168.10.10, fixed', ['Up', 'green']), F('Machine network', '10.0.1.20, fixed', ['Up', 'green']), F('Serial ports', 'COM1 and COM2, 9600 8N1', ['In use', 'gray']), F('Internet', 'Through 192.168.10.1. Outgoing only', ['Up', 'green']), F('Name', 'opsedge-k1.local')]
  : [F('Plant LAN', '192.168.20.14, by DHCP', ['Up', 'green']), F('Machine network', 'No cable', ['Down', 'red']), F('Internet', 'Needed for this step only', ['Up', 'green'])]
export const pairing = [F('Plant', 'Koyo 1'), F('Frappe Factory', 'koyo1.factory.local'), F('Reads', 'Values, tag names and whether a device answers'), F('Paired', '3 Nov 2026 by Ngozi E.'), F('Certificate', 'Renews by itself, next on 3 Feb 2027')]
export const drops = [['22 Nov, 05:12', '4 min', 'Frappe Factory was restarting. The gap was read in order'], ['19 Nov, 02:00', '1 min', 'The certificate was renewed'], ['17 Nov, 14:31', '3 min', 'This box restarted for update 0.4.2'], ['16 Nov, 09:02', '22 min', 'The plant’s switch was replaced']].map(([at, length, why]) => ({ name: at, at, length, why }))

// What differs on the Oil mill's box. The rest above is the same page.
export const ofBox = {
  'oil-mill': {
    logs: reactive([L('08:46:11', 'Info', 'Link', 'Frappe Factory read 188 values'), L('07:42:00', 'Info', 'Local alarms', 'Seed feed below plan'), L('07:41:20', 'Info', 'Local alarms', 'EX-3 motor overload, stack light on'), L('05:58:40', 'Info', 'Agent', 'PLC-2 answers again after 12 s'), L('03:00:00', 'Info', 'TimescaleDB', 'Data older than 3 days compressed, 1.9 to 0.2 GB')]),
    found: reactive([{ name: '192.168.20.20', address: '192.168.20.20:502', what: 'Modbus TCP', looks: 'PLC-1', state: 'Known' }, { name: '192.168.20.21', address: '192.168.20.21:502', what: 'Modbus TCP', looks: 'PLC-2', state: 'Known' }]),
    pairing: [F('Plant', 'Oil mill'), F('Frappe Factory', 'erp.ivarse.ng'), F('Reads', 'Values, tag names and whether a device answers'), F('Paired', '6 Nov 2026 by Zainab U.'), F('Certificate', 'Renews by itself, next on 6 Feb 2027')],
    drops: [{ name: '20 Nov, 14:10', at: '20 Nov, 14:10', length: '6 min', why: 'The internet at the plant was down' }],
  },
}
