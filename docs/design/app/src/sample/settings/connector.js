// The Connector panel: where a plant runs, what it links to and how its live
// data comes in. `state` picks one of the cases below from the Preview menu.
import { S, badge, button, pick, row, value } from './rows'

const places = [
  { value: 'box', label: 'On the plant’s own box', description: 'Every screen, alarm and kiosk works without the internet. ERPNext is on another site, linked by an API key.' },
  { value: 'both', label: 'On the plant’s own box, with ERPNext', description: 'For very poor internet, or a plant that keeps its own stock and accounts.' },
  { value: 'site', label: 'On the ERPNext site, with an edge box', description: 'The box reads the machines, sounds alarms and keeps kiosks working. Other screens need the internet.' },
]
const live = {
  label: 'Live data',
  rows: [row('Direct from the machines', 'The box reads PLCs and meters over Modbus, OPC UA and MQTT.', S(true)), row('ThingsBoard', 'Use a ThingsBoard server you already have.', S(false)), row('Update open screens every', 'Interlocked tags always go the moment they change.', pick('2 s', '1 s', '5 s', '10 s'))],
}
const edgePage = row('Edge box page', 'For checking the box itself, on the plant network only.', button('Open', 'lucide-external-link', 'desk'))
const records = (to, waiting = '0', rejected = ['0', 'gray']) => ({
  label: `Records sent to ${to}`,
  rows: [row('Sent and confirmed', 'Every record has its own number.', value('Up to 48,213, no gaps')), row('Waiting on the box', 'Sent in order once the link is back.', value(waiting)), row('Rejected', `Records that ${to} could not accept.`, badge(...rejected)), row('Daily check', 'At 00:05 the box compares each day’s records.', badge('Matched', 'green'))],
})

const cases = {
  unsaved: { unsaved: true },
  test: { alert: { theme: 'red', title: 'ERPNext did not answer the test at 08:47', text: 'The box is running and on the internet. 2 records wait on it.', action: 'Test again' }, status: ['No answer', 'red'], waiting: '2' },
  offline: { alert: { theme: 'amber', title: 'No internet at Koyo 1 since 08:33', text: 'Nothing stops at the plant. 37 records wait and go to ERPNext in order.' }, status: ['Offline', 'amber'], waiting: '37' },
  key: { alert: { theme: 'red', title: 'ERPNext refused Koyo 1’s API key at 08:41', text: 'The key was replaced on ERPNext, or its user was turned off. 5 records wait.', action: 'Replace key' }, status: ['Key refused', 'red'], waiting: '5' },
  rejected: { alert: { theme: 'amber', title: 'ERPNext rejected 1 record', text: 'Stop K1-DT-004417 belongs to WO-0409, which was cancelled at 09:12. Everything after it went through.', action: 'Pick another work order' }, rejected: ['1', 'amber'] },
  noFactory: { alert: { theme: 'amber', title: 'Koyo 1 has no backup outside the plant', text: 'Frappe Factory isn’t installed on erp.ivarse.ng, so there is no nightly backup there.', action: 'Set up a backup' }, installed: false },
  backup: { installed: false, bucket: true },
  backupFailed: { alert: { theme: 'red', title: 'Last night’s backup did not arrive', text: 'The newest copy is from 21 Nov at 00:04. The next try is tonight.', action: 'Back up now' }, installed: false, bucket: true, copied: ['Failed', 'red'] },
  both: { place: 'both' },
  site: { place: 'site' },
  uplink: { place: 'site', alert: { theme: 'red', title: 'The link from Koyo 1 is down since 08:33', text: 'Screens show the values from 08:33. The box holds up to 7 days of readings, and kiosks keep what is entered.' }, status: ['Down', 'red'] },
  code: { place: 'site', alert: { theme: 'amber', title: 'The pairing code ran out', text: 'It was made yesterday at 08:12 and never used. A code works for 24 h.', action: 'New code' }, status: ['Not paired', 'amber'] },
}
export const connectorStates = { live: 'Connected', unsaved: 'Not saved yet', test: 'The test failed', offline: 'No internet', key: 'Key refused', rejected: 'A record was rejected', noFactory: 'No backup', backup: 'Backup to a bucket', backupFailed: 'Backup failed', both: 'ERPNext at the plant too', site: 'On the ERPNext site', uplink: 'Link down', code: 'Pairing code ran out' }

const own = (c) => [
  { label: 'This plant’s box', rows: [row('Address', 'Tablets and screens open this on the plant network.', { type: 'text', value: 'https://koyo1.factory.local', readonly: true, wide: true }), row('Box', 'OpsEdge K1, version 0.4.2.', badge('Running', 'green')), row('Disk encryption', 'A stolen box can’t be read.', badge('On', 'green')), row('Open from outside the plant', 'Through an outbound tunnel. Leave it off unless someone needs it.', S(!!c.unsaved)), edgePage] },
  { label: 'ERPNext', rows: [
    row('Site', 'The box calls out to it. Nothing calls into the plant.', { type: 'text', value: 'erp.ivarse.ng', wide: true }), row('Link', c.status ? 'Last posted at 08:33.' : 'Last posted at 08:45.', badge(...(c.status ?? ['Connected', 'green']))), row('API key', 'Ends in a4f2, made on 3 Nov.', button('Replace key', '', 'key')),
    ...(c.installed === false ? [] : [row('Show this plant on the all-plants pages', 'With the records it already posts, and its status every 15 s.', S(true))]),
    ...(c.bucket ? [row('Nightly backup', 'To your own storage bucket, encrypted. s3://koyo-backups/koyo-1', badge(...(c.copied ?? ['Done 00:04', 'green'])))] : c.installed === false ? [row('Nightly backup', 'Needs Frappe Factory on that site, or a storage bucket.', badge('None', 'amber'))] : [row('Nightly backup', 'Copied to that site over the same link, encrypted.', badge('Done 02:00', 'green'))]),
  ] },
  records('ERPNext', c.waiting, c.rejected),
]
const both = () => [
  { label: 'This plant’s box', rows: [row('Address', 'Tablets and screens open this on the plant network.', { type: 'text', value: 'https://koyo1.factory.local', readonly: true, wide: true }), row('ERPNext', 'Version 15.42 on this box, so there is no key and nothing to wait for.', badge('Linked', 'green')), row('Disk encryption', 'The disk also holds stock and accounts.', badge('On', 'green')), edgePage] },
  { label: 'Head office', rows: [row('Copy records to head office', 'Turn it off for a plant that runs on its own.', S(true)), row('Site', '', { type: 'text', value: 'erp.ivarse.ng', wide: true }), row('Link', 'Last confirmed 4 s ago.', badge('In sync', 'green')), row('API key', 'Ends in 20dd, made on 3 Nov.', button('Replace key', '', 'key')), row('What is copied', 'Plant status, shift summaries, runs, stops, trips and quality results. Readings and kiosk sign-ins stay here.', null)] },
  records('head office'),
]
const site = (c) => [
  { label: 'The ERPNext site', rows: [row('Address', 'Frappe Factory and ERPNext are both installed here.', { type: 'text', value: 'https://erp.ivarse.ng', readonly: true, wide: true }), row('ERPNext', 'Version 15.42 on this site, so there is no key.', badge('Linked', 'green')), row('If the plant loses this site', 'The box keeps the kiosks working and keeps what they enter.', badge('Kiosks keep working', 'green'))] },
  { label: 'Link from the edge box', rows: [row('Broker', 'The box connects out to it, so the plant needs no open port.', { type: 'text', value: 'mqtts://erp.ivarse.ng:8883', readonly: true, wide: true }), row('Password', 'For this plant’s own topics. Shown once.', button('Reset', '', 'key')), row('Pair the box', 'Run opsedge pair with this code on the box.', { type: 'code', value: 'K1-7QF-2M9', label: 'New code' }), row('Link', c.status ? 'Last message at 08:33.' : 'Connected for 3 h 12 min.', badge(...(c.status ?? ['Connected', 'green']))), row('Keep readings while the link is down', 'Then send them in order.', pick('7 days', '3 days', '14 days')), edgePage] },
]

export const connector = (plant, state) => {
  const c = cases[state] ?? {}
  const place = c.place ?? { 'rice-mill': 'both', 'oil-mill': 'site', 'plant-b': 'site' }[plant.id] ?? 'box'
  const named = (a) => a && { ...a, title: a.title.replace('Koyo 1', plant.name) }
  return {
    title: 'Connector', text: `Where ${plant.name} runs, what it links to and how its live data comes in.`,
    actions: c.unsaved ? [button('Discard', '', 'saved'), { ...button('Save', '', 'saved'), solid: true }] : [button('Test now', 'lucide-activity', 'tested')],
    alert: named(c.alert),
    sections: [{ label: 'Where Frappe Factory runs', choices: { value: place, options: places } }, ...{ box: own, both, site }[place](c), live],
  }
}
