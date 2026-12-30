// Turns a layout and the tag values of this moment into what the drawing shows:
// every item's state, level, figures and alarm, and every connection's flow.
// Plain functions with no Vue in them, so checks and the editor use them too.
import { arrows, bars, line, pathOf } from './geometry.js'
import { byQuality, states } from './looks.js'

const compare = {
  '=': (a, b) => a === b, '!=': (a, b) => a !== b,
  '>': (a, b) => a > b, '>=': (a, b) => a >= b, '<': (a, b) => a < b, '<=': (a, b) => a <= b,
}
const holds = (w, live) => compare[w.op ?? '='](live.tags[w.tag].value, w.value)
const quality = (live, tag) => (live.tags[tag] ? live.tags[tag].quality ?? 'Good' : 'None')

// The first rule whose conditions all hold gives the state. A rule that reads a
// tag with no good value can't be trusted, so the quality decides instead.
function stateOf(item, live) {
  if (!item.state) return { state: 'passive' }
  const read = [...new Set((item.state.rules ?? []).flatMap((r) => r.when.map((w) => w.tag)))]
  const bad = read.map((t) => quality(live, t)).find((q) => q !== 'Good')
  if (bad) return { state: byQuality[bad] }
  const rule = (item.state.rules ?? []).find((r) => r.when.every((w) => holds(w, live)))
  return rule ? { state: rule.state, label: rule.label } : { state: item.state.otherwise ?? 'stopped' }
}
const good = new Set(['running', 'passive'])
const unknown = new Set(['stale', 'offline', 'unmeasured'])
// Follows: a part with no signal of its own runs while all it follows run.
const following = (names, found) => {
  const seen = names.map((id) => found[id]?.state ?? 'unmeasured')
  return seen.find((s) => unknown.has(s)) ?? (seen.every((s) => good.has(s)) ? 'running' : 'stopped')
}

const limitTone = (tag, value) =>
  typeof value !== 'number' ? null
  : (tag.hi_hi != null && value >= tag.hi_hi) || (tag.lo_lo != null && value <= tag.lo_lo) ? 'red'
  : (tag.hi != null && value >= tag.hi) || (tag.lo != null && value <= tag.lo) ? 'amber' : null

export const format = (value, tag = {}, figure = {}) => {
  const unit = figure.unit ?? tag.unit ?? ''
  const text = typeof value === 'number' ? value.toLocaleString('en-US', { minimumFractionDigits: figure.decimals ?? tag.decimals ?? 0, maximumFractionDigits: figure.decimals ?? tag.decimals ?? 0 }) : String(value)
  return `${figure.prefix ?? ''}${text}${unit === '%' || unit.startsWith('/') ? unit : unit && ` ${unit}`}`
}
function figureOf(figure, shown, tags, live) {
  if (figure.show_state) return { text: shown.label, tone: states[shown.state].tone ?? 'plain' }
  if (figure.text != null) return { text: figure.text, tone: 'plain' }
  if (figure.state_when_stopped && shown.state !== 'running') return { text: shown.label, tone: states[shown.state].tone ?? 'plain' }
  const now = live.tags[figure.tag]
  const tag = tags[figure.tag] ?? {}
  if (!now || now.value == null) return { text: '—', tone: 'old' }
  const text = format(now.value, tag, figure)
  if (now.quality && now.quality !== 'Good') return { text, tone: 'old' }
  return { text, tone: limitTone(tag, now.value) ?? 'strong' }
}

export function evaluate(layout, { symbols, tags, live }) {
  const items = {}
  const symbolOf = (code) => symbols[code]
  for (const item of layout.items) {
    const own = stateOf(item, live)
    items[item.id] = { ...own }
  }
  for (const item of layout.items) if (item.state?.follows) items[item.id] = { state: following(item.state.follows, items) }
  for (const item of layout.items) {
    const shown = items[item.id]
    const symbol = symbolOf(item.symbol)
    shown.label ??= symbol?.states?.[shown.state] ?? states[shown.state].label
    if (item.level) {
      const now = live.tags[item.level.tag]
      const { min = 0, max = 100 } = item.level
      shown.level = typeof now?.value === 'number' ? (now.value - min) / (max - min) : null
      if (shown.state === 'passive' && quality(live, item.level.tag) !== 'Good') shown.state = byQuality[quality(live, item.level.tag)]
    }
    // A filter or a vessel has no signal: it's as good as the values it shows.
    if (shown.state === 'passive') {
      const bad = (item.figures ?? []).filter((f) => f.tag).map((f) => quality(live, f.tag)).find((q) => q !== 'Good')
      if (bad) shown.state = byQuality[bad]
    }
    shown.figures = (item.figures ?? []).map((f) => ({ slot: f.slot, ...figureOf(f, shown, tags, live) }))
    shown.alarm = live.alarms?.[item.id] ?? null
  }
  const itemOf = (id) => layout.items.find((i) => i.id === id)
  const connections = layout.connections.map((c) => {
    const points = pathOf(c, itemOf, symbolOf)
    const follows = c.state?.follows ?? [c.from.item].filter(Boolean)
    // A line with a loose end carries nothing.
    const by = c.from.item && c.to.item ? following(follows, items) : 'stopped'
    const when = c.state?.when ?? []
    const known = when.every((w) => quality(live, w.tag) === 'Good')
    const flow =
      unknown.has(by) || !known ? 'nodata'
      : by !== 'running' || !when.every((w) => holds(w, live)) ? 'off'
      : c.state?.blocked_by && items[c.state.blocked_by]?.state === 'fault' ? 'blocked' : 'running'
    return { ...c, flow, points, d: points && line(points), arrows: points && arrows(points), bars: points && bars(points) }
  })
  return { items, connections }
}

// Every tag a layout reads: what the page subscribes to.
export const tagsOf = (layout) => [...new Set([...layout.connections.flatMap((c) => (c.state?.when ?? []).map((w) => w.tag)), ...layout.items.flatMap((i) => [
  ...(i.state?.rules ?? []).flatMap((r) => r.when.map((w) => w.tag)),
  ...(i.level ? [i.level.tag] : []),
  ...(i.figures ?? []).map((f) => f.tag).filter(Boolean),
])])]
