// The plant drawings are data: symbols, layouts, tag definitions and flows are
// JSON under /hmi, and components/custom/PlantDrawing.vue turns them into SVG.
// In the app: call('frappe_factory.api.hmi.get_symbols') once per session,
// layout.get(plant) for the published `Plant Floor Layout`, and tag values from
// the socket. The shapes are in /hmi/*.schema.json.
const load = (files) => Object.fromEntries(Object.entries(files).map(([path, json]) => [path.split('/').at(-1).replace('.json', ''), json]))

export const symbols = load(import.meta.glob('/hmi/symbols/*.json', { import: 'default', eager: true }))
export const layouts = load(import.meta.glob('/hmi/layouts/*.json', { import: 'default', eager: true }))
export const flows = load(import.meta.glob('/hmi/flows/*.json', { import: 'default', eager: true }))
const tags = load(import.meta.glob('/hmi/tags/*.json', { import: 'default', eager: true }))
const samples = load(import.meta.glob('/hmi/samples/*.json', { import: 'default', eager: true }))

export const publishedLayout = (plant) => Object.values(layouts).find((l) => l.plant === plant && l.status === 'Published') ?? null
export const tagsOfPlant = (plant) => tags[plant] ?? {}
export const flowOfPlant = (plant) => flows[plant] ?? null
// A moment's tag values, by the name of its sample file.
export const valuesOf = (name) => samples[name] ?? { tags: {}, alarms: {} }
export const symbolById = (id) => symbols[id?.replace(/-v\d+$/, '')] ?? null
