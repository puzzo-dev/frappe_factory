// What a layout can get wrong beyond its schema. The editor lists these, and a
// layout with an error can't be published. Each: { level, item | connection, text }.
import { kinds, states } from './looks.js'

export function validateLayout(layout, { symbols, tags }) {
  const found = []
  const add = (level, where, text, many) => found.push({ level, ...where, text, many })
  const ids = new Set()
  const byId = Object.fromEntries(layout.items.map((i) => [i.id, i]))
  const known = { ...Object.fromEntries((layout.beyond ?? []).map((i) => [i.id, i])), ...byId }
  const readable = (tag, where, name) => {
    if (!tags[tag]) add('error', where, `${name} reads ${tag}, a tag this plant doesn't have`)
  }
  for (const item of layout.items) {
    const where = { item: item.id }
    const symbol = symbols[item.symbol]
    if (ids.has(item.id)) add('error', where, `${item.id} is on the layout twice`)
    ids.add(item.id)
    if (item.missing) {
      add('error', where, `${item.id} isn't a device of this plant. Add it under Devices first`)
      continue
    }
    if (!symbol) {
      add('error', where, `${item.id} uses ${item.symbol}, a symbol that isn't in the library`)
      continue
    }
    if (item.symbol_version > symbol.version) add('error', where, `${item.id} is pinned to version ${item.symbol_version} of ${symbol.symbol_name}, which doesn't exist`)
    else if (item.symbol_version < symbol.version) add('warning', where, `${symbol.symbol_name} has a newer version than the icon of ${item.id}`)
    for (const rule of item.state?.rules ?? []) {
      if (!states[rule.state]) add('error', where, `${item.id} has an unknown state, ${rule.state}`)
      for (const w of rule.when) readable(w.tag, where, item.id)
    }
    for (const id of item.state?.follows ?? []) if (!known[id]) add('error', where, `${item.id} follows ${id}, which isn't on the layout`)
    if (item.level) readable(item.level.tag, where, item.id)
    for (const f of item.figures ?? []) if (f.tag) readable(f.tag, where, item.id)
    if (symbol.bindings.some((b) => b.property === 'Level' && b.required) && !item.level) add('warning', where, `${item.id} has no level tag on its device, so it will show empty`, 'have no level tag, so they will show empty')
    if (symbol.bindings.some((b) => b.property === 'State' && b.element === 'ff-body') && !item.state) add('warning', where, `${item.id} has no state tag on its device, so it will never show as running`, 'have no state tag, so they will never show as running')
    if (symbol.category === 'Analyser' && !item.figures?.length) add('warning', where, `${item.id} has no tag on its device, so it shows no reading`, 'have no tag on their device, so they show no reading')
    const frame = layout.frames?.find((f) => f.area === item.area) ?? { x: 0, y: 0, w: layout.canvas.width, h: layout.canvas.height }
    if (item.x < frame.x || item.y < frame.y || item.x + item.w > frame.x + frame.w || item.y + item.h > frame.y + frame.h) add('warning', where, `${item.id} is partly off ${layout.frames ? frame.title : 'the canvas'}`)
  }
  const joined = new Set()
  const lines = new Set()
  for (const c of layout.connections) {
    const where = { connection: c.id }
    const kind = kinds[c.kind]?.label ?? c.kind
    if (lines.has(c.id)) add('error', where, `${c.id} is on the layout twice`)
    lines.add(c.id)
    if (!kinds[c.kind]) add('error', where, `${c.id} is an unknown kind of connection, ${c.kind}`)
    for (const [name, end] of [['starts', c.from], ['ends', c.to]]) {
      const item = byId[end?.item]
      if (!item) add('error', where, `${kind} ${c.id} ${name} at nothing. Join it to a port`)
      else if (!item.missing && symbols[item.symbol] && !symbols[item.symbol].ports.some((p) => p.port_id === end.port)) add('error', where, `${kind} ${c.id} ${name} at a port ${item.id} doesn't have, ${end.port}`)
      if (item) joined.add(item.id)
    }
    for (const id of [...(c.state?.follows ?? []), ...(c.state?.blocked_by ? [c.state.blocked_by] : [])]) if (!known[id]) add('error', where, `${kind} ${c.id} follows ${id}, which isn't on the layout`)
    for (const w of c.state?.when ?? []) readable(w.tag, where, `${kind} ${c.id}`)
  }
  // What leaves this area is kept on the whole plant, and joins an asset here.
  for (const e of layout.exits ?? []) {
    if (byId[e.item]) joined.add(e.item)
    else add('error', {}, `${kinds[e.kind]?.label ?? e.kind} ${e.out ? 'to' : 'from'} ${e.title} joins ${e.item}, which isn't here any more. Put it back, or remove that connection on the whole plant`)
  }
  for (const f of layout.frames ?? []) {
    if (f.x < 0 || f.y < 0 || f.x + f.w > layout.canvas.width || f.y + f.h > layout.canvas.height) add('warning', { area: f.area }, `${f.title} is partly off the canvas`)
    for (const g of layout.frames) if (g.area > f.area && f.x < g.x + g.w && g.x < f.x + f.w && f.y < g.y + g.h && g.y < f.y + f.h) add('warning', { area: f.area }, `${f.title} and ${g.title} overlap`)
  }
  for (const item of layout.items) if (!joined.has(item.id) && symbols[item.symbol]?.ports.length && item.asset === item.id) add('warning', { item: item.id }, `${item.id} isn't connected to anything`)
  return found
}

// More than three of one kind read as one line.
export function inShort(problems) {
  const groups = {}
  for (const p of problems) (groups[p.many ?? p.text] ??= []).push(p)
  return Object.values(groups).flatMap((g) => {
    if (g.length < 4) return g
    const names = g.map((p) => p.item)
    return [{ ...g[0], text: `${names.slice(0, 3).join(', ')} and ${names.length - 3} more ${g[0].many}` }]
  })
}

// The layout and the process flow must tell the same story.
// `others` are the drawings of the plant's other areas: a link that crosses from one
// to another is on neither. On the whole plant there are none, and power is not part
// of the flow.
export function compareWithFlow(layout, flow, others = []) {
  const elsewhere = new Set(others.flatMap((d) => d.items.map((i) => i.asset)))
  const asset = Object.fromEntries(layout.items.map((i) => [i.id, i.asset]))
  const inFlow = new Set(flow.links.flatMap((l) => [l.from_asset, l.to_asset]))
  const drawn = new Set(layout.connections.filter((c) => !['signal', 'power'].includes(c.kind) && (inFlow.has(asset[c.from.item]) || inFlow.has(asset[c.to.item])) && c.from.item && c.to.item).map((c) => `${asset[c.from.item]} → ${asset[c.to.item]}`))
  const listed = new Set(flow.links.map((l) => `${l.from_asset} → ${l.to_asset}`))
  return [
    ...[...listed].filter((l) => !drawn.has(l) && !l.split(' → ').some((a) => elsewhere.has(a))).map((l) => ({ level: 'warning', text: `${l} is in the process flow and not on the layout` })),
    ...[...drawn].filter((l) => !listed.has(l)).map((l) => ({ level: 'warning', text: `${l} is on the layout and not in the process flow` })),
  ]
}

// A flow can't go round in a circle unless the link back is marked as a return.
export function validateFlow(flow) {
  const next = {}
  const found = []
  for (const l of flow.links) if (!l.is_return) (next[l.from_asset] ??= []).push(l.to_asset)
  const done = new Set()
  const walk = (at, path) => {
    if (path.includes(at)) return void found.push({ level: 'error', text: `${[...path.slice(path.indexOf(at)), at].join(' → ')} goes round in a circle: mark the link back as a return` })
    if (done.has(at)) return
    for (const to of next[at] ?? []) walk(to, [...path, at])
    done.add(at)
  }
  for (const at of Object.keys(next)) walk(at, [])
  return found
}

// Where a path stops without reaching a filler, a store or a drain. A warning,
// because a plant can be half entered.
export const deadEnds = (flow, isEnd) => {
  const from = new Set(flow.links.filter((l) => !l.is_return).map((l) => l.from_asset))
  return [...new Set(flow.links.filter((l) => !l.is_return).map((l) => l.to_asset))].filter((a) => !from.has(a) && !flow.links.some((l) => l.is_return && l.from_asset === a) && !isEnd(a))
}

// Every asset after this one, or before it with `up`. Return lines are left out.
export function along(flow, asset, up = false) {
  const [a, b] = up ? ['to_asset', 'from_asset'] : ['from_asset', 'to_asset']
  const seen = new Set()
  const walk = (at) => flow.links.filter((l) => !l.is_return && l[a] === at && !seen.has(l[b])).forEach((l) => (seen.add(l[b]), walk(l[b])))
  walk(asset)
  return [...seen]
}
