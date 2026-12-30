// The layouts of a plant and the draft being edited. In the app:
//   useList({ doctype: 'Plant Floor Layout', filters: { plant } })
//   layout.open_draft(name), layout.save_draft(doc), layout.publish(name, version)
// `publish` checks the layout again on the server, and refuses when somebody
// else has published since the draft was started.
import { layouts } from '@/data/hmi'
import { layoutInfo, sampleDraft } from '@/sample/layouts'

export { layoutInfo }
export const openDraft = (name) => sampleDraft(name)
export const publishLayout = (doc, by) => {
  const { published_by, published_at, ...layout } = doc
  layouts[layout.name] = { ...JSON.parse(JSON.stringify(layout)), status: 'Published' }
  layoutInfo[layout.name] = { ...layoutInfo[layout.name], by, at: '2026-11-22T08:46:00', draft: null }
}
