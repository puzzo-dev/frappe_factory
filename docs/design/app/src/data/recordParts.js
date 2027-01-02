// What every record gets the same way: the plant it belongs to, its product line,
// where the plant has more than one, and no group of ERPNext fields where ERPNext isn't linked.
import { areaOf } from '@/data/areas'
import { lineOf } from '@/data/productLines'
import { sampleLists } from '@/sample/lists'
import { plantById } from '@/sample/plants'
import { shiftField } from '@/sample/shiftParts'
import { hasERPNext } from '@/stores/session'
import { pageOf } from '@/utils/pageOf'

// Each of these names the Shift Type and date it falls in, filled in from its time.
// The records each one links to, as fields of its side panel.
const linksOf = { alarms: ['device'], trips: ['device', 'run'], faults: ['device'], downtime: ['device', 'run', 'fault'], maintenance: ['device', 'fault'], rejects: ['run', 'device'], holds: ['run'] }
const timed = ['downtime', 'rejects', 'faults']

export function withParts(data, list, row) {
  if (!data?.sections) return data
  const line = row?.plant ? lineOf(list, row) : ''
  const sections = data.sections.filter((s) => hasERPNext.value || s.label !== 'In ERPNext')
  const has = (label) => sections.some((x) => x.fields.some((f) => f.label === label))
  const device = [row?.device ?? []].flat().filter(Boolean)
  const linked = linksOf[list] ?? []
  const fields = [
    ...(row?.plant && !has('Plant') ? [{ label: 'Plant', value: plantById[row.plant].name, route: pageOf('Plant', row.plant) }] : []),
    ...(linked.includes('run') && !has('Production run') ? [row.run ? { label: 'Production run', value: row.run, route: pageOf('Run', row.plant, { run: row.run }) } : { label: 'Production run', value: 'None was on' }] : []),
    ...(linked.includes('device') && device.length ? (device.length > 1 ? [{ label: 'Devices', value: device.join(', ') }] : [{ label: 'Device', value: [device[0], sampleLists.devices.find((d) => d.plant === row.plant && d.name === device[0])?.title].filter(Boolean).join(', '), route: pageOf('Device', row.plant, { device: device[0] }) }]) : []),
    ...(linked.includes('device') && !has('Area') && areaOf(list, row) ? [{ label: 'Area', value: areaOf(list, row) }] : []),
    ...(linked.includes('fault') && row.fault ? [{ label: 'Fault', value: row.fault, route: pageOf('Fault', row.plant, { fault: row.fault }) }] : []),
    ...(timed.includes(list) && row?.at ? [shiftField(row.at)] : []),
    ...(line ? [{ label: 'Product line', value: line }] : []),
  ]
  if (fields.length && sections[0]) sections[0] = { ...sections[0], fields: [...fields, ...sections[0].fields] }
  return { ...data, sections }
}
