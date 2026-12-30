// A Device: one for each asset of a plant that is read or drawn. In the app:
//   useList({ doctype: 'Device', filters: { plant } }) and useNewDoc('Device')
//   erp.assets(plant): the ERPNext Assets of the plant's locations, through the
//   ERPNext link, so it works with ERPNext on the same site or on another one
//   edge.devices(plant), edge.tags(plant, device): the names the plant's edge box
//   offers, from OpsEdge. This app never talks to a machine or to a PLC.
// The asset's name, item, location and status are read from the Asset, never kept.
import { assetsOfPlant, devicesOfPlant, tagsOfPlant } from '@/data/hmi'
import { keep, rowOf, setRow } from '@/sample/changes'
import { deviceRow, sourceOf, tagRow } from '@/sample/devices'
import { sampleLists } from '@/sample/lists'

export { sourceOf }
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null))
export const freeAssets = (plant, but) => {
  const taken = new Set(Object.values(devicesOfPlant(plant)).map((d) => d.asset))
  return Object.values(assetsOfPlant(plant)).filter((a) => a.name === but || !taken.has(a.name))
}
// The edge box's devices that no Device here stands for.
export const freeEdgeDevices = (plant, but) => [
  ...(but ? [{ name: but, title: rowOf('devices', but, plant)?.title ?? '' }] : []),
  ...sampleLists.devices.filter((r) => r.plant === plant && ['Not linked', 'Ignored'].includes(r.state)).map((r) => ({ name: r.edge, title: r.title })),
]
// The tags an edge device offers. Two more than are used here, to have a choice.
export const edgeTagsOf = (plant, code) => {
  const edge = devicesOfPlant(plant)[code]?.edge_device
  if (!edge) return []
  const used = Object.entries(tagsOfPlant(plant)).filter(([, t]) => t.device === code).map(([key, t]) => t.edge_tag ?? key)
  return [...new Set([`${edge}.HOURS`, `${edge}.FAULT`, ...used])]
}
export function addDevice(plant, values) {
  const code = values.device_code.trim()
  devicesOfPlant(plant)[code] = { shows: {}, ...clean(values), device_code: code }
  const waiting = sampleLists.devices.findIndex((r) => r.plant === plant && r.edge === values.edge_device && ['Not linked', 'Ignored'].includes(r.state))
  if (waiting >= 0) sampleLists.devices.splice(waiting, 1)
  sampleLists.devices.unshift(deviceRow(plant, code))
  keep('Device', `${plant}/${code}`, {}, 'added the device')
  return code
}
export function saveDevice(plant, code, values, said = 'changed the device') {
  const d = devicesOfPlant(plant)[code]
  Object.assign(d, values)
  for (const k of Object.keys(values)) if (values[k] === '' || values[k] == null) delete d[k]
  setRow('devices', code, deviceRow(plant, code), plant)
  for (const key of Object.keys(tagsOfPlant(plant))) if (tagsOfPlant(plant)[key].device === code) setRow('tags', key, tagRow(plant, key), plant)
  if (said) keep('Device', `${plant}/${code}`, {}, said)
}
export function saveTag(plant, key, values) {
  const fresh = !tagsOfPlant(plant)[key]
  const t = (tagsOfPlant(plant)[key] = { decimals: 0, ...tagsOfPlant(plant)[key], ...values })
  for (const k of ['edge_tag']) if (t[k] == null) delete t[k]
  if (fresh) sampleLists.tags.unshift(tagRow(plant, key))
  else setRow('tags', key, tagRow(plant, key), plant)
  for (const r of sampleLists.devices) if (r.plant === plant && devicesOfPlant(plant)[r.name]) Object.assign(r, deviceRow(plant, r.name))
  keep('Tag', `${plant}/${key}`, {}, fresh ? 'added the tag' : 'changed the tag')
}
// The limit of an Alarm Definition, which every page of the tag reads.
export function saveLimit(plant, key, side, value) {
  if (!Number.isFinite(value)) return
  tagsOfPlant(plant)[key][side] = value
  setRow('tags', key, tagRow(plant, key), plant)
  keep('Tag', `${plant}/${key}`, {}, `changed its ${{ lo: 'lower alert', hi: 'upper alert', lo_lo: 'lower trip alarm', hi_hi: 'upper trip alarm' }[side]} limit to ${value}`)
}
export const deviceRowOf = (plant, code) => rowOf('devices', code, plant)
