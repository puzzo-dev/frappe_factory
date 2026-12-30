// A first layout from the process flow. The longest path is laid out in rows,
// machines that work side by side (fillers, houses) get a row of their own, and
// branches go below. Lines run in the space between rows, each in its own lane.
// The result is an ordinary draft layout: the editor changes it like any other.
import { portAt } from './geometry.js'

const size = 60
const pitch = 110
const wide = 8
const left = 70
const rowHigh = 80
const stub = 12
const lane = 8

const longest = (nodes, next) => {
  const memo = {}
  const from = (n) => (memo[n] ??= [n, ...(next(n).map(from).sort((a, b) => b.length - a.length)[0] ?? [])])
  return nodes.map(from).sort((a, b) => b.length - a.length)[0] ?? []
}

export function generateLayout(flow, { symbols, symbolOf, title = 'Draft from the process flow' }) {
  const forward = flow.links.filter((l) => !l.is_return)
  const assets = [...new Set(flow.links.flatMap((l) => [l.from_asset, l.to_asset]))]
  const list = (a, one, other) => [...new Set(forward.filter((l) => l[one] === a).map((l) => l[other]))].sort()

  // Machines with the same neighbours on both sides stand side by side.
  const sides = {}
  for (const a of assets) (sides[`${list(a, 'to_asset', 'from_asset')}|${list(a, 'from_asset', 'to_asset')}`] ??= []).push(a)
  const fans = Object.values(sides).filter((g) => g.length > 2 && list(g[0], 'to_asset', 'from_asset').length)
  // A house with no eggs today still belongs with the other houses.
  for (const fan of fans)
    for (const a of assets) if (!fans.some((f) => f.includes(a)) && symbolOf(a) === symbolOf(fan[0]) && String(list(a, 'to_asset', 'from_asset')) === String(list(fan[0], 'to_asset', 'from_asset'))) fan.push(a)
  const headOf = Object.fromEntries(assets.map((a) => [a, fans.find((f) => f.includes(a))?.[0] ?? a]))
  const nodes = [...new Set(Object.values(headOf))]
  const next = (n) => [...new Set(forward.filter((l) => headOf[l.from_asset] === n).map((l) => headOf[l.to_asset]))].filter((m) => m !== n)

  // Rows of { assets, back, fan }
  const rows = []
  const lay = (chain) => {
    let row = null
    for (const n of chain) {
      const fan = fans.find((f) => f[0] === n)
      if (fan) (rows.push({ assets: fan, fan: true }), (row = null))
      else {
        if (!row || row.assets.length === wide) rows.push((row = { assets: [], back: row ? !row.back : false }))
        row.assets.push(n)
      }
    }
  }
  const main = longest(nodes, next)
  lay(main)
  let rest = nodes.filter((n) => !main.includes(n))
  const branches = []
  while (rest.length) {
    const chain = longest(rest, (n) => next(n).filter((m) => rest.includes(m)))
    branches.push(chain)
    rest = rest.filter((n) => !chain.includes(n))
  }
  // Short branches share a row, with a space between them.
  let shared = null
  for (const chain of branches) {
    if (chain.some((n) => fans.some((f) => f[0] === n))) lay(chain)
    else if (shared && shared.assets.length + chain.length + 1 <= wide) shared.assets.push(null, ...chain)
    else rows.push((shared = { assets: chain.slice(0, wide) }))
  }

  // How many lines pass above each row decides how far the rows stand apart.
  const rowOf = Object.fromEntries(rows.flatMap((r, i) => r.assets.filter(Boolean).map((a) => [a, i])))
  const colOf = Object.fromEntries(rows.flatMap((r) => r.assets.map((a, i) => [a, i])))
  const beside = (l) => rowOf[l.from_asset] === rowOf[l.to_asset] && !rows[rowOf[l.from_asset]].fan && colOf[l.to_asset] === colOf[l.from_asset] + 1
  const turn = (l) => rowOf[l.to_asset] === rowOf[l.from_asset] + 1 && !rows[rowOf[l.from_asset]].fan && !rows[rowOf[l.to_asset]].fan && rows[rowOf[l.to_asset]].back !== undefined && colOf[l.to_asset] === 0 && colOf[l.from_asset] === rows[rowOf[l.from_asset]].assets.length - 1 && !!rows[rowOf[l.to_asset]].back !== !!rows[rowOf[l.from_asset]].back
  const lanes = {}
  const take = (r, key) => ((lanes[r] ??= []).includes(key) ? lanes[r].indexOf(key) : lanes[r].push(key) - 1)
  const plans = flow.links.map((l) => {
    if (!l.is_return && (beside(l) || turn(l))) return { turn: turn(l) }
    const [a, b] = [rowOf[l.from_asset], rowOf[l.to_asset]]
    const down = b > a
    // Lines with the same start or the same end share a lane, so they join.
    const key = rows[a].fan && !rows[b].fan ? `to ${headOf[l.to_asset]} ${l.to_port}` : `from ${headOf[l.from_asset]} ${l.from_port}`
    const out = down ? a + 1 : a
    return { key, out, into: b, first: take(out, key), last: take(b, key) }
  })

  let y = 30
  const tops = rows.map((r, i) => {
    y += (lanes[i]?.length ?? 0) * lane + 14
    const top = y
    y += rowHigh + 26
    return top
  })
  const width = left * 2 + wide * pitch
  const at = {}
  rows.forEach((row, r) => {
    const step = row.fan ? (wide * pitch) / row.assets.length : pitch
    row.assets.forEach((asset, i) => {
      if (!asset) return
      const symbol = symbols[symbolOf(asset)] ?? symbols['machine-generic']
      const w = symbol.width / symbol.height > 1.5 ? 84 : size
      const h = (w * symbol.height) / symbol.width
      const col = row.back ? wide - 1 - i : i
      const x = Math.round(left + col * step + (step - w) / 2)
      at[asset] = { id: asset, asset, symbol: symbol.symbol_code, symbol_version: symbol.version, x, y: tops[r] + (rowHigh - h) / 2, w, h: Math.round(h * 10) / 10, ...(row.back ? { flip: true } : {}), label: { text: asset, at: 'bottom' } }
    })
  })
  const spot = (item, port) => portAt(item, symbols[item.symbol], port)
  const portOf = (asset, port, other) => (symbols[at[asset].symbol].ports.some((p) => p.port_id === port) ? port : symbols[at[asset].symbol].ports.some((p) => p.port_id === other) ? other : symbols[at[asset].symbol].ports[0].port_id)

  // Neighbours in a row meet port to port, and their names stay on one line.
  flow.links.forEach((l, i) => {
    if (plans[i].key || plans[i].turn) return
    const [a, b] = [at[l.from_asset], at[l.to_asset]]
    const [p, q] = [spot(a, portOf(a.id, l.from_port, 'out')), spot(b, portOf(b.id, l.to_port, 'in'))]
    if (['left', 'right'].includes(p.side) && ['left', 'right'].includes(q.side)) b.y = Math.round((b.y + p.y - q.y) * 10) / 10
  })
  rows.forEach((row, r) => {
    const own = row.assets.filter(Boolean).map((a) => at[a])
    const line = Math.max(...own.map((i) => i.y + i.h), tops[r] + rowHigh - 10)
    for (const i of own) i.label.dy = Math.round((line - i.y - i.h) * 10) / 10
  })

  const high = (r, k) => (r < rows.length ? tops[r] - 12 - k * lane : y + 4 + k * lane)
  const gutters = {}
  const gutterOf = (key, x) => (gutters[key] ??= ((n) => (x < width / 2 ? 20 + n * lane : width - 20 - n * lane))(Object.keys(gutters).length % 5))
  const connections = flow.links.map((l, i) => {
    const [a, b] = [at[l.from_asset], at[l.to_asset]]
    const from = { item: a.id, port: portOf(a.id, l.from_port, 'out') }
    const to = { item: b.id, port: portOf(b.id, l.to_port, 'in') }
    const [p, q] = [spot(a, from.port), spot(b, to.port)]
    const plan = plans[i]
    const beyond = (s) => (s.side === 'right' ? s.x + stub : s.side === 'left' ? s.x - stub : s.x)
    let route = null
    if (plan.turn) {
      const edge = (p.side === 'left' ? Math.min(p.x, q.x) - 24 : Math.max(p.x, q.x) + 24)
      route = [[edge, p.y], [edge, q.y]]
    } else if (plan.key) {
      const [x1, x2] = [beyond(p), beyond(q)]
      const [y1, y2] = [high(plan.out, plan.first), high(plan.into, plan.last)]
      const side = plan.out === plan.into ? null : gutterOf(plan.key, (x1 + x2) / 2)
      route = [[x1, p.y], [x1, y1], ...(side == null ? [] : [[side, y1], [side, y2]]), [x2, y2], [x2, q.y]]
    }
    route = route?.map((c) => c.map((v) => Math.round(v * 10) / 10)).filter(([x, yy], k, all) => !(k ? all[k - 1][0] === x && all[k - 1][1] === yy : p.x === x && p.y === yy))
    return {
      id: `C${String(i + 1).padStart(2, '0')}`,
      kind: l.medium === 'water' ? 'pipe' : l.medium === 'air' ? 'duct' : 'chute',
      from, to,
      ...(route?.length ? { route } : {}),
      ...(l.is_return ? { is_return: true } : {}),
    }
  })
  return {
    name: `${flow.plant}-draft`, plant: flow.plant, area: 'Process', title, description: 'Made from the process flow', version: 1, status: 'Draft',
    canvas: { width, height: Math.max(300, Math.ceil(y + 20 + (lanes[rows.length]?.length ?? 0) * lane)), grid: 10 },
    items: assets.map((a) => at[a]), connections,
  }
}
