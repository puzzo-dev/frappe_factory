// The edge box at Koyo 1, on its own local page. The same devices and tags as the
// portal's lists, as the box sees them.
import { sampleLists } from './lists'

const F = (label, value, badge) => ({ label, value, badge })
const row = (name, note, state = 'Running') => ({ name, note, state })
const services = (link, state) => [
  row('Frappe Factory', 'Koyo 1, 6 people signed in'), row('Agent', 'Reads 5 devices, 1,204 values a minute'), row('ERPNext link', link, state), row('Local broker', '3 clients'),
  row('Records', '2.1 GB'), row('Readings', '41 of 400 GB'), row('Local alarms', '4 active, siren silenced at 08:15'), row('OpsKiosk', '4 tablets, saved straight to this box'),
]
const box = (clock = F('Clock', 'Synced 4 min ago')) => [clock, F('Disk', '41% used, encrypted'), F('Memory', '6.1 of 16 GB'), F('Processor', '18%'), F('Power', 'On the UPS, 92%. Mains from the generator'), F('Version', 'OpsEdge 0.4.2'), F('Config', 'Version 41, applied 22 Nov at 07:58')]
const card = (title, value, deltaCaption) => ({ title, value, deltaCaption })
export const status = (state) => ({
  live: { cards: [card('ERPNext link', 'Connected', 'For 3 h 12 min'), card('Waiting for ERPNext', 0, 'Last posted at 08:45'), card('Devices', '5 of 5', `${sampleLists.tags.length} tags`), card('Values a minute', '1,204', 'Last hour')], services: services('erp.ivarse.ng, last posted at 08:45'), box: box() },
  down: {
    alert: { theme: 'amber', title: 'No internet since 08:33', text: 'Frappe Factory, the kiosks and the alarms run on this box and carry on. Records for ERPNext wait here and go out in order.', action: 'Try the GSM backup' },
    cards: [card('ERPNext link', 'Down', 'Tries every 30 s'), card('Waiting for ERPNext', 37, 'Kept on this box'), card('Devices', '5 of 5', `${sampleLists.tags.length} tags`), card('Values a minute', '1,204', 'Last hour')], services: services('Trying erp.ivarse.ng again', 'Trying again'), box: box(),
  },
  clock: {
    alert: { theme: 'amber', title: 'Posting to ERPNext waits until the clock is synced', text: 'A wrong time puts stops and trips in the wrong shift. Allow UDP 123 to a time server, or use the plant’s router as one.', action: 'Set the time server' },
    cards: [card('ERPNext link', 'Paused', 'Until the clock is synced'), card('Waiting for ERPNext', 12, 'Kept on this box'), card('Devices', '5 of 5', `${sampleLists.tags.length} tags`), card('Values a minute', '1,204', 'Last hour')], services: services('12 records wait', 'Paused'), box: box(F('Clock', 'Not synced for 3 days, may be 4 min off')),
  },
}[state] ?? status('live'))
export const values = Array.from({ length: 31 }, (_, i) => ({ time: `2026-11-22T${i < 7 ? '07' : '08'}:${String((46 + i * 2) % 60).padStart(2, '0')}:00`, value: 1204 + Math.round(14 * Math.sin(i / 2.3)) - (i === 5 ? 180 : 0) }))

const answer = { 'plc-1': '12 ms', 'at-401': '22 ms', 'filler-plcs': '14 ms', 'gen-1': '61 ms', 'em-1': 'None' }
const every = { 'plc-1': '1 s', 'at-401': '2 s', 'filler-plcs': '1 s', 'gen-1': '5 s', 'em-1': '5 s' }
export const devices = (state) => {
  const rows = sampleLists.devices.filter((d) => answer[d.name]).map((d) => ({ name: d.name, title: d.title, protocol: d.protocol, address: d.address, tags: d.tags, answer: answer[d.name], every: every[d.name], state: d.state === 'Offline' ? 'Offline' : 'Online' }))
  return rows.map((r) => (r.name === 'em-1' ? { ...r, answer: '48 ms', state: 'Online' } : r.name === 'gen-1' && state === 'offline' ? { ...r, answer: 'None', state: 'Offline' } : r))
}
export const tags = sampleLists.tags.map((t) => ({ name: t.name, title: t.title, device: t.device, address: t.address, reading: t.reading, quality: t.quality, at: t.quality === 'Good' ? '08:46:11' : '06:36:02' }))
export const found = [
  { name: 'F11', address: 'factory/koyo/filler/11', what: 'MQTT, 6 topics', looks: 'An eleventh sachet filler', state: 'Found' }, { name: '192.168.10.44', address: '192.168.10.44:502', what: 'Modbus TCP, 9 registers', looks: 'A pump drive', state: 'Found' },
  { name: '192.168.10.47', address: '192.168.10.47:502', what: 'Modbus TCP, 2 registers', looks: 'A diesel tank level', state: 'Found' }, { name: '192.168.10.20', address: '192.168.10.20:502', what: 'Modbus TCP', looks: 'PLC-1', state: 'Known' },
  { name: '192.168.10.31', address: '192.168.10.31:502', what: 'Modbus TCP', looks: 'EM-1 energy meter', state: 'Known' }, { name: 'COM2, unit 1', address: 'COM2, unit 1', what: 'Modbus RTU', looks: 'Gen-1 controller', state: 'Known' },
]
export const registers = [['40001', '17204', 'A counter, rising'], ['40003', '12.5', 'Flow, m³/h'], ['40005', '10.0', 'Pressure, bar'], ['40011', '1', 'A run bit'], ['40021', '742, or 74.2 with ÷10', 'Level, %']].map(([name, value, looks]) => ({ name, value, looks }))
const L = (at, level, from, text) => ({ name: at, at, level, from, text })
export const logs = [
  L('08:46:11', 'Info', 'ERPNext link', 'Posted 2 stops and 1 job card'), L('08:41:02', 'Warning', 'Agent', 'F9.COUNT has no new value for 3 reads'), L('08:14:00', 'Info', 'Local alarms', 'AT-401 lead trip, stack light on'), L('07:58:30', 'Info', 'Config', 'Version 41 applied, new tags and 18 alarm definitions'),
  L('07:40:08', 'Info', 'Agent', 'Power changed from grid to generator, 8 s gap'), L('06:02:15', 'Info', 'Agent', 'Power changed from generator to grid, 6 s gap'), L('05:32:10', 'Info', 'Agent', 'F9 is in maintenance, MNT-0088. Read every 10 s'), L('05:16:02', 'Info', 'ERPNext link', 'Connected again, 6 records posted in order'),
  L('05:12:44', 'Error', 'ERPNext link', 'No answer for 4 min. Records are kept here'), L('03:00:00', 'Info', 'Readings', 'Data older than 7 days compressed, 4.1 to 0.4 GB'), L('02:14:51', 'Warning', 'Agent', 'Gen-1 controller did not answer 3 times, then did'), L('00:00:05', 'Info', 'Clock', 'In sync, 3 ms off'),
]
export const network = (paired) => paired
  ? [F('Plant LAN', '192.168.10.10, fixed', ['Up', 'green']), F('Machine network', '10.0.1.20, fixed', ['Up', 'green']), F('Internet', 'Through 192.168.10.1, 38 ms. Outgoing only', ['Up', 'green']), F('Backup', 'GSM modem, used if the LAN is down', ['Ready', 'gray']), F('Name', 'opsedge-k1.local')]
  : [F('Plant LAN', '192.168.20.14, by DHCP', ['Up', 'green']), F('Machine network', 'No cable', ['Down', 'red']), F('Internet', 'Needed for this step only', ['Up', 'green'])]
export const pairing = [F('Plant', 'Koyo 1'), F('Its site', 'koyo1.factory.local, on this box'), F('ERPNext', 'erp.ivarse.ng'), F('Paired', '3 Nov 2026 by Ngozi E.'), F('Certificate', 'Renews by itself, next on 3 Feb 2027')]
export const drops = [['22 Nov, 05:12', '4 min', 'No internet. 6 records waited, all were posted'], ['19 Nov, 02:00', '1 min', 'The certificate was renewed'], ['17 Nov, 14:31', '3 min', 'Restarted for update 0.4.2'], ['16 Nov, 09:02', '22 min', 'The plant’s switch was replaced. GSM backup used']].map(([at, length, why]) => ({ name: at, at, length, why }))
