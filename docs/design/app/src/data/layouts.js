// The layout of a plant and the draft being edited. In the app these are fields
// of the Plant: `layout`, `layout_version`, `layout_draft`, `layout_draft_status`.
//   plant.open_draft(name), plant.save_draft(name, layout), plant.publish_layout(name, version)
// `publish_layout` checks the JSON again on the server, needs the Factory Manager
// role, and refuses when somebody else has published since the draft was started.
import { plantDocs } from '@/data/hmi'
import { toLayout } from '@/hmi/assets'
import { layoutInfo, sampleDraft } from '@/sample/layouts'

export { layoutInfo }
export const openDraft = (name) => sampleDraft(name)
export const publishLayout = (doc, by) => {
  const { plant, version } = doc
  const drawing = JSON.parse(JSON.stringify(toLayout(doc)))
  const drawings = plantDocs[plant].layout.drawings
  drawings.splice(drawings.findIndex((d) => d.name === drawing.name), 1, drawing)
  plantDocs[plant].layout_version = version
  layoutInfo[drawing.name] = { ...layoutInfo[drawing.name], by, at: '2026-11-22T08:46:00', draft: null }
}
export const addDrawing = (plant, { title, area, line }) => {
  const drawings = plantDocs[plant].layout.drawings
  const name = `${plant}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
  drawings.push({ name, area, ...(line && { line }), title, description: 'New drawing', canvas: { width: 900, height: 400, grid: 10 }, assets: [], connections: [] })
  return name
}
