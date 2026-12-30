// A first layout from the process flow: each asset one column after the assets
// that feed it, joined port to port. The result is an ordinary draft layout.
const size = 60
const gap = { x: 110, y: 120 }

export function generateLayout(flow, { symbols, symbolOf, title = 'Draft from the process flow' }) {
  const forward = flow.links.filter((l) => !l.is_return)
  const assets = [...new Set(flow.links.flatMap((l) => [l.from_asset, l.to_asset]))]
  const column = Object.fromEntries(assets.map((a) => [a, 0]))
  for (let i = 0; i < assets.length; i++) for (const l of forward) column[l.to_asset] = Math.max(column[l.to_asset], column[l.from_asset] + 1)
  // Long lines fold: every second row runs back from right to left.
  const wide = 8
  const rows = {}
  const items = assets.map((asset) => {
    const band = Math.floor(column[asset] / wide)
    const back = band % 2 === 1
    const step = column[asset] % wide
    const col = back ? wide - 1 - step : step
    const slot = (rows[column[asset]] = (rows[column[asset]] ?? -1) + 1)
    const symbol = symbols[symbolOf(asset)] ?? symbols['machine-generic']
    const w = size * (symbol.width / symbol.height > 1.5 ? 1.6 : 1)
    return { id: asset, asset, symbol: symbol.symbol_code, symbol_version: symbol.version, x: 40 + col * gap.x, y: band * 1000 + slot * gap.y, w, h: (w * symbol.height) / symbol.width, ...(back ? { flip: true } : {}), label: { text: asset, at: 'bottom' }, band }
  })
  let top = 40
  for (const band of [...new Set(items.map((i) => i.band))].sort((a, b) => a - b)) {
    const own = items.filter((i) => i.band === band)
    const high = Math.max(...own.map((i) => i.y - band * 1000)) + gap.y
    for (const i of own) i.y = top + (i.y - band * 1000)
    top += high + 20
  }
  const has = (asset, port) => symbols[items.find((i) => i.id === asset).symbol].ports.some((p) => p.port_id === port)
  const connections = flow.links.map((l, i) => ({
    id: `C${String(i + 1).padStart(2, '0')}`,
    kind: l.medium === 'water' ? 'pipe' : l.medium === 'air' ? 'duct' : 'chute',
    from: { item: l.from_asset, port: has(l.from_asset, l.from_port) ? l.from_port : 'out' },
    to: { item: l.to_asset, port: has(l.to_asset, l.to_port) ? l.to_port : 'in' },
    ...(l.is_return ? { is_return: true } : {}),
  }))
  return {
    name: `${flow.plant}-draft`, plant: flow.plant, title, description: 'Made from the process flow', version: 1, status: 'Draft',
    canvas: { width: 80 + wide * gap.x, height: Math.max(300, top), grid: 10 },
    items: items.map(({ band, ...i }) => i), connections,
  }
}
