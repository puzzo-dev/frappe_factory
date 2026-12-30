// A new plant: a draft Plant, filled from a Process Template. In the app each step
// saves the draft, so the person can finish it later, and `plant.create(draft)`
// makes the Plant with its Devices, layout and Kiosks in one transaction.
import { reactive } from 'vue'
import { symbols } from '@/data/hmi'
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
const codesOf = (draft) => draft.values.devices.Devices.map((r) => ({ device_code: r.code.trim(), asset: hasERPNext.value ? r.name : `new/${r.code.trim()}`, symbol: r.symbol || 'machine-generic', symbol_version: symbols[r.symbol || 'machine-generic'].version, ...(r.line && r.line !== 'All lines' && { line: r.line }) }))
// What is wrong with the codes on the Devices step, or null.
export function wrongCodes(draft) {
  const codes = codesOf(draft).map((d) => d.device_code)
  if (codes.some((c) => !/^[A-Za-z0-9-]+$/.test(c))) return 'Every device needs a code of letters, numbers and dashes.'
  const twice = codes.find((c, i) => codes.indexOf(c) !== i)
  return twice ? `${twice} is used twice. A code belongs to one device.` : null
}
// Every device once, in rows, with no connections yet.
export function placeAll(devices, title = 'Process') {
  const across = 7, w = 60, columns = Math.min(across, Math.max(devices.length, 1))
  const at = (i) => ({ x: 40 + (i % across) * 120, y: 40 + Math.floor(i / across) * 130 })
  return {
    name: 'process', area: 'Process', title, description: 'Every device of the plant', canvas: { width: Math.max(600, 40 + columns * 120), height: 40 + Math.ceil(devices.length / across) * 130, grid: 10 },
    assets: devices.map((d, i) => ({ device: d.device_code, ...at(i), w, h: w, label: { at: 'bottom', dy: 10 } })), connections: [],
  }
}
export const draftLayout = (draft) => {
  const how = draft.values.layout['part 0']
  if (how === 'place') return placeAll(codesOf(draft))
  return { ...placeAll([]), description: 'New drawing', canvas: { width: 900, height: 400, grid: 10 } }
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
      edge_tool: tool, runs_on: runsOn(where, erp), edge_box: tool === 'OpsEdge' ? boxName(d.Code) : '', layout: { drawings: [draftLayout(draft)] },
    },
    { assets: rows.map((r) => (erp ? Object.fromEntries(Object.entries(r.asset).filter(([k]) => !['code', 'symbol'].includes(k))) : { name: `new/${r.code.trim()}`, asset_name: r.title, item_code: '', asset_category: 'Machine', location: r.place, status: 'Submitted' })), devices: codesOf(draft), lines: draftLines(draft) },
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
