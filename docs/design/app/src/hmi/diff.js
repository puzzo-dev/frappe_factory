// What changed between two versions of a layout, in words for the publish and
// conflict dialogs, and a merge of two drafts that started from the same one.
import { inAreas } from './areas.js'
import { kinds } from './looks.js'

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
const by = (rows) => Object.fromEntries(rows.map((r) => [r.id, r]))
const place = ({ x, y, w, h, rotation, flip }) => [x, y, w, h, rotation ?? 0, !!flip]
const rest = ({ x, y, w, h, rotation, flip, area, ...r }) => r
export const nameOf = (c) => `${kinds[c.kind]?.label ?? c.kind} ${c.from.item ?? 'loose end'} to ${c.to.item ?? 'loose end'}`

export function diffLayouts(one, two) {
  const [before, after] = [inAreas(one), inAreas(two)]
  const [f, g] = [before, after].map((l) => Object.fromEntries((l.frames ?? []).map((r) => [r.area, r])))
  const areas = (test) => Object.values(g).filter((r) => test(f[r.area], r)).map((r) => r.title)
  const [a, b] = [by(before.items), by(after.items)]
  const [c, d] = [by(before.connections), by(after.connections)]
  const both = Object.keys(b).filter((id) => a[id])
  const lines = Object.keys(d).filter((id) => c[id])
  return [
    { label: 'New areas', names: areas((o) => !o) },
    { label: 'Areas moved', names: areas((o, r) => o && (o.x !== r.x || o.y !== r.y)) },
    { label: 'Areas resized', names: areas((o, r) => o && (o.w !== r.w || o.h !== r.h)) },
    { label: 'Added', names: Object.keys(b).filter((id) => !a[id]) },
    { label: 'Removed', names: Object.keys(a).filter((id) => !b[id]) },
    { label: 'Moved', names: both.filter((id) => !same(place(a[id]), place(b[id]))) },
    { label: 'Changed', names: both.filter((id) => !same(rest(a[id]), rest(b[id]))) },
    { label: 'New connections', names: Object.keys(d).filter((id) => !c[id]).map((id) => nameOf(d[id])) },
    { label: 'Removed connections', names: Object.keys(c).filter((id) => !d[id]).map((id) => nameOf(c[id])) },
    { label: 'Changed connections', names: lines.filter((id) => !same(c[id], d[id])).map((id) => nameOf(d[id])) },
    { label: 'Canvas', names: same(before.canvas, after.canvas) ? [] : [`${after.canvas.width} by ${after.canvas.height}`] },
  ].filter((r) => r.names.length).map((r) => ({ ...r, text: r.names.length > 8 ? `${r.names.slice(0, 6).join(', ')} and ${r.names.length - 6} more` : r.names.join(', ') }))
}

// Three-way: theirs is kept, and what mine changed from the shared base goes on
// top. `both` names what the two of them changed.
export function mergeLayouts(base, theirs, mine) {
  const both = []
  const rows = (key) => {
    const [o, t, m] = [by(base[key]), by(theirs[key]), by(mine[key])]
    return [...new Set([...theirs[key], ...mine[key]].map((r) => r.id))]
      .map((id) => {
        const changed = !same(o[id], m[id])
        if (changed && !same(o[id], t[id]) && !same(t[id], m[id])) both.push(id)
        return changed ? m[id] : t[id]
      })
      .filter(Boolean)
  }
  return { layout: { ...theirs, items: rows('items'), connections: rows('connections'), canvas: same(base.canvas, mine.canvas) ? theirs.canvas : mine.canvas, ...(mine.frames && { frames: mine.frames }) }, both }
}
