// A plant has assets, which are ERPNext's own Asset records. Each asset the plant
// is read from has one Device: the asset link, how it is read, its icon and its
// tags. The plant's JSON field `layout` places assets through their devices and
// joins them with connections, and components/custom/PlantDrawing.vue draws it.
// In the app: useList on Device and Tag with the plant as filter, the Asset from
// the ERPNext link,
// call('frappe_factory.api.hmi.get_symbols') once per session, the Plant from
// useDoc, and tag values from the socket. The shapes are in /hmi/*.schema.json.
import { reactive } from 'vue'
import { resolve } from '@/hmi/assets'

const load = (files) => Object.fromEntries(Object.entries(files).map(([path, json]) => [path.split('/').at(-1).replace('.json', ''), json]))

export const symbols = load(import.meta.glob('/hmi/symbols/*.json', { import: 'default', eager: true }))
// The Plant records, as they are saved. Reactive, so a layout published from the
// editor shows on the plant's pages at once.
export const plantDocs = reactive(load(import.meta.glob('/hmi/plants/*.json', { import: 'default', eager: true })))
export const flows = reactive(load(import.meta.glob('/hmi/flows/*.json', { import: 'default', eager: true })))
const assets = reactive(load(import.meta.glob('/hmi/assets/*.json', { import: 'default', eager: true })))
const devices = reactive(load(import.meta.glob('/hmi/devices/*.json', { import: 'default', eager: true })))
const tags = reactive(load(import.meta.glob('/hmi/tags/*.json', { import: 'default', eager: true })))
const samples = load(import.meta.glob('/hmi/samples/*.json', { import: 'default', eager: true }))

// A drawing with the plant and version it belongs to, for the pages that show one.
const drawingOf = (plant, d) => ({ ...resolve(d, devicesOfPlant(plant.name)), plant: plant.name, version: plant.layout_version, status: 'Published' })
export const layoutsOf = (id) => (plantDocs[id]?.layout.drawings ?? []).map((d) => drawingOf(plantDocs[id], d))
export const allLayouts = () => Object.keys(plantDocs).flatMap(layoutsOf)
export const layoutByName = (name) => allLayouts().find((l) => l.name === name) ?? null
// `line` picks the drawing of one product line, in a plant that has several.
export const publishedLayout = (plant, area = 'Process', line = null) => layoutsOf(plant).find((l) => l.area === area && l.items.length && (!line || !l.line || l.line === line)) ?? null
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
