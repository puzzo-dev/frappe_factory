// Symbols added here. In the app the server cleans the SVG before it is stored
// (see the README): this does the same, so what is drawn is what would be kept.
import { symbols } from '@/data/hmi'
import { user } from '@/stores/session'
import { sampleLists } from './lists'

const drops = 'script, style, foreignObject, a, image, use, iframe, animate, set'
export function cleanSvg(text) {
  const doc = new DOMParser().parseFromString(/<svg[\s>]/i.test(text) ? text : `<svg viewBox="0 0 48 48">${text}</svg>`, 'text/html')
  const svg = doc.querySelector('svg')
  svg.querySelectorAll(drops).forEach((el) => el.remove())
  svg.querySelectorAll('*').forEach((el) => [...el.attributes].forEach((a) => (/^on|href$/i.test(a.name) || /url\(|javascript:/i.test(a.value)) && el.removeAttribute(a.name)))
  const [, , width = 48, height = 48] = (svg.getAttribute('viewBox') ?? '').split(/[\s,]+/).map(Number)
  return { svg: svg.innerHTML, width, height }
}
export function addSymbol({ name, pack, svg }) {
  const code = name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-')
  const drawn = cleanSvg(svg)
  const { width: w, height: h } = drawn
  symbols[code] = {
    symbol_code: code, version: 1, symbol_name: name, category: 'Other', pack, asset_types: ['Other'], ...drawn,
    ports: [['in', 0, h / 2, 'In'], ['out', w, h / 2, 'Out']].map(([port_id, x, y, direction]) => ({ port_id, x, y, direction })),
    bindings: [{ property: 'Alarm', element: 'ff-alarm', effect: 'Show/hide', required: false, at: [w - 4, 4] }], reads: [], status: 'Published', is_standard: 0,
  }
  sampleLists.symbols.unshift({ name: `${code}-v1`, title: name, pack, owner: 'Your company', version: 'v1', ports: 2, reads: '', used: 0 })
  return `${code}-v1`
}
// A draft of the next version. Devices keep the one they use until it is published
// and somebody picks it again.
export function nextVersion(symbol) {
  const version = symbol.version + 1, name = `${symbol.symbol_code}-v${version}`
  const row = sampleLists.symbols.find((r) => r.name === `${symbol.symbol_code}-v${symbol.version}`)
  if (!sampleLists.symbols.some((r) => r.name === name)) sampleLists.symbols.unshift({ ...row, name, version: `v${version}`, used: 0, draft: user.value.name })
  return name
}
