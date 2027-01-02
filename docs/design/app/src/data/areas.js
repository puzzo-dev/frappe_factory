// Which area a row belongs to. In the app `area` is a Link field on Alarm, Fault,
// Reject, Downtime Entry and Maintenance Job, filled in from the device when the
// record is made, and a filter through the device for Device and Tag.
import { areaOfDevice, areaTitle, areasOf, plantDocs } from '@/data/hmi'
import { deviceNamed } from '@/data/deviceNamed'
import { sampleLists } from '@/sample/lists'

export { deviceNamed }
const names = { alarms: 'source', devices: 'name', tags: 'device', readings: 'device', downtime: 'device', interlocks: 'source', maintenance: 'device', faults: 'device', rejects: 'device' }
export function areaCodeOf(list, row) {
  if (row.area_code != null) return row.area_code
  if (list === 'trips') return areaCodeOf('interlocks', { plant: row.plant, source: sampleLists.interlocks.find((i) => row.interlock?.startsWith(i.name))?.source })
  if (!names[list]) return ''
  const named = row[names[list]]
  const code = deviceNamed(row.plant, Array.isArray(named) ? named[0] : named)
  return code ? areaOfDevice(row.plant, code) ?? '' : ''
}
export const areaOf = (list, row) => (names[list] || list === 'trips' ? areaTitle(row.plant, areaCodeOf(list, row)) : '')
export const areaTitles = (plant) => [...new Set((plant ? [plant] : Object.keys(plantDocs)).flatMap((p) => areasOf(p).map((a) => a.area_name)))]
