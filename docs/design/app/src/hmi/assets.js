// A layout holds two things: assets and connections. An asset is a device of the
// plant and where it stands; what it looks like and which tags move it are on the
// device itself. This file joins the two into what the renderer, the engine and
// the editor work with (`items`), and takes them apart again to save a layout.
//
// This is the one place that knows how a drawing finds its device.
const ends = (c, from, to) => ({ ...c, ...Object.fromEntries(['from', 'to'].map((k) => [k, c[k][from] != null ? { [to]: c[k][from], port: c[k].port } : c[k]])) })

export function itemOf({ device: id, label, ...place }, device) {
  // A place that waits for its device: it is drawn as an empty box with its code.
  if (!device) return { id, asset: id, symbol: 'machine-generic', missing: true, ...place, label: { text: id, at: 'bottom', ...label } }
  const words = label?.at === 'none' ? null : { text: device.label ?? id, ...label }
  return { id, asset: device.part_of ?? id, symbol: device.symbol, symbol_version: device.symbol_version, ...place, ...(words && { label: words }), ...device.shows }
}
export const resolve = ({ assets, ...drawing }, devices) => ({
  ...drawing,
  items: assets.map((a) => itemOf(a, devices[a.device])),
  connections: drawing.connections.map((c) => ends(c, 'device', 'item')),
})

const places = ['x', 'y', 'w', 'h', 'rotation', 'flip']
export const toAsset = (item) => {
  const { text, ...label } = item.label ?? { at: 'none' }
  return { device: item.id, ...Object.fromEntries(places.filter((k) => item[k] != null).map((k) => [k, item[k]])), label }
}
const kept = ['name', 'area', 'line', 'title', 'description', 'canvas']
export const toLayout = (drawing) => ({
  ...Object.fromEntries(kept.filter((k) => drawing[k] != null).map((k) => [k, drawing[k]])),
  assets: drawing.items.map(toAsset),
  connections: drawing.connections.map((c) => ends(c, 'item', 'device')),
})
