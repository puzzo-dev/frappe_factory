// What a state changes in a drawing, in one place. A symbol's SVG never names a
// colour: its elements carry ff-* classes, and this table turns them into paint.
// The colours are frappe-ui's tokens, so a drawing follows light and dark.
import kinds from '../../hmi/connections.json' with { type: 'json' }

const ink = (n) => `var(--ink-${n})`
const base = 'var(--surface-base)'

const quiet = { edge: ink('gray-6'), body: base, part: ink('gray-4'), lamp: ink('gray-4') }
export const states = {
  running: { label: 'Running', ...quiet, body: ink('gray-6'), part: base, lamp: ink('violet-6'), moves: true },
  stopped: { label: 'Stopped', ...quiet },
  fault: { label: 'Fault', ...quiet, edge: ink('red-7'), part: ink('red-4'), tone: 'red' },
  blocked: { label: 'Blocked', ...quiet, edge: ink('amber-7'), tone: 'amber' },
  stale: { label: 'Old value', ...quiet, edge: ink('gray-5'), dash: '4 2.5', tone: 'old' },
  offline: { label: 'Offline', ...quiet, edge: ink('gray-4'), dash: '4 2.5', tone: 'old' },
  unmeasured: { label: 'Not measured', ...quiet, edge: ink('gray-4'), dash: '1 2.5', tone: 'old' },
  // A part with nothing to run: a tank, a filter housing.
  passive: { label: '', ...quiet },
}
// The state a value's own quality gives, before any rule is read.
export const byQuality = { Offline: 'offline', Stale: 'stale', None: 'unmeasured' }

export const contents = { liquid: 'var(--surface-blue-3)', held: 'var(--surface-amber-3)', solid: 'var(--surface-gray-4)' }
export const tones = { red: ink('red-7'), amber: ink('amber-7'), old: ink('gray-5'), plain: ink('gray-6'), strong: ink('gray-8') }
export const markers = { 1: 'var(--surface-red-7)', 2: 'var(--surface-red-7)', 3: 'var(--surface-amber-6)' }

// Kinds of connection: `case` is the line's outer width and `bore` its inside.
export { kinds }
export const flows = {
  running: { label: 'Running', edge: ink('gray-6'), bore: ink('gray-6'), arrows: true },
  off: { label: 'Off', edge: ink('gray-4'), bore: base },
  blocked: { label: 'Blocked', edge: ink('amber-7'), bore: base, bars: true },
  nodata: { label: 'No data', edge: ink('gray-5'), dotted: true },
}

const paint = {
  'ff-edge': (l) => `stroke="${l.edge}"${l.dash ? ` stroke-dasharray="${l.dash}"` : ''}`,
  'ff-body': (l) => `fill="${l.body}"`,
  'ff-part': (l) => `fill="${l.part}"`,
  'ff-part-line': (l) => `stroke="${l.part}"`,
  'ff-body-line': (l) => `stroke="${l.body === base ? l.edge : l.body}"`,
  'ff-shell': () => `fill="${base}"`,
  'ff-ink': (l) => `fill="${l.edge}"`,
  'ff-faint': () => `fill="${ink('gray-4')}"`,
  'ff-faint-line': () => `stroke="${ink('gray-4')}"`,
  'ff-text': () => `fill="${ink('gray-7')}"`,
  'ff-code': (l) => `fill="${l.part}"`,
  'ff-lamp': (l) => `fill="${l.lamp}"`,
  'ff-lamp-line': (l) => `stroke="${l.lamp}"`,
  'ff-level': (l, { fill }) => `fill="${contents[fill] ?? contents.solid}"`,
}
const moving = { 'ff-spin': 'spin', 'ff-shake': 'shake', 'ff-flow': 'flow' }
const n = (v) => String(Math.round(v * 100) / 100)

// One symbol in one state, as SVG markup in the symbol's own box.
export function drawSymbol(symbol, { state = 'running', level = null, code = null, fill = 'solid', id = symbol.symbol_code, still = false } = {}) {
  const look = states[state] ?? states.stopped
  const box = symbol.bindings.find((b) => b.effect === 'Clip by level')?.box
  return symbol.svg
    // A part that is only there in one state, such as the two positions of a switch.
    .replace(/<path class="[^"]*ff-when-(running|stopped)[^>]*>/g, (all, when) => ((state === 'running') === (when === 'running') ? all : ''))
    .replaceAll('UID', id)
    .replace(/<rect class="ff-level"[^>]*>/, (tag) => {
      if (!box) return tag
      const [x, y, w, h] = box
      const high = h * Math.min(1, Math.max(0, level ?? 0))
      const round = /rx="([\d.]+)"/.exec(tag)?.[1]
      return `<rect class="ff-level" x="${n(x)}" y="${n(y + h - high)}" width="${n(w)}" height="${n(high)}"${round ? ` rx="${round}"` : ''}/>`
    })
    .replace(/(<text class="ff-value[^>]*>)[^<]*/, (all, tag) => (code == null ? all : tag + code))
    .replace(/class="([^"]*)"/g, (all, list) => {
      const names = list.split(' ')
      const motion = look.moves && !still ? names.map((c) => moving[c]).filter(Boolean) : []
      return [motion.length && `class="${motion.join(' ')}"`, ...names.map((c) => paint[c]?.(look, { fill }))].filter(Boolean).join(' ')
    })
}

// A short run of a connection, for the symbol list and the editor's palette.
export function drawKind(code, flow = 'running') {
  const kind = kinds[code]
  const look = flows[flow]
  if (kind.thin) return `<path d="M3 24 H45" stroke="${look.edge}" stroke-width="1.5" stroke-dasharray="4 3"/>`
  if (look.dotted) return `<path d="M4 24 H45" stroke="${look.edge}" stroke-width="3" stroke-dasharray="0.1 7" stroke-linecap="round"/>`
  return [
    `<path d="M3 24 H45" stroke="${look.edge}" stroke-width="${kind.case + 2}"/>`,
    look.bore && `<path d="M3 24 H45" stroke="${look.bore}" stroke-width="${kind.bore + 1.4}"/>`,
    look.arrows && `<path d="M29 24 L20.5 29 L20.5 19 Z" fill="${tones.strong}"/>`,
    look.bars && `<path d="M20 15 V33 M28 15 V33" stroke="${look.edge}" stroke-width="3"/>`,
  ].filter(Boolean).join('')
}
