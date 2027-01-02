// A plant has assets, which are ERPNext's own Asset records. Each asset the plant
// is read from has one Device: the asset link, how it is read, its icon and its
// tags. A plant is made of areas. Each Plant Area has a drawing in its own JSON field
// `layout`, which places its assets through their devices and joins them, and the
// Plant's `layout` says where the areas stand and what runs between them.
// components/custom/PlantDrawing.vue draws them all.
// In the app: useList on Device and Tag with the plant as filter, the Asset from
// the ERPNext link,
// call('frappe_factory.api.hmi.get_symbols') once per session, the Plant from
// useDoc, and tag values from the socket. The shapes are in /hmi/*.schema.json.
import { reactive } from 'vue'
import { beyond, compose, exitsOf } from '@/hmi/areas'
import { resolve } from '@/hmi/assets'

const load = (files) => Object.fromEntries(Object.entries(files).map(([path, json]) => [path.split('/').at(-1).replace('.json', ''), json]))

export const symbols = load(import.meta.glob('/hmi/symbols/*.json', { import: 'default', eager: true }))
// The Plant records, as they are saved. Reactive, so a layout published from the
// editor shows on the plant's pages at once.
export const plantDocs = reactive(load(import.meta.glob('/hmi/plants/*.json', { import: 'default', eager: true })))
export const areaDocs = reactive(load(import.meta.glob('/hmi/areas/*.json', { import: 'default', eager: true })))
export const flows = reactive(load(import.meta.glob('/hmi/flows/*.json', { import: 'default', eager: true })))
const assets = reactive(load(import.meta.glob('/hmi/assets/*.json', { import: 'default', eager: true })))
const devices = reactive(load(import.meta.glob('/hmi/devices/*.json', { import: 'default', eager: true })))
const tags = reactive(load(import.meta.glob('/hmi/tags/*.json', { import: 'default', eager: true })))
const samples = load(import.meta.glob('/hmi/samples/*.json', { import: 'default', eager: true }))

// The Plant Areas of a plant, by code and in the order they stand.
export const areaMap = (plant) => (areaDocs[plant] ??= {})
export const areasOf = (plant) => Object.values(areaMap(plant))
export const areaTitle = (plant, code) => areaMap(plant)[code]?.area_name ?? ''
export const areaOfDevice = (plant, code) => devicesOfPlant(plant)[code]?.area ?? null
export const devicesIn = (plant, area) => Object.values(devicesOfPlant(plant)).filter((d) => d.area === area).map((d) => d.device_code)
// The areas a position works in, the ones it looks after first.
export const areasFor = (plant, position) => areasOf(plant).filter((a) => a.assigned_to === position || a.also_here?.includes(position)).sort((a, b) => (b.assigned_to === position) - (a.assigned_to === position))

// The drawings of a plant: each area's own, and all of them on the whole plant.
// `name` is the record's name, so a kiosk can point at one.
export const areaDrawing = (plant, a, layout = a.layout) => ({
  ...resolve(layout, devicesOfPlant(plant)), exits: exitsOf(a.area_code, plantDocs[plant].layout, areaMap(plant)), beyond: beyond(a.area_code, plantDocs[plant].layout, areaMap(plant), devicesOfPlant(plant)),
  name: `${plant}-${a.area_code}`, plant, area: a.area_code, title: a.area_name, description: a.description ?? '', lines: a.product_lines ?? [], version: a.layout_version, status: 'Published',
})
export const wholeDrawing = (plant, layout = plantDocs[plant].layout, areas = areaMap(plant)) => ({
  ...compose(layout, areas, devicesOfPlant(plant)),
  name: plant, plant, area: null, title: 'Whole plant', description: areasOf(plant).map((a) => a.area_name).join(', '), lines: [], version: plantDocs[plant].layout_version, status: 'Published',
})
export const layoutsOf = (id) => (plantDocs[id] ? areasOf(id).map((a) => areaDrawing(id, a)) : [])
// With one area there is nothing to put together.
export const drawingsOf = (id) => {
  const own = layoutsOf(id)
  return own.length > 1 ? [wholeDrawing(id), ...own] : own
}
export const allLayouts = () => Object.keys(plantDocs).flatMap(layoutsOf)
export const layoutByName = (name) => (plantDocs[name] ? wholeDrawing(name) : allLayouts().find((l) => l.name === name)) ?? null
// What the editor's route calls a drawing: the code of its area, or `plant`.
export const keyOf = (drawing) => drawing.area ?? 'plant'
export const devicesOfPlant = (plant) => (devices[plant] ??= {})
export const assetsOfPlant = (plant) => (assets[plant] ??= {})
export const assetOf = (plant, code) => assetsOfPlant(plant)[devicesOfPlant(plant)[code]?.asset] ?? null
export const tagsOfPlant = (plant) => (tags[plant] ??= {})
// What reads a plant's machines is that plant's own choice: OpsEdge, on a box
// there, or a ThingsBoard server. In the app get_connector(plant) returns the
// adapter, and nothing else asks which one it is. Pages only need its name.
export const tools = ['OpsEdge', 'ThingsBoard']
export const toolOf = (plant) => plantDocs[plant]?.edge_tool ?? 'OpsEdge'
export const sourceOf = (plant) => (toolOf(plant) === 'ThingsBoard' ? 'ThingsBoard' : plantDocs[plant]?.edge_box || 'OpsEdge')
// A box at the plant keeps kiosks and alarms working without the internet.
export const hasBox = (plant) => toolOf(plant) === 'OpsEdge' || /box/.test(plantDocs[plant]?.runs_on ?? '')
export const allPlants = () => Object.keys(plantDocs)
export const flowOfPlant = (plant) => flows[plant] ?? null
// A moment's tag values, by the name of its sample file.
export const valuesOf = (name) => samples[name] ?? { tags: {}, alarms: {} }
export const samplesOf = (plant) => Object.entries(samples).filter(([, s]) => s.plant === plant).map(([key, s]) => ({ key, label: s.name }))
export const symbolById = (id) => symbols[id?.replace(/-v\d+$/, '')] ?? null
