// The Connector panel: where a plant runs, what it links to and where its readings
// come from. `state` picks one of the cases below from the Preview menu.
import { plantDocs, toolOf } from '@/data/hmi'
import { hasERPNext } from '@/stores/session'
import { S, badge, button, pick, row, value } from './rows'

const placesOf = (tool) => (hasERPNext.value
  ? [
      { value: 'box', label: 'On the plant’s own box', description: 'Every screen, alarm and kiosk works without the internet. ERPNext is on another site, linked by an API key.' },
      { value: 'both', label: 'On the plant’s own box, with ERPNext', description: 'For very poor internet, or a plant that keeps its own stock and accounts.' },
      { value: 'site', label: 'On the ERPNext site', description: tool === 'OpsEdge' ? 'The OpsEdge box reads the machines, sounds alarms and keeps kiosks working. Other screens need the internet.' : 'Every screen and kiosk needs the internet, and alarms need the link to ThingsBoard.' },
    ]
  : [
      { value: 'box', label: 'On the plant’s own box', description: 'Every screen, alarm and kiosk works without the internet.' },
      { value: 'site', label: 'On your own Frappe site', description: 'Screens need the internet.' },
    ])
const tools = [
  { value: 'OpsEdge', label: 'OpsEdge', description: 'Its own app on a box at the plant. It reads the machines and keeps every reading there.' },
  { value: 'ThingsBoard', label: 'ThingsBoard', description: 'A ThingsBoard server you already have. It keeps the readings, and its rules send alarms here.' },
]
// Everything above this panel reads the same from both. What differs is only here:
// how the tool is reached, and what it says about itself.
const live = (plant, tool, c) => ({
  label: `Readings from ${tool}`,
  rows: [
    ...(tool === 'OpsEdge' ? [edgePage] : [
      row('Server', 'One for the company, under Company settings, ThingsBoard.', value('tb.ivarse.ng')),
      row('Customer there', 'The devices this plant may use.', { type: 'text', value: plant.name }),
      row('Token', 'Its rule chain sends it with every message. Shown once.', button('Reset', '', 'key')),
    ]),
    row('Status', c.silent ? 'Last reading at 08:21.' : fresh(plant) ? 'Nothing has arrived yet.' : `Last reading ${plant.status === 'Offline' ? '3 h 12 min' : '2 s'} ago.`, badge(...(c.silent ? ['Not arriving', 'red'] : fresh(plant) ? ['Waiting', 'amber'] : plant.status === 'Offline' ? ['Not arriving', 'red'] : ['Arriving', 'green']))),
    row('Update open screens every', 'Interlocked tags always go the moment they change.', pick('2 s', '1 s', '5 s', '10 s')),
  ],
})
const edgePage = row('OpsEdge', 'The box’s own app: what it reads, how, and how long it keeps it. On the plant network only.', button('Open', 'lucide-external-link', 'desk'))
const records = (to, waiting = '0', rejected = ['0', 'gray']) => ({
  label: `Records sent to ${to}`,
  rows: [row('Sent and confirmed', 'Every record has its own number.', value('Up to 48,213, no gaps')), row('Waiting on the box', 'Sent in order once the link is back.', value(waiting)), row('Rejected', `Records that ${to} could not accept.`, badge(...rejected)), row('Daily check', 'At 00:05 the box compares each day’s records.', badge('Matched', 'green'))],
})

const cases = {
  unsaved: { unsaved: true },
  test: { alert: { theme: 'red', title: 'ERPNext did not answer the test at 08:47', text: 'The box is running and on the internet. 2 records wait on it.', action: 'Test again', does: 'tested' }, status: ['No answer', 'red'], waiting: '2' },
  offline: { alert: { theme: 'amber', title: 'No internet at Koyo 1 since 08:33', text: 'Nothing stops at the plant. 37 records wait and go to ERPNext in order.' }, status: ['Offline', 'amber'], waiting: '37' },
  key: { alert: { theme: 'red', title: 'ERPNext refused Koyo 1’s API key at 08:41', text: 'The key was replaced on ERPNext, or its user was turned off. 5 records wait.', action: 'Replace key', does: 'key' }, status: ['Key refused', 'red'], waiting: '5' },
  rejected: { alert: { theme: 'amber', title: 'ERPNext rejected 1 record', text: 'Stop K1-DT-004417 belongs to WO-0409, which was cancelled at 09:12. Everything after it went through.', action: 'Pick another work order', does: 'order' }, rejected: ['1', 'amber'] },
  noFactory: { alert: { theme: 'amber', title: 'Koyo 1 has no backup outside the plant', text: 'Frappe Factory isn’t installed on erp.ivarse.ng, so there is no nightly backup there.', action: 'Set up a backup', does: 'bucket' }, installed: false },
  backup: { installed: false, bucket: true },
  backupFailed: { alert: { theme: 'red', title: 'Last night’s backup did not arrive', text: 'The newest copy is from 21 Nov at 00:04. The next try is tonight.', action: 'Back up now', does: 'backup' }, installed: false, bucket: true, copied: ['Failed', 'red'] },
  both: { place: 'both' },
  site: { place: 'site' },
  silent: { silent: true, alert: { theme: 'red', title: 'ThingsBoard has sent nothing from Koyo 1 since 08:21', text: 'Screens show the values from 08:21, and no alarm can arrive. Check the server, then its rule chain.', action: 'Test again', does: 'tested' } },
  uplink: { place: 'site', alert: { theme: 'red', title: 'The link from Koyo 1 is down since 08:33', text: 'Screens show the values from 08:33. The box holds up to 7 days of readings, and kiosks keep what is entered.' }, status: ['Down', 'red'] },
  code: { place: 'site', alert: { theme: 'amber', title: 'The pairing code ran out', text: 'It was made yesterday at 08:12 and never used. A code works for 24 h.', action: 'New code', does: 'code' }, status: ['Not paired', 'amber'] },
}
export const connectorStates = { live: 'Connected', unsaved: 'Not saved yet', test: 'The test failed', offline: 'No internet', key: 'Key refused', rejected: 'A record was rejected', noFactory: 'No backup', backup: 'Backup to a bucket', backupFailed: 'Backup failed', both: 'ERPNext at the plant too', site: 'On the ERPNext site', uplink: 'Link down', code: 'Pairing code ran out', silent: 'ThingsBoard is silent' }

const addressOf = (plant) => `https://${plant.id.replaceAll('-', '')}.factory.local`
const fresh = (plant) => plant.status === 'Connecting'
const boxRow = (plant) => row('Box', `${plant.box.replace(', v', ', version ').replace(', not paired', '')}.`, badge(...(fresh(plant) ? ['Not paired yet', 'amber'] : plant.status === 'Offline' ? ['No answer', 'red'] : ['Running', 'green'])))
const own = (c, plant, tool) => [
  { label: 'This plant’s box', rows: [row('Address', 'Tablets and screens open this on the plant network.', { type: 'text', value: addressOf(plant), readonly: true, wide: true }), ...(tool === 'OpsEdge' ? [boxRow(plant)] : []), row('Open from outside the plant', 'Through an outbound tunnel. Leave it off unless someone needs it.', S(!!c.unsaved))] },
  ...(!hasERPNext.value ? [{ label: 'Backup', rows: [row('Nightly backup', 'To your own storage bucket, encrypted.', badge('Done 00:04', 'green'))] }] : [{ label: 'ERPNext', rows: [
    row('Site', 'The box calls out to it. Nothing calls into the plant.', { type: 'text', value: 'erp.ivarse.ng', wide: true }), row('Link', fresh(plant) ? 'Nothing posted yet.' : c.status ? 'Last posted at 08:33.' : 'Last posted at 08:45.', badge(...(c.status ?? (fresh(plant) ? ['Not used yet', 'gray'] : ['Connected', 'green'])))), row('API key', 'Ends in a4f2, made on 3 Nov.', button('Replace key', '', 'key')),
    ...(c.installed === false ? [] : [row('Show this plant on the all-plants pages', 'With the records it already posts, and its status every 15 s.', S(true))]),
    ...(c.bucket ? [row('Nightly backup', 'To your own storage bucket, encrypted. s3://koyo-backups/' + plant.id, badge(...(c.copied ?? ['Done 00:04', 'green'])))] : c.installed === false ? [row('Nightly backup', 'Needs Frappe Factory on that site, or a storage bucket.', badge('None', 'amber'))] : [row('Nightly backup', 'Copied to that site over the same link, encrypted.', badge('Done 02:00', 'green'))]),
  ] }]),
  ...(fresh(plant) || !hasERPNext.value ? [] : [records('ERPNext', c.waiting, c.rejected)]),
]
const both = (c, plant) => [
  { label: 'This plant’s box', rows: [row('Address', 'Tablets and screens open this on the plant network.', { type: 'text', value: addressOf(plant), readonly: true, wide: true }), row('ERPNext', 'Version 15.42 on this box, so there is no key and nothing to wait for.', badge('Linked', 'green'))] },
  { label: 'Head office', rows: [row('Copy records to head office', 'Turn it off for a plant that runs on its own.', S(true)), row('Site', '', { type: 'text', value: 'erp.ivarse.ng', wide: true }), row('Link', 'Last confirmed 4 s ago.', badge('In sync', 'green')), row('API key', 'Ends in 20dd, made on 3 Nov.', button('Replace key', '', 'key')), row('What is copied', 'Plant status, shift summaries, runs, stops, trips and quality results. Readings and kiosk sign-ins stay here.', null)] },
  ...(fresh(plant) ? [] : [records('head office')]),
]
const site = (c, plant, tool) => [
  { label: hasERPNext.value ? 'The ERPNext site' : 'Your Frappe site', rows: [row('Address', hasERPNext.value ? 'Frappe Factory and ERPNext are both installed here.' : 'Frappe Factory is installed here.', { type: 'text', value: 'https://erp.ivarse.ng', readonly: true, wide: true }), ...(hasERPNext.value ? [row('ERPNext', 'Version 15.42 on this site, so there is no key.', badge('Linked', 'green'))] : []), row('If the plant loses this site', tool === 'OpsEdge' ? 'The box keeps the kiosks working and keeps what they enter.' : 'A tablet keeps what is entered and sends it when the link is back.', badge(...(tool === 'OpsEdge' ? ['Kiosks keep working', 'green'] : ['Alarms stop', 'amber'])))] },
  ...(tool !== 'OpsEdge' ? [] : [{ label: 'Link from the edge box', rows: [row('Address for the box', 'The box connects out to it, so the plant needs no open port.', { type: 'text', value: 'erp.ivarse.ng', readonly: true, wide: true }), row('Password', 'For this plant’s box only. Shown once.', button('Reset', '', 'key')), row('Pair the box', 'Run opsedge pair with this code on the box.', { type: 'code', value: `${plant.code}-7QF-2M9`, label: 'New code' }), row('Link', fresh(plant) ? 'No message yet.' : c.status ? 'Last message at 08:33.' : 'Connected for 3 h 12 min.', badge(...(c.status ?? (fresh(plant) ? ['Not paired yet', 'amber'] : ['Connected', 'green']))))] }]),
]

// The plant's own field, `runs_on`.
export const placeOf = (id) => (/own box/i.test(plantDocs[id].runs_on) ? (/with ERPNext/.test(plantDocs[id].runs_on) && hasERPNext.value ? 'both' : 'box') : 'site')

// `picked` is what somebody chose here: { place, tool, kept }, saved or not yet.
export const connector = (plant, state, picked = null) => {
  const c = picked ? { unsaved: !picked.kept } : (cases[state] ?? {})
  const place = picked?.place ?? c.place ?? placeOf(plant.id)
  const tool = picked?.tool ?? toolOf(plant.id)
  const swap = picked && !picked.kept && tool !== toolOf(plant.id)
  const named = (a) => a && { ...a, title: a.title.replace('Koyo 1', plant.name), text: a.text.replace('K1-', `${plant.code}-`) }
  return {
    title: 'Connector', text: `What reads the machines at ${plant.name}, and where Frappe Factory runs for it.`,
    actions: c.unsaved ? [button('Discard', '', 'discard'), { ...button('Save', '', 'keep'), solid: true }] : [button('Test now', 'lucide-activity', 'tested')],
    alert: swap ? { theme: 'amber', title: `After this, each device has to be linked to what ${tool} calls it`, text: 'Assets, codes, icons, tags, layouts, limits and history stay as they are. Until a device is linked, it shows no readings.' } : named(c.alert),
    sections: [{ label: 'Edge tool', choices: { value: tool, options: tools } }, live(plant, tool, c), { label: 'Where Frappe Factory runs', choices: { value: place, options: placesOf(tool) } }, ...{ box: own, both, site }[place](c, plant, tool)],
  }
}
