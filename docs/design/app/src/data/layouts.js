// The drawings of a plant and the drafts of them. In the app these are fields of
// two records: `layout`, `layout_version`, `layout_draft`, `layout_draft_status`
// on each Plant Area, and the same four on the Plant for the whole plant.
//   layout.open(plant, area), layout.save_draft(plant, {area: layout}), layout.publish(plant, areas, versions)
// The whole plant's editor saves the drafts of the areas it changed, so an area
// opened by itself has the same draft. `publish` checks the JSON again on the
// server, needs the Factory Manager role, and refuses when somebody else has
// published one of those drawings since its draft was started.
import { reactive } from 'vue'
import { areaDrawing, areaMap, areasOf, devicesOfPlant, plantDocs, wholeDrawing } from '@/data/hmi'
import { exitsOf, freePlace, split } from '@/hmi/areas'
import { toLayout } from '@/hmi/assets'
import { diffLayouts } from '@/hmi/diff'
import { layoutInfo, sampleDrafts, sampleState } from '@/sample/layouts'

export { layoutInfo }
const copy = (o) => JSON.parse(JSON.stringify(o))
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
// The drafts that are open, by the name of the drawing.
const drafts = reactive(Object.fromEntries(Object.entries(sampleDrafts()).map(([k, v]) => [k, v])))
const nameOf = (plant, area) => (area ? `${plant}-${area}` : plant)
const liveOf = (plant, area) => (area ? areaMap(plant)[area].layout : plantDocs[plant].layout)
const draftOf = (plant, area) => drafts[nameOf(plant, area)] ?? liveOf(plant, area)
const versionOf = (plant, area) => (area ? areaMap(plant)[area].layout_version : plantDocs[plant].layout_version)
export const hasDraft = (plant, area) => !!drafts[nameOf(plant, area)]

// Every area with its draft in place of what is live.
const drafted = (plant) => Object.fromEntries(areasOf(plant).map((a) => [a.area_code, { ...a, layout: draftOf(plant, a.area_code) }]))
// Which drawings of the plant have a draft. The first one is the plant itself.
export const openDrafts = (plant) => [null, ...areasOf(plant).map((a) => a.area_code)].filter((a) => hasDraft(plant, a))

// What the editor opens, for one area or with no area for the whole plant:
// { draft, base, theirs }. `theirs` is a version that someone else published after
// this draft was started.
export function openDraft(plant, area) {
  const base = area ? areaDrawing(plant, areaMap(plant)[area]) : wholeDrawing(plant)
  const touched = area ? [area] : openDrafts(plant)
  const pending = touched.some((a) => layoutInfo[nameOf(plant, a)]?.draft?.pending)
  const own = { version: base.version + 1, status: pending ? 'Pending approval' : 'Draft' }
  const draft = area ? { ...areaDrawing(plant, areaMap(plant)[area], draftOf(plant, area)), exits: exitsOf(area, draftOf(plant, null), drafted(plant)) } : wholeDrawing(plant, draftOf(plant, null), drafted(plant))
  return sampleState(copy(base), { ...copy(draft), ...own })
}

// The editor saves as it goes, and only what differs from what is live.
function keepDraft(plant, area, layout) {
  const name = nameOf(plant, area)
  if (same(layout, liveOf(plant, area))) delete drafts[name]
  else drafts[name] = copy(layout)
}
export function saveDraft(drawing) {
  if (drawing.area) return keepDraft(drawing.plant, drawing.area, toLayout(drawing))
  const { plant, areas } = split(drawing)
  keepDraft(drawing.plant, null, plant)
  for (const [code, layout] of Object.entries(areas)) keepDraft(drawing.plant, code, layout)
}

// The drawings that publishing this one would replace: itself, or with the whole
// plant every area that changed. Each keeps a version of its own.
export function toPublish(drawing) {
  if (drawing.area) return [{ area: drawing.area, title: drawing.title, layout: toLayout(drawing), version: versionOf(drawing.plant, drawing.area) + 1 }]
  const { plant, areas } = split(drawing)
  return [[null, plant], ...Object.entries(areas)]
    .filter(([a, l]) => !same(l, liveOf(drawing.plant, a)))
    .map(([area, layout]) => ({ area, title: area ? areaMap(drawing.plant)[area].area_name : 'Whole plant', layout, version: versionOf(drawing.plant, area) + 1 }))
}
export function publishLayout(drawing, by) {
  const { plant } = drawing
  for (const { area, layout, version } of toPublish(drawing)) {
    Object.assign(area ? areaMap(plant)[area] : plantDocs[plant], { layout: copy(layout), layout_version: version })
    // A device stands in the area it is drawn in.
    for (const a of area ? layout.assets : []) if (devicesOfPlant(plant)[a.device]) devicesOfPlant(plant)[a.device].area = area
    const name = nameOf(plant, area)
    delete drafts[name]
    layoutInfo[name] = { ...layoutInfo[name], by, at: '2026-11-22T08:46:00', draft: null }
  }
}
export const discardDraft = ({ plant, area }) => (area ? [area] : [null, ...areasOf(plant).map((a) => a.area_code)]).forEach((a) => {
  const name = nameOf(plant, a)
  delete drafts[name]
  if (layoutInfo[name]) layoutInfo[name].draft = null
})

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
// A new area comes with an empty drawing of its own, and with a place on the
// drawing of the whole plant.
export function addArea(plant, { area_name, size = { width: 900, height: 300 }, layout, ...values }) {
  const areas = areaMap(plant)
  let code = slug(area_name) || 'area'
  for (let n = 2; areas[code]; n++) code = `${slug(area_name)}-${n}`
  const own = layout ?? { canvas: { ...size, grid: 10 }, assets: [], connections: [] }
  const doc = plantDocs[plant]
  for (const whole of [doc.layout, drafts[plant]].filter(Boolean)) {
    const { x, y, width, height } = freePlace(whole, areas, own.canvas)
    Object.assign(whole.canvas, { width, height })
    whole.areas.push({ area: code, x, y })
  }
  areas[code] = { doctype: 'Plant Area', area_code: code, plant, area_name, area_type: 'Area', description: '', also_here: [], ...values, layout_version: layout ? 1 : 0, layout: own }
  return code
}
export const saveArea = (plant, code, values) => {
  const a = Object.assign(areaMap(plant)[code], values)
  if (!a.product_lines?.length) delete a.product_lines
}
// Only an area with nothing in it can go. Its devices are moved or taken off first.
export function removeArea(plant, code) {
  const doc = plantDocs[plant]
  for (const whole of [doc.layout, drafts[plant]].filter(Boolean)) whole.areas = whole.areas.filter((p) => p.area !== code)
  delete drafts[`${plant}-${code}`]
  delete areaMap(plant)[code]
}
export const changesOf = (drawing) => {
  const { base } = openDraft(drawing.plant, drawing.area)
  return diffLayouts(base, drawing)
}
