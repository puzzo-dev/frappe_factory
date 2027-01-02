// A new plant: a draft Plant, filled from a Process Template. In the app each step
// saves the draft, so the person can finish it later, and `plant.create(draft)`
// makes the Plant with its Devices, layout and Kiosks in one transaction.
import { reactive } from 'vue'
import { symbols } from '@/data/hmi'
import { compose, freePlace } from '@/hmi/areas'
import { kiosks, kiosksOf } from '@/data/kiosks'
import { addKiosk, addPlant, runsOn } from '@/data/plantRecords'
import { boxName, sampleNewPlant, templates } from '@/sample/newPlant'
import { sampleLists, kioskRow } from '@/sample/lists'
import { hasERPNext } from '@/stores/session'
import { startValues } from '@/utils/form'

export { boxName, templates }
const stepValues = (steps) => Object.fromEntries(steps.map((s) => [s.value, startValues(s.sections)]))
const start = (type) => {
  const plant = sampleNewPlant(type)
  return { ...plant, values: stepValues(plant.steps), step: null, id: null }
}
const drafts = reactive({})
const keyOf = (type) => `${type}/${hasERPNext.value ? 'erp' : 'own'}`
export const newPlant = (type) => (drafts[keyOf(type)] ??= start(type))
export const startAgain = (type) => delete drafts[keyOf(type)]

// The lines on the Details step, as records. One row is a plant with one line.
export const draftLines = (draft) => draft.values.details['Product lines'].filter((l) => l.title.trim()).map((l) => ({ title: l.title.trim(), makes: l.makes }))
const codesOf = (draft) => draft.values.devices.Devices.map((r) => ({ device_code: r.code.trim(), asset: hasERPNext.value ? r.name : `new/${r.code.trim()}`, symbol: r.symbol || 'machine-generic', symbol_version: symbols[r.symbol || 'machine-generic'].version, ...(r.line && r.line !== 'All lines' && { line: r.line }), ...(r.area?.trim() && { area_name: r.area.trim() }) }))
// What is wrong with the codes on the Devices step, or null.
export function wrongCodes(draft) {
  const codes = codesOf(draft).map((d) => d.device_code)
  if (codes.some((c) => !/^[A-Za-z0-9-]+$/.test(c))) return 'Every device needs a code of letters, numbers and dashes.'
  const twice = codes.find((c, i) => codes.indexOf(c) !== i)
  return twice ? `${twice} is used twice. A code belongs to one device.` : null
}
// Every device once, in rows, with no connections yet.
export function placeAll(devices) {
  const across = 7, w = 60, columns = Math.min(across, Math.max(devices.length, 1))
  const at = (i) => ({ x: 40 + (i % across) * 120, y: 40 + Math.floor(i / across) * 130 })
  return {
    canvas: { width: Math.max(400, 40 + columns * 120), height: Math.max(170, 40 + Math.ceil(devices.length / across) * 130), grid: 10 },
    assets: devices.map((d, i) => ({ device: d.device_code, ...at(i), w, h: w, label: { at: 'bottom', dy: 10 } })), connections: [],
  }
}
// The areas named on the Devices step, in the order they come up, each with a
// drawing of its own. Nothing named is one area.
export function draftAreas(draft) {
  const devices = codesOf(draft)
  const place = draft.values.layout['part 0'] === 'place'
  const names = [...new Set(draft.values.devices.Devices.map((r) => r.area?.trim()).filter(Boolean))]
  return (names.length ? names : ['Process']).map((area_name, i) => {
    const own = devices.filter((d) => (d.area_name ?? (names.length ? '' : 'Process')) === area_name)
    return { area_name, area_code: slug(area_name), assigned_to: '', devices: own.map((d) => d.device_code), layout: place ? placeAll(own) : { canvas: { width: 900, height: 300, grid: 10 }, assets: [], connections: [] } }
  })
}
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
// The whole plant as it would be made, for the Layout step.
export function draftDrawing(draft) {
  const areas = Object.fromEntries(draftAreas(draft).map((a) => [a.area_code, a]))
  const plant = { canvas: { width: 600, height: 20, grid: 10 }, areas: [], connections: [] }
  for (const a of Object.values(areas)) {
    const { x, y, width, height } = freePlace(plant, areas, a.layout.canvas)
    Object.assign(plant.canvas, { width, height })
    plant.areas.push({ area: a.area_code, x, y })
  }
  return { ...compose(plant, areas, draftDevices(draft)), title: 'Whole plant', description: '' }
}
export const draftDevices = (draft) => Object.fromEntries(codesOf(draft).map((d) => [d.device_code, { ...d, shows: {} }]))

export function createPlant(draft) {
  const d = draft.values.details
  const [tool, where] = [draft.values.box['Edge tool'], draft.values.box['Where Frappe Factory runs']]
  const erp = hasERPNext.value
  const rows = draft.values.devices.Devices
  const template = templates.find((t) => t.id === draft.values.industry['part 0']) ?? draft.template
  const id = addPlant(
    {
      plant_name: d['Plant name'], plant_code: d.Code, address: d.Address, time_zone: d['Time zone'], plant_head: d['Plant head'], industry: draft.blank ? draft.values.template['Template name'] : template.name,
      ...(erp && { company: d.Company, plant_floor: d['Plant floor'], source_warehouse: d['Source warehouse'], wip_warehouse: d['Work in progress warehouse'], fg_warehouse: d['Finished goods warehouse'], scrap_warehouse: d['Scrap warehouse'] }),
      edge_tool: tool, runs_on: runsOn(where, erp), edge_box: tool === 'OpsEdge' ? boxName(d.Code) : '',
    },
    { assets: rows.map((r) => (erp ? Object.fromEntries(Object.entries(r.asset).filter(([k]) => !['code', 'symbol'].includes(k))) : { name: `new/${r.code.trim()}`, asset_name: r.title, item_code: '', asset_category: 'Machine', location: r.place, status: 'Submitted' })), devices: codesOf(draft).map(({ area_name, ...x }) => ({ ...x, area: slug(area_name ?? 'Process') })), lines: draftLines(draft), areas: draftAreas(draft).map(({ devices, area_code, ...a }) => a) },
  )
  // The first kiosks: the ones built in the steps, or the type of factory’s own,
  // with nothing of another plant left in their blocks.
  if (draft.blank) {
    for (const k of kiosksOf('lagos-bakery')) {
      if (id !== 'lagos-bakery') kiosks[k.kiosk_code].plant = id
      sampleLists.kiosks.push({ ...kioskRow(kiosks[k.kiosk_code]), added: true })
    }
  } else {
    const [who, screens] = ['Positions', 'Kiosks'].map((n) => template.sets.find((s) => s.name === n).value.split(', '))
    const blocks = [['message', 'Plant message', 'full', { show: 'banner' }], ['check', 'Checks', 'half', { form: 'measure', checks: 'All checks of the position' }], ['jobs', 'My jobs', 'half', {}], ['record', 'Report a fault', 'quarter', { form: 'fault' }], ['call', 'Call supervisor', 'quarter', { calls: 'Shift supervisor' }]]
    screens.forEach((title, i) => addKiosk({ plant: id, title: title[0].toUpperCase() + title.slice(1), place: title[0].toUpperCase() + title.slice(1), tablet: '', runs_on: 'OpsKiosk', position: (t => t[0].toUpperCase() + t.slice(1))(who[i + 1] ?? who[0]) }, blocks.map(([kind, name, width, settings]) => ({ id: kind, kind, title: name, width, shown_to: [], settings }))))
  }
  draft.id = id
  return id
}
