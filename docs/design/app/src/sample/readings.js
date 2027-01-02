// Every reading that a plant's edge tool sends, made from the tags that are set up
// here and from what the tool reads already and nobody has added. In the app:
//   connector.get_latest(plant): the same call for OpsEdge and ThingsBoard, then
//   `ff_tag` over the socket for each value that changes
import { devicesOfPlant, plantDocs, tagsOfPlant, valuesOf } from '@/data/hmi'
import { ago } from './dates'
import { moment, tagRow, waiting } from './devices'

const state = (t, value) => {
  if (typeof value !== 'number' || !t) return ''
  if ((t.hi_hi != null && value >= t.hi_hi) || (t.lo_lo != null && value <= t.lo_lo)) return 'Trip'
  if ((t.hi != null && value >= t.hi) || (t.lo != null && value <= t.lo)) return 'Alert'
  return t.hi != null || t.lo != null || t.hi_hi != null || t.lo_lo != null ? 'In limits' : ''
}
// What a new device sends before anybody has linked it.
const extra = {
  F11: [['STATE', 'state', 'Stopped'], ['SPEED', 'speed', '0 /min'], ['COUNT', 'sachets', '0'], ['TJAW', 'jaw temperature', '24 °C']],
  'LT-902': [['LVL', 'level', '61%']],
  'AC-1': [['RUN', 'running', 'On'], ['PRES', 'pressure', '7.2 bar']],
  'BO-1': [['PRES', 'steam pressure', '8.4 bar'], ['LVL', 'water level', '62%'], ['RUN', 'running', 'On']],
  'GEN-1': [['RUN', 'running', 'Off'], ['KW', 'load', '0 kW'], ['HOURS', 'hours', '1,204 h'], ['VOLT', 'battery', '12.6 V'], ['FUEL', 'fuel level', '71%']],
}
const every = [2, 1, 4, 3, 2, 5, 1, 3]
export const readingsOf = (plant) => {
  const now = valuesOf(moment[plant]).tags
  const rows = Object.entries(tagsOfPlant(plant)).map(([key, t], i) => {
    const r = tagRow(plant, key)
    const quiet = r.quality === 'Old' || plant === 'plant-d'
    return { ...r, pinned: plantDocs[plant].pinned_tags.includes(key) ? 'Yes' : t.unit ? 'No' : '', limit: r.quality === 'Good' ? state(t, now[key]?.value) : '', edge_device: devicesOfPlant(plant)[t.device]?.edge_device ?? '', seen: quiet ? ago(7800) : r.reading ? ago(every[i % every.length]) : '' }
  })
  const found = waiting.filter((d) => d.plant === plant && !devicesOfPlant(plant)[d.name]).flatMap((d) => (extra[d.name] ?? []).map(([tag, what, reading], i) => ({
    name: `${d.name}.${tag}`, title: `${d.title} ${what}`, plant, site: d.site, device: '', machine: '', box: d.box, edge: `${d.name}.${tag}`, edge_device: d.name, reading, quality: 'Good', limit: '', unit: '', seen: ago(every[i]), found: d.name,
  })))
  return [...rows, ...found]
}
