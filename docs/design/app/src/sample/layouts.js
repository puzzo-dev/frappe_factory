// Who last worked on each layout, and the drafts that are open now.
import { layouts } from '@/data/hmi'
import { today, yesterday } from './dates'
import { preview } from './preview'

const clone = (o) => JSON.parse(JSON.stringify(o))

export const layoutInfo = {
  'koyo-1-sachet-line': { by: 'Ngozi E.', at: yesterday('16:20'), draft: { by: 'Ngozi E.', at: today('08:12') } },
  'koyo-1-utilities': { by: 'Bola N.', at: '2026-11-14T11:05:00' },
  'oil-mill-line': { by: 'Tunde B.', at: '2026-11-18T09:40:00' },
  'plant-b-bottling': { by: 'Adaeze K.', at: '2026-11-19T14:10:00' },
  'rice-mill-line': { by: 'Ibrahim S.', at: yesterday('10:15'), draft: { by: 'Ladi M.', at: today('07:30'), pending: true } },
  'plant-d-sachet-line': { by: 'Tunde B.', at: '2026-11-10T12:00:00' },
  'poultry-farm-houses': { by: 'Yusuf G.', at: '2026-11-20T08:25:00' },
}

// Koyo 1's open draft: a second lead analyser behind T4, with its alarm limits
// still to come, and the bottling pump moved to make room for it.
function koyoDraft(base) {
  const draft = clone(base)
  const at = (id) => draft.items.find((i) => i.id === id)
  Object.assign(at('P-401'), { x: at('P-401').x - 10 })
  draft.items.push({ id: 'AT-402', asset: 'AT-402', symbol: 'analyser', symbol_version: 1, x: 290, y: 200, w: 48, h: 48, label: { text: 'AT-402 lead', at: 'left' } })
  draft.connections.push({ id: 'C90', kind: 'signal', from: { item: 'AT-402', port: 'bottom' }, to: { item: 'P-401', port: 'in' }, carries: 'Lead check before filling' })
  return draft
}
const edits = {
  'koyo-1-sachet-line': koyoDraft,
  'rice-mill-line': (base) => {
    const draft = clone(base)
    draft.items.find((i) => i.id === 'BB-1').y += 20
    return draft
  },
}

const blank = (l) => ({ ...clone(l), description: 'New layout', items: [], connections: [], texts: [] })

// What the editor opens: { draft, base, theirs, by }. `theirs` is a version that
// someone else published after this draft was started.
export function sampleDraft(name) {
  const published = layouts[name]
  const state = preview.state
  const next = { version: published.version + 1, status: layoutInfo[name]?.draft?.pending ? 'Pending approval' : 'Draft' }
  if (state === 'blank') return { base: { ...blank(published), version: 0 }, draft: { ...blank(published), version: 1, status: 'Draft' }, theirs: null }
  const base = clone(published)
  const draft = { ...((layoutInfo[name]?.draft && edits[name]?.(base)) || clone(base)), ...next }
  if (state === 'loose') draft.connections.push({ id: 'C91', kind: 'pipe', from: { item: 'T5', port: 'top' }, to: { x: 640, y: 380 }, carries: 'Diverted water' })
  let theirs = null
  if (state === 'conflict') {
    theirs = { ...clone(base), version: published.version + 1, published_by: 'Bola N.', published_at: '08:40' }
    const t5 = theirs.items.find((i) => i.id === 'T5')
    if (t5) t5.label = { text: 'T5 quarantine, 5 m³', at: 'right' }
  }
  return { base, draft, theirs }
}
