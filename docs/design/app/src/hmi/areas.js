// A plant is drawn once. Each Plant Area keeps its own drawing in its JSON field
// `layout`, and the Plant's `layout` keeps where those areas stand and the
// connections between them. This file puts them together into one drawing of the
// whole plant, and takes that drawing apart again, so the editor of the whole
// plant and the editor of one area always change the same JSON.
import { resolve, toConnection, toLayout } from './assets.js'

const round = (v) => Math.round(v * 100) / 100
const copy = (o) => JSON.parse(JSON.stringify(o))
const shift = (route, dx, dy) => route?.map(([x, y]) => [round(x + dx), round(y + dy)])
const moved = (c, dx, dy) => ({
  ...c,
  ...(c.route && { route: shift(c.route, dx, dy) }),
  ...Object.fromEntries(['from', 'to'].filter((k) => c[k].x != null).map((k) => [k, { x: round(c[k].x + dx), y: round(c[k].y + dy) }])),
})
// The header above an area on the drawing of the whole plant.
export const header = 26

// `plant` is the Plant's layout, `areas` the Plant Areas by code.
export function compose(plant, areas, devices) {
  const frames = plant.areas.filter((p) => areas[p.area]).map((p) => ({ area: p.area, title: areas[p.area].area_name, x: p.x, y: p.y, w: areas[p.area].layout.canvas.width, h: areas[p.area].layout.canvas.height, grid: areas[p.area].layout.canvas.grid }))
  const parts = frames.map((f) => ({ f, d: resolve(areas[f.area].layout, devices) }))
  const items = parts.flatMap(({ f, d }) => d.items.map((i) => ({ ...i, area: f.area, x: round(i.x + f.x), y: round(i.y + f.y) })))
  const own = parts.flatMap(({ f, d }) => d.connections.map((c) => ({ ...moved(c, f.x, f.y), id: `${f.area}/${c.id}` })))
  const between = resolve({ canvas: plant.canvas, assets: [], connections: plant.connections }, devices).connections
  return copy({ canvas: plant.canvas, frames, items, connections: [...own, ...between] })
}

// Which area a connection belongs to: the one both its ends are in, or null for
// the plant itself. A loose end counts as the area of the other one.
const areaOf = (items) => {
  const at = Object.fromEntries(items.map((i) => [i.id, i.area]))
  return (c) => {
    const [a, b] = [c.from, c.to].map((e) => (e.item ? at[e.item] : null))
    return a && b ? (a === b ? a : null) : a ?? b ?? null
  }
}
// The next free number among connections that are already there.
const renumber = (rows, prefix) => {
  const mine = (c) => c.id.startsWith(prefix) && (prefix !== '' || !c.id.includes('/'))
  let n = Math.max(0, ...rows.filter(mine).map((c) => +c.id.slice(prefix.length).replace(/\D/g, '') || 0))
  return rows.map((c) => ({ ...c, id: mine(c) ? c.id.slice(prefix.length) : `C${String(++n).padStart(2, '0')}` }))
}
export function split(whole) {
  const where = areaOf(whole.items)
  const areas = Object.fromEntries(whole.frames.map((f) => {
    const connections = renumber(whole.connections.filter((c) => where(c) === f.area), `${f.area}/`)
    return [f.area, toLayout({
      canvas: { width: f.w, height: f.h, grid: f.grid },
      items: whole.items.filter((i) => i.area === f.area).map((i) => ({ ...i, x: round(i.x - f.x), y: round(i.y - f.y) })),
      connections: connections.map((c) => moved(c, -f.x, -f.y)),
    })]
  }))
  const connections = renumber(whole.connections.filter((c) => !where(c)), '').map(toConnection)
  return copy({ plant: { canvas: whole.canvas, areas: whole.frames.map(({ area, x, y }) => ({ area, x, y })), connections }, areas })
}

// An area moves with everything in it. Connections to other areas follow by their
// ends; their corners stay where somebody put them.
export function moveFrame(whole, code, x, y) {
  const f = whole.frames.find((r) => r.area === code)
  const [dx, dy] = [x - f.x, y - f.y]
  const where = areaOf(whole.items)
  whole.connections = whole.connections.map((c) => (where(c) === code ? moved(c, dx, dy) : c))
  for (const i of whole.items) if (i.area === code) Object.assign(i, { x: round(i.x + dx), y: round(i.y + dy) })
  Object.assign(f, { x, y })
}
// Positions inside their own area, to compare two versions of a whole plant: an
// area that moved is one change, not one for each asset in it.
export function inAreas(whole) {
  if (!whole.frames) return whole
  const at = Object.fromEntries(whole.frames.map((f) => [f.area, f]))
  const where = areaOf(whole.items)
  return {
    ...whole,
    items: whole.items.map((i) => (at[i.area] ? { ...i, x: round(i.x - at[i.area].x), y: round(i.y - at[i.area].y) } : i)),
    connections: whole.connections.map((c) => (at[where(c)] ? moved(c, -at[where(c)].x, -at[where(c)].y) : c)),
  }
}

// Where an area's drawing goes on into another area: the connections kept on the
// plant that end here, in this area's own units. They are shown, never edited here.
export function exitsOf(code, plant, areas) {
  const home = Object.fromEntries(Object.values(areas).flatMap((a) => a.layout.assets.map((x) => [x.device, a.area_code])))
  const here = plant.areas.find((p) => p.area === code) ?? { x: 0, y: 0 }
  return plant.connections.flatMap((c) => {
    const [a, b] = [home[c.from.device], home[c.to.device]]
    if ((a === code) === (b === code)) return []
    const out = a === code
    const other = out ? b : a
    return other ? [{ id: c.id, kind: c.kind, state: c.state, route: shift(c.route, -here.x, -here.y), from: { item: c.from.device, port: c.from.port }, to: { item: c.to.device, port: c.to.port }, item: c[out ? 'from' : 'to'].device, out, area: other, title: areas[other].area_name }] : []
  })
}
// The assets of the other areas, where they stand from here: what one of them does
// may decide what runs here, and a connection may end at one.
export const beyond = (code, plant, areas, devices) => {
  const at = Object.fromEntries(plant.areas.map((p) => [p.area, p]))
  const here = at[code] ?? { x: 0, y: 0 }
  return Object.values(areas).filter((a) => a.area_code !== code && at[a.area_code]).flatMap((a) => resolve(a.layout, devices).items.map((i) => ({ ...i, x: round(i.x + at[a.area_code].x - here.x), y: round(i.y + at[a.area_code].y - here.y) })))
}

// Beside or under what is there already.
export function freePlace(plant, areas, size) {
  const frames = plant.areas.map((p) => ({ ...p, ...areas[p.area].layout.canvas }))
  const bottom = Math.max(20, ...frames.map((f) => f.y + f.height + 34))
  return { x: 20, y: bottom + header, width: Math.max(plant.canvas.width, size.width + 40), height: bottom + header + size.height + 20 }
}
