// A Plant and a Kiosk as records. In the app:
//   useDoc({ doctype: 'Plant', name }) and useDoc({ doctype: 'Kiosk', name })
// with `setValue` to save, and the Version list for the activity, since both
// DocTypes track changes. A new one takes its first values from the plant's
// Process Template; nothing links it to the template after that.
import { addDevice } from '@/data/devices'
import { withParts } from '@/data/recordParts'
import { assetsOfPlant, devicesOfPlant, plantDocs, tagsOfPlant } from '@/data/hmi'
import { kiosks } from '@/data/kiosks'
import { linesOf, setLines } from '@/data/productLines'
import { plantById, plants } from '@/sample/plants'
import { kioskRow, sampleLists } from '@/sample/lists'
import { kioskPage, plantPage } from '@/sample/plantRecords'
import { sampleResource } from '@/sample/resource'
import { people, preview } from '@/sample/preview'
import { user } from '@/stores/session'

const rowOf = (list, name) => sampleLists[list].find((r) => r.name === name)
const logged = (row, text) => (row.log = [{ at: 'Today, 08:46', who: user.value.name, text, icon: 'lucide-pencil' }, ...(row.log ?? [])])

export const usePlantRecord = (id) => sampleResource(() => (plantDocs[id] ? withParts(plantPage(plantDocs[id], rowOf('plants', id))) : null))
export const useKioskRecord = (code) => sampleResource(() => (rowOf('kiosks', code) ? withParts(kioskPage(kiosks[code], rowOf('kiosks', code)), 'kiosks', rowOf('kiosks', code)) : null))

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// A new Plant, from the steps of New plant or from Duplicate. `assets` are the
// ERPNext assets at its location, `devices` the ones a person gave a code and an
// icon, and `layout` is the JSON field.
export const runsOn = (where, erp = true) => (erp ? { box: 'Own box, ERPNext on another site', both: 'Own box, with ERPNext on it', site: 'On the ERPNext site' } : { box: 'Own box', site: 'On your own Frappe site' })[where]
export function addPlant(doc, { assets = [], devices = [], lines = [] } = {}) {
  let id = slug(doc.plant_name)
  for (let n = 2; plantDocs[id]; n++) id = `${slug(doc.plant_name)}-${n}`
  const status = 'Connecting'
  const drawings = (doc.layout?.drawings ?? []).map((d) => ({ ...d, name: `${id}-${slug(d.title)}` }))
  plantDocs[id] = { doctype: 'Plant', pinned_tags: [], shift_numbers: ['Good output', 'Downtime', 'Open run', 'Supervisor'], show_power: 1, is_active: 1, edge_tool: 'OpsEdge', edge_box: '', layout_version: 0, ...doc, name: id, layout: { drawings } }
  const plant = { id, head: doc.plant_head, name: doc.plant_name, code: doc.plant_code, makes: doc.industry, site: doc.address?.split(',').at(-1).trim() ?? '', status, oee: null, made: null, planned: null, unit: '', seen: '', box: doc.edge_tool === 'ThingsBoard' ? 'ThingsBoard' : doc.edge_box ? `${doc.edge_box}, not paired` : 'OpsEdge, no box yet' }
  plants.push(plant)
  plantById[id] = plants.at(-1)
  sampleLists.plants.push({ ...plant, name: id, title: doc.plant_name, plant: id, urgency: 1, industry: doc.industry, company: doc.company, runs: doc.runs_on, kiosks: 0, alarms: null, trips: 0, holds: 0, stops: null, link: 'Never connected', added: true })
  for (const a of assets) assetsOfPlant(id)[a.name] = a
  setLines(id, lines.length ? lines : [{ title: 'Line 1' }])
  const codeOf = Object.fromEntries(linesOf(id).map((l) => [l.title, l.code]))
  for (const { line, ...d } of devices) addDevice(id, { ...d, ...(codeOf[line] && { lines: [codeOf[line]] }) })
  // Who adds a plant may see it: in the app a User Permission is added with it.
  people[preview.person].plants?.push(id)
  logged(rowOf('plants', id), 'added the plant')
  return id
}
export function savePlant(id, values, what = 'changed the plant') {
  const doc = Object.assign(plantDocs[id], values)
  Object.assign(plantById[id], { name: doc.plant_name, code: doc.plant_code, head: doc.plant_head })
  const row = Object.assign(rowOf('plants', id), { title: doc.plant_name, industry: doc.industry, company: doc.company, head: doc.plant_head, runs: doc.runs_on })
  logged(row, what)
}
export function saveKiosk(code, values, what = 'changed the kiosk') {
  Object.assign(kiosks[code], values)
  logged(Object.assign(rowOf('kiosks', code), kioskRow(kiosks[code])), what)
}
// A kiosk's JSON fields for another plant: what that plant has stays, the rest is
// named, so nothing on a new kiosk points at another plant's devices.
export function copyKiosk(doc, plant) {
  const same = plant === doc.plant
  const [devices, tags, layouts] = [devicesOfPlant(plant), tagsOfPlant(plant), plantDocs[plant].layout.drawings.map((d) => d.name)]
  const positions = new Set(sampleLists.positions.filter((p) => p.plant === plant).map((p) => p.title))
  const out = new Set()
  const keep = (list, has) => list.filter((x) => (has(x) ? true : (out.add(x), false)))
  if (same) return JSON.parse(JSON.stringify({ manages: doc.manages, blocks: doc.blocks, leftOut: [] }))
  const manages = doc.manages.filter((m) => keep([m.position], (x) => positions.has(x)).length).map((m) => ({ position: m.position, people: [], devices: keep(m.devices, (d) => devices[d]) }))
  const blocks = doc.blocks.map((b) => {
    const { layout, ...settings } = JSON.parse(JSON.stringify(b.settings ?? {}))
    if (settings.devices) settings.devices = keep(settings.devices, (d) => devices[d])
    if (settings.tags) settings.tags = keep(settings.tags, (t) => tags[t])
    if (layout && keep([layout], (l) => layouts.includes(l)).length) settings.layout = layout
    return { ...b, shown_to: b.shown_to.filter((t) => positions.has(t)), settings }
  })
  return { manages: manages.length ? manages : [{ position: [...positions][0] ?? 'Plant engineer', people: [], devices: [] }], blocks, leftOut: [...out] }
}
export function addKiosk({ plant, title, place, tablet, runs_on, position, manages, login_again = '30 days', sign_out = '5 min' }, blocks) {
  const base = `${plant}-${(tablet || title).toLowerCase().replace(/^t-(?=\d)/, 't').replace(/[^a-z0-9]+/g, '-')}`
  let code = base
  for (let n = 2; kiosks[code]; n++) code = `${base}-${n}`
  kiosks[code] = { doctype: 'Kiosk', kiosk_code: code, plant, title, place, tablet, runs_on, login_again, sign_out, manages: manages ?? [{ position, people: [], devices: [] }], blocks }
  sampleLists.kiosks.unshift({ ...kioskRow(kiosks[code]), added: true })
  logged(rowOf('kiosks', code), 'added the kiosk')
  return code
}
export const removeKiosk = (code) => {
  sampleLists.kiosks.splice(sampleLists.kiosks.findIndex((k) => k.name === code), 1)
}
