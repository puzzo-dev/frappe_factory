// node checks/hmi.mjs : every plant drawing is data. Fails on a drawing kept as
// SVG, on JSON that breaks its schema, and on a layout the editor would refuse.
import fs from 'node:fs'
import path from 'node:path'
import Ajv from 'ajv/dist/2020.js'
import { evaluate, tagsOf } from '../src/hmi/engine.js'
import { generateLayout } from '../src/hmi/generate.js'
import { compareWithFlow, validateFlow, validateLayout } from '../src/hmi/validate.js'

const problems = []
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))
const folder = (dir) => Object.fromEntries(fs.readdirSync(`hmi/${dir}`).map((f) => [f.replace('.json', ''), read(`hmi/${dir}/${f}`)]))
const ajv = new Ajv({ allErrors: true, strict: false })
const schema = Object.fromEntries(['layout', 'symbol', 'flow', 'values', 'kiosk'].map((n) => [n, ajv.compile(read(`hmi/${n}.schema.json`))]))
const [symbols, layouts, flows, tags, samples] = ['symbols', 'layouts', 'flows', 'tags', 'samples'].map(folder)
const hold = (name, set, where) => {
  for (const [file, json] of Object.entries(set)) if (!schema[name](json)) problems.push(...schema[name].errors.map((e) => `hmi/${where}/${file}.json${e.instancePath} ${e.message}`))
}
hold('symbol', symbols, 'symbols'), hold('layout', layouts, 'layouts'), hold('flow', flows, 'flows'), hold('values', samples, 'samples')

// A kiosk is blocks. A block names only positions of its kiosk, tags and layouts
// of its plant, and nobody needs to scroll past two banners.
const kiosks = folder('kiosks')
hold('kiosk', kiosks, 'kiosks')
for (const [name, k] of Object.entries(kiosks)) {
  const bad = (text) => problems.push(`hmi/kiosks/${name}.json ${text}`)
  if (k.kiosk_code !== name) bad(`is for ${k.kiosk_code}`)
  if (new Set(k.blocks.map((b) => b.id)).size !== k.blocks.length) bad('has the same block id twice')
  if (k.blocks.filter((b) => b.settings?.show === 'banner').length > 1) bad('has two banners')
  const titles = k.positions.map((p) => p.title)
  for (const b of k.blocks) {
    for (const p of b.shown_to) if (!titles.includes(p)) bad(`${b.id} is shown to ${p}, which isn't a position of this kiosk`)
    if (b.kind === 'layout' && layouts[b.settings.layout]?.plant !== k.plant) bad(`${b.id} shows a layout of another plant`)
  }
}

// One renderer: no plant has a drawing of its own.
for (const file of fs.readdirSync('src', { recursive: true })) {
  if (file.endsWith('.svg')) problems.push(`src/${file}: a drawing kept as SVG. Plants are drawn from hmi/layouts by PlantDrawing.vue`)
  else if (/\.(js|vue)$/.test(file) && !file.startsWith('hmi/') && /<path[^>]*\bd=\\?"[^"]{400,}/.test(fs.readFileSync(path.join('src', file), 'utf8'))) problems.push(`src/${file}: a long drawn path. Put it in hmi/symbols`)
}
for (const [code, s] of Object.entries(symbols)) {
  if (s.symbol_code !== code) problems.push(`hmi/symbols/${code}.json is for ${s.symbol_code}`)
  if (/#[0-9a-f]{3,8}\b|rgb\(|var\(--/i.test(s.svg.replace(/#UID/g, ''))) problems.push(`hmi/symbols/${code}.json names a colour: use the ff-* classes`)
  for (const b of s.bindings) if (b.required && !s.svg.includes(b.element)) problems.push(`hmi/symbols/${code}.json has no ${b.element} for its ${b.property}`)
}

const plants = new Set()
for (const [name, layout] of Object.entries(layouts)) {
  plants.add(layout.plant)
  const own = tags[layout.plant]
  for (const p of validateLayout(layout, { symbols, tags: own })) if (p.level === 'error') problems.push(`hmi/layouts/${name}.json ${p.text}`)
  if (layout.connections.some((c) => !c.from.item || !c.to.item)) problems.push(`hmi/layouts/${name}.json has a loose end`)
  if (layout.area !== 'Process') continue
  for (const p of [...validateFlow(flows[layout.plant]), ...compareWithFlow(layout, flows[layout.plant])]) problems.push(`${layout.plant}: ${p.text}`)
  const unused = Object.keys(own).filter((t) => !Object.values(layouts).some((l) => l.plant === layout.plant && tagsOf(l).includes(t)))
  if (unused.length) problems.push(`hmi/tags/${layout.plant}.json has tags no layout reads: ${unused.join(', ')}`)
  // Drawn from the flow alone, it must still be a layout.
  const draft = generateLayout(flows[layout.plant], { symbols, symbolOf: (a) => layout.items.find((i) => i.asset === a)?.symbol })
  if (!schema.layout(draft)) problems.push(`${layout.plant}: the layout made from the flow breaks the schema, ${schema.layout.errors[0].instancePath} ${schema.layout.errors[0].message}`)
  for (const p of validateLayout(draft, { symbols, tags: own })) if (p.level === 'error') problems.push(`${layout.plant}: made from the flow, ${p.text}`)
}

// The same layout with other values must look different, and only where it should.
const seen = {}
for (const [name, live] of Object.entries(samples)) {
  const own = Object.values(layouts).filter((l) => l.plant === live.plant)
  const now = own.map((layout) => evaluate(layout, { symbols, tags: tags[live.plant], live }))
  const items = Object.assign({}, ...now.map((n) => n.items))
  for (const t of Object.keys(live.tags)) if (!tags[live.plant][t]) problems.push(`hmi/samples/${name}.json has ${t}, which isn't a tag of ${live.plant}`)
  for (const id of Object.keys(live.alarms)) if (!items[id]) problems.push(`hmi/samples/${name}.json has an alarm on ${id}, which isn't on a layout`)
  seen[name] = { items, flow: Object.fromEntries(now.flatMap((n) => n.connections).map((c) => [`${c.from.item}>${c.to.item}`, c.flow])) }
}
const expect = (what, is) => is || problems.push(`Koyo 1: ${what}`)
const { 'koyo-1.running': run, 'koyo-1.alert': alert, 'koyo-1.tripped': trip } = seen
expect('running, F1 fills and nothing is diverted', run.items.F1.state === 'running' && run.flow['XV-301>T5'] === 'off' && run.flow['XV-301>T4'] === 'running')
expect('on alert, production goes on and only the reading changes', alert.items.F1.state === 'running' && !alert.items['AT-401'].figures[0].tone.startsWith('strong') && alert.items['AT-401'].state === 'running')
expect('tripped, the fillers stop and water goes to T5', trip.items.F1.state === 'stopped' && trip.items['AT-401'].state === 'fault' && trip.flow['XV-301>T5'] === 'running' && trip.flow['XV-301>T4'] === 'off')
expect('F9 is in repair whatever the line does', [run, alert, trip].every((s) => s.items.F9.label === 'In repair'))
const { 'koyo-1.grid': grid } = seen
expect('on the generator the grid line is off, and the other way round', run.flow['GEN-1>ATS-1'] === 'running' && run.flow['EM-1>ATS-1'] === 'off' && grid.flow['GEN-1>ATS-1'] === 'off' && grid.flow['EM-1>ATS-1'] === 'running' && grid.items['DB-RO'].state === 'running')
const blank = seen['plant-d.connecting']
if (Object.values(blank.items).some((i) => i.state === 'running')) problems.push('Plant D: something runs with no values')

console.log(`${Object.keys(symbols).length} symbols, ${Object.keys(layouts).length} layouts of ${plants.size} plants, ${Object.keys(samples).length} sets of values, ${Object.keys(kiosks).length} kiosks, drawn from JSON`)
if (problems.length) {
  console.error(problems.join('\n'))
  console.error(`${problems.length} problems`)
  process.exit(1)
}
