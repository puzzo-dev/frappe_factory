// Product lines. In the app: useList({ doctype: 'Plant Area', filters: { plant,
// area_type: 'Line' } }). A plant with one line never asks for it anywhere: every
// record gets that line by itself, and Line shows in no list, form or page.
import { devicesOfPlant, tagsOfPlant } from '@/data/hmi'
import { sampleLists } from '@/sample/lists'
import { plants } from '@/sample/plants'
import { productLines } from '@/sample/productLines'
import { sees } from '@/stores/session'

export const linesOf = (plant) => productLines[plant] ?? []
export const hasLines = (plant) => linesOf(plant).length > 1
// Somewhere this person can see there is more than one line in a plant.
export const anyLines = () => plants.some((p) => sees(p.id) && hasLines(p.id))
// Of the whole company: it decides who runs the plants here.
export const lineCount = () => plants.reduce((n, p) => n + linesOf(p.id).length, 0)
export const titlesOf = (plant) => (plant ? [plant] : plants.map((p) => p.id).filter(sees)).filter(hasLines).flatMap((p) => linesOf(p).map((l) => l.title))
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
// A Workstation is in one line at a time.
const leave = (plant, stations, but) => linesOf(plant).forEach((l) => l.code !== but && (l.workstations = l.workstations.filter((w) => !stations.includes(w))))
export function addLine(plant, { title, makes = '', workstations = [] }) {
  leave(plant, workstations)
  productLines[plant] = [...linesOf(plant), { code: slug(title), title, makes, workstations }]
}
export const setLines = (plant, lines) => (productLines[plant] = lines.map((l) => ({ code: slug(l.title), makes: '', workstations: [], ...l })))
export const saveLine = (plant, code, values) => (leave(plant, values.workstations ?? [], code), Object.assign(linesOf(plant).find((l) => l.code === code), values))

// Which line a row belongs to, by title: the one on the record, or the line of its
// device, tag or workstation. On the server this is the record's own Link field,
// filled in when it is made.
const byWorkstation = (plant, w) => linesOf(plant).filter((l) => l.workstations.includes(w)).map((l) => l.title)
const byDevice = (plant, text = '') => {
  const all = devicesOfPlant(plant)
  const code = Object.keys(all).sort((a, b) => b.length - a.length).find((c) => new RegExp(`(^|[^\\w-])${c}([^\\w-]|$)`).test(text)) ?? tagsOfPlant(plant)[text]?.device
  return code ? (all[code]?.lines ?? []).map((l) => linesOf(plant).find((x) => x.code === l)?.title).filter(Boolean) : []
}
// Whether a device or tag named in `text` belongs to a line. A shared machine, or
// something with no device, belongs to every line.
export const servesLine = (plant, code, text) => {
  const titles = byDevice(plant, text)
  return !titles.length || titles.includes(linesOf(plant).find((l) => l.code === code)?.title)
}
const first = { production: (r) => byWorkstation(r.plant, r.line), jobCards: (r) => byWorkstation(r.plant, r.workstation), rejects: (r) => byDevice(r.plant, r.device), faults: (r) => byDevice(r.plant, r.device), downtime: (r) => byDevice(r.plant, r.where), alarms: (r) => byDevice(r.plant, r.source), interlocks: (r) => byDevice(r.plant, r.source), maintenance: (r) => byDevice(r.plant, r.machine), devices: (r) => byDevice(r.plant, r.name), tags: (r) => byDevice(r.plant, r.device), trips: (r) => byDevice(r.plant, sampleLists.interlocks.find((i) => r.interlock.startsWith(i.name))?.source) }
export function lineOf(list, row) {
  if (!hasLines(row.plant)) return ''
  if (row.product_line) return row.product_line
  if (list === 'workOrders') return lineOf('jobCards', sampleLists.jobCards.find((c) => c.order === row.name) ?? row)
  if (list === 'holds') {
    const trip = /\S*TRIP-\d+/.exec(row.reason)?.[0]
    return trip ? lineOf('trips', sampleLists.trips.find((t) => t.name === trip)) : ''
  }
  if (list === 'kiosks') return [...new Set((row.manages ?? []).flatMap((d) => byDevice(row.plant, d)))].join(', ')
  return (first[list]?.(row) ?? []).join(', ')
}
