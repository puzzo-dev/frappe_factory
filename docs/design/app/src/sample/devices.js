// The Device and Tag rows of every plant, made from the same records the layouts
// use, with what the plant's edge tool last sent. How a value is read (protocol,
// address, register, read rate) is set up in that tool and never comes here.
import { assetsOfPlant, devicesOfPlant, layoutsOf, sourceOf, tagsOfPlant, valuesOf } from '@/data/hmi'
import { format } from '@/hmi/engine'
import { ago, today } from './dates'
import { plantById } from './plants'

export const moment = { 'koyo-1': 'koyo-1.tripped', 'oil-mill': 'oil-mill.alert', 'plant-b': 'plant-b.alert', 'plant-d': 'plant-d.offline', 'poultry-farm': 'poultry-farm.alert', 'rice-mill': 'rice-mill.running' }
export const readingOf = (plant, key) => {
  const now = valuesOf(moment[plant]).tags[key]
  if (now?.value == null) return key === 'EM-1.KW' && plant === 'plant-b' ? '64 kW' : ''
  return typeof now.value === 'boolean' ? (now.value ? 'On' : 'Off') : format(now.value, tagsOfPlant(plant)[key])
}
export const tagsOfDevice = (plant, code) => Object.entries(tagsOfPlant(plant)).filter(([, t]) => t.device === code).map(([key]) => key)
export const drawnOn = (plant, code) => layoutsOf(plant).filter((l) => l.items.some((i) => i.id === code))
export { sourceOf }

const silent = { 'koyo-1': ['EM-1'], 'plant-b': ['EM-1'] }
export function deviceRow(plant, code) {
  const d = devicesOfPlant(plant)[code]
  const asset = assetsOfPlant(plant)[d.asset]
  const quiet = plantById[plant]?.status === 'Offline' || silent[plant]?.includes(code)
  const state = !d.edge_device ? 'Not read' : quiet ? 'No data' : 'Reporting'
  return {
    name: code, plant, site: plantById[plant]?.name, title: asset?.asset_name ?? code, symbol: d.symbol, asset: d.asset ?? '', item: asset?.item_code ?? '', location: asset?.location ?? '',
    condition: asset?.status ?? '', part_of: d.part_of ?? '', box: d.edge_device ? sourceOf(plant) : '', edge: d.edge_device ?? '', tags: tagsOfDevice(plant, code).length, state,
    seen: state === 'Not read' ? '' : state === 'No data' ? (plantById[plant].status === 'Offline' ? plantById[plant].seen : ago(7800)) : plantById[plant]?.seen ?? '',
  }
}
// What the edge tool reads already and no Device here stands for yet.
export const waiting = [
  ['koyo-1', 'F11', 'Filler 11', 'sachet-filler', 4, today('07:58')], ['koyo-1', 'LT-902', 'Second diesel tank level', 'level', 1, '2026-11-21T16:40:00'], ['koyo-1', 'AC-1', 'Air compressor', 'machine-generic', 2, '2026-11-19T10:05:00'],
  ['oil-mill', 'BO-1', 'Steam boiler', 'machine-generic', 3, '2026-11-18T11:20:00'], ['plant-b', 'AC-1', 'Air compressor', 'machine-generic', 2, '2026-11-17T09:00:00'], ['rice-mill', 'AC-1', 'Air compressor', 'machine-generic', 2, '2026-11-20T15:10:00'], ['poultry-farm', 'GEN-1', 'Generator', 'generator', 5, '2026-11-20T08:30:00'],
].map(([plant, name, title, symbol, tags, seen]) => ({ name, title, symbol, asset: '', item: '', location: '', condition: '', part_of: '', box: sourceOf(plant), edge: name, tags, seen, state: 'Not linked', plant, site: plantById[plant].name }))
export const deviceRows = () => [...waiting, ...Object.keys(moment).flatMap((p) => Object.keys(devicesOfPlant(p)).map((c) => deviceRow(p, c)))]

export const typed = { 'AT-303.TURB': '0.21', 'AT-301.PH': '8.0', 'AT-302.COND': '186', 'P-401.HZ': '0.0', 'IL-01.PERM': 'Off', 'KS-401.RST': 'Off', 'EM-1.PF': '0.86' }
const interlocked = { 'AT-401.LEAD': 'IL-01', 'AT-303.TURB': 'IL-02', 'UV-301.INT': 'IL-03', 'IL-01.PERM': 'IL-01', 'IL-01.TRIP': 'IL-01' }
export function tagRow(plant, key) {
  const t = tagsOfPlant(plant)[key]
  const here = plant === 'koyo-1'
  const filler = here && key.match(/^F(\d+)\.(COUNT|TJAW)$/)
  const value = filler ? (filler[2] === 'COUNT' ? (filler[1] === '9' ? '0' : String(4042 - (filler[1] - 1) * 41 - (filler[1] === '10' ? 1 : 0))) : filler[1] === '9' ? '96' : String(141 + (filler[1] % 4))) : here ? typed[key] : null
  const row = deviceRow(plant, t.device)
  const reading = value != null ? `${value}${t.unit ? ` ${t.unit}` : ''}` : readingOf(plant, key)
  return {
    name: key, title: t.label, plant, site: plantById[plant]?.name, device: t.device, machine: row.title, box: row.box, edge: t.edge_tag ?? key,
    unit: t.unit, reading, quality: !reading ? 'No value' : row.state === 'No data' ? 'Old' : here && key === 'F9.TJAW' ? 'Bad' : 'Good', interlock: here ? interlocked[key] ?? '' : '',
  }
}
export const tagRows = () => Object.keys(moment).flatMap((p) => Object.keys(tagsOfPlant(p)).map((k) => tagRow(p, k)))
