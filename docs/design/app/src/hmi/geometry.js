// Where ports are and how a connection runs between them. All in layout units.
const round = (v) => Math.round(v * 10) / 10

// A port of a placed item: { x, y, side }, after size, flip and rotation.
export function portAt(item, symbol, portId) {
  const port = symbol.ports.find((p) => p.port_id === portId)
  if (!port) return null
  let u = port.x / symbol.width
  let v = port.y / symbol.height
  if (item.flip) u = 1 - u
  const turns = ((item.rotation ?? 0) / 90) % 4
  for (let i = 0; i < turns; i++) [u, v] = [1 - v, u]
  const side = [[u, 'left'], [1 - u, 'right'], [v, 'top'], [1 - v, 'bottom']].sort((a, b) => a[0] - b[0])[0][1]
  return { x: round(item.x + u * item.w), y: round(item.y + v * item.h), side }
}

const level = (side) => side === 'left' || side === 'right'
// Only level and upright runs: a corner is added where two points don't line up.
export function pathOf(connection, itemOf, symbolOf) {
  const end = (e) => (e.item ? itemOf(e.item) && symbolOf(itemOf(e.item).symbol) && portAt(itemOf(e.item), symbolOf(itemOf(e.item).symbol), e.port) : { x: e.x, y: e.y, side: null })
  const a = end(connection.from)
  const b = end(connection.to)
  if (!a || !b) return null
  const via = (connection.route ?? []).map(([x, y]) => ({ x, y }))
  const points = [a]
  const add = (p) => {
    const q = points.at(-1)
    if (q.x !== p.x || q.y !== p.y) points.push(p)
  }
  if (!via.length && level(a.side) && level(b.side) && a.y !== b.y) {
    const x = round((a.x + b.x) / 2)
    add({ x, y: a.y }), add({ x, y: b.y })
  } else if (!via.length && a.side && b.side && !level(a.side) && !level(b.side) && a.x !== b.x) {
    const y = round((a.y + b.y) / 2)
    add({ x: a.x, y }), add({ x: b.x, y })
  }
  for (const [i, p] of [...via, b].entries()) {
    const q = points.at(-1)
    if (q.x !== p.x && q.y !== p.y) {
      const last = i === via.length
      const across = i === 0 && points.length === 1 ? level(a.side) : last ? b.side && !level(b.side) : points.length > 1 && points.at(-2).x === q.x
      add(across ? { x: p.x, y: q.y } : { x: q.x, y: p.y })
    }
    add(p)
  }
  return points.map(({ x, y }) => [x, y])
}

// The part of a path inside a drawing of this size, from its end that is in it, and
// where it leaves. A path that stays inside is returned whole.
export function within(points, { width, height }) {
  const inside = ([x, y]) => x >= 0 && x <= width && y >= 0 && y <= height
  const back = !inside(points[0])
  const from = back ? [...points].reverse() : points
  const kept = [from[0]]
  let edge = null
  for (const p of from.slice(1)) {
    if (inside(p)) { kept.push(p); continue }
    const [a, b] = kept.at(-1)
    const [x, y] = [Math.max(0, Math.min(p[0], width)), Math.max(0, Math.min(p[1], height))]
    edge = { x, y, side: p[0] < 0 ? 'left' : p[0] > width ? 'right' : p[1] < 0 ? 'top' : 'bottom' }
    if (a !== x || b !== y) kept.push([x, y])
    break
  }
  return { points: back ? kept.reverse() : kept, edge }
}

export const line = (points) => 'M' + points.map(([x, y]) => `${x} ${y}`).join(' L')
const legs = (points) => points.slice(1).map((b, i) => [points[i], b, Math.abs(points[i][0] - b[0]) + Math.abs(points[i][1] - b[1])])
const at = ([a, b, size]) => ({ x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, u: (b[0] - a[0]) / (size || 1), v: (b[1] - a[1]) / (size || 1) })
// An arrow halfway the longest leg, and one more where a long way ends.
export function arrows(points, s = 6) {
  const all = legs(points)
  const longest = [...all].sort((p, q) => q[2] - p[2])[0]
  if (!longest || longest[2] < 14) return ''
  const total = all.reduce((sum, l) => sum + l[2], 0)
  const picked = [longest, ...(total > 220 && all.at(-1) !== longest && all.at(-1)[2] >= 26 ? [all.at(-1)] : [])]
  return picked.map((l) => {
    const { x, y, u, v } = at(l)
    const p = (a, b) => `${round(x + u * a - v * b)} ${round(y + v * a + u * b)}`
    return `M${p(s, 0)} L${p(-s * 0.7, s)} L${p(-s * 0.7, -s)} Z`
  }).join(' ')
}
export function bars(points) {
  if (points.length < 2) return ''
  const { x, y, u, v } = at([...legs(points)].sort((p, q) => q[2] - p[2])[0])
  return [-3, 3].map((k) => `M${round(x + u * k - v * 7)} ${round(y + v * k + u * 7)} L${round(x + u * k + v * 7)} ${round(y + v * k - u * 7)}`).join(' ')
}
