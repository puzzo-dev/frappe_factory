// Who last worked on each drawing, and the drafts that are open now.
import { areaMap } from '@/data/hmi'
import { today, yesterday } from './dates'
import { preview } from './preview'

const clone = (o) => JSON.parse(JSON.stringify(o))

// By the name of the drawing: the plant for the whole plant, {plant}-{area} for an area.
export const layoutInfo = {
  'koyo-1': { by: 'Ngozi E.', at: yesterday('16:20') },
  'koyo-1-process': { by: 'Ngozi E.', at: yesterday('16:20'), draft: { by: 'Ngozi E.', at: today('08:12') } },
  'koyo-1-packing': { by: 'Ngozi E.', at: '2026-11-14T10:20:00' },
  'koyo-1-power': { by: 'Dele O.', at: '2026-11-14T11:05:00' },
  'oil-mill': { by: 'Tunde B.', at: '2026-11-18T09:40:00' },
  'plant-b': { by: 'Adaeze K.', at: '2026-11-19T14:10:00' },
  'rice-mill': { by: 'Ibrahim S.', at: yesterday('10:15') },
  'rice-mill-milling': { by: 'Ibrahim S.', at: yesterday('10:15'), draft: { by: 'Ladi M.', at: today('07:30'), pending: true } },
  'plant-d': { by: 'Tunde B.', at: '2026-11-10T12:00:00' },
  'poultry-farm': { by: 'Yusuf G.', at: '2026-11-20T08:25:00' },
}

// Koyo 1's open draft: a second lead analyser behind T4, with its tags still to
// come, and the filling pump moved to make room for it. The rice mill's waits for
// its plant head.
export function sampleDrafts() {
  const process = clone(areaMap('koyo-1').process.layout)
  const pump = process.assets.find((a) => a.device === 'P-401')
  pump.x += 5
  process.assets.push({ device: 'AT-402', x: 975, y: 293, w: 50, h: 50, label: { at: 'top', dy: 6 } })
  process.connections.push({ id: 'C90', kind: 'signal', from: { device: 'AT-402', port: 'bottom' }, to: { device: 'P-401', port: 'in' }, route: [[1000, 385]] })
  const milling = clone(areaMap('rice-mill').milling.layout)
  milling.assets.find((a) => a.device === 'BB-1').y += 20
  return { 'koyo-1-process': process, 'rice-mill-milling': milling }
}

const blank = (l) => ({ ...clone(l), items: [], connections: [] })
// The states the editor can open in, from the account menu.
export function sampleState(base, draft) {
  const { state } = preview
  if (state === 'blank') return { base: { ...blank(base), version: 0 }, draft: { ...blank(base), version: 1, status: 'Draft' }, theirs: null }
  const last = draft.items.at(-1)
  if (state === 'loose' && last) draft.connections.push({ id: 'C91', kind: 'pipe', from: { item: draft.items.some((i) => i.id === 'T5') ? 'T5' : last.id, port: 'top' }, to: { x: 640, y: 380 } })
  let theirs = null
  if (state === 'conflict') {
    theirs = { ...clone(base), version: base.version + 1, published_by: 'Dele O.', published_at: '08:40' }
    const t5 = theirs.items.find((i) => i.id === 'T5')
    if (t5) Object.assign(t5, { x: t5.x + 20 })
  }
  return { base, draft, theirs }
}
// A draft of one of these states is not kept, or the next page would open in it.
export const inState = () => ['blank', 'loose', 'conflict'].includes(preview.state)
