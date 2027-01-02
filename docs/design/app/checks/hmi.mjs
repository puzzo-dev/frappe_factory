// node checks/hmi.mjs : every plant drawing is data. Fails on a drawing kept as
// SVG, on JSON that breaks its schema, and on a layout the editor would refuse.
// It also holds the model: a device is one ERPNext asset, a tag belongs to a device,
// an area has one drawing of assets and connections, the plant's own drawing says where
// the areas stand and what joins them, and how a machine is read stays in hmi/edge.
import fs from 'node:fs'
import path from 'node:path'
import Ajv from 'ajv/dist/2020.js'
import { beyond, compose, split } from '../src/hmi/areas.js'
import { resolve, toLayout } from '../src/hmi/assets.js'
import { evaluate, tagsOf } from '../src/hmi/engine.js'
import { generateLayout } from '../src/hmi/generate.js'
import { compareWithFlow, validateFlow, validateLayout } from '../src/hmi/validate.js'

const problems = []
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))
const folder = (dir) => Object.fromEntries(fs.readdirSync(`hmi/${dir}`).map((f) => [f.replace('.json', ''), read(`hmi/${dir}/${f}`)]))
const ajv = new Ajv({ allErrors: true, strict: false })
for (const n of ['area-layout', 'layout']) ajv.addSchema(read(`hmi/${n}.schema.json`))
const compiled = (n) => ajv.getSchema(read(`hmi/${n}.schema.json`).$id) ?? ajv.compile(read(`hmi/${n}.schema.json`))
const schema = Object.fromEntries(['area-layout', 'layout', 'area', 'plant', 'symbol', 'flow', 'values', 'kiosk', 'asset', 'device', 'tag', 'edge'].map((n) => [n, compiled(n)]))
const [symbols, plantDocs, areas, flows, tags, samples, assets, devices, edges] = ['symbols', 'plants', 'areas', 'flows', 'tags', 'samples', 'assets', 'devices', 'edge'].map(folder)
// Every plant as one drawing, put together from its areas, and every area by itself.
const wholes = Object.fromEntries(Object.values(plantDocs).map((p) => [p.name, { ...compose(p.layout, areas[p.name], devices[p.name]), title: 'Whole plant', plant: p.name }]))
const drawings = Object.values(plantDocs).flatMap((p) => Object.values(areas[p.name]).map((a) => ({ ...resolve(a.layout, devices[p.name]), title: a.area_name, area: a.area_code, plant: p.name, beyond: beyond(a.area_code, p.layout, areas[p.name], devices[p.name]) })))
const hold = (name, set, where) => {
  for (const [file, json] of Object.entries(set)) if (!schema[name](json)) problems.push(...schema[name].errors.map((e) => `hmi/${where}/${file}.json${e.instancePath} ${e.message}`))
}
hold('symbol', symbols, 'symbols'), hold('plant', plantDocs, 'plants'), hold('area', areas, 'areas'), hold('flow', flows, 'flows'), hold('values', samples, 'samples')
hold('asset', assets, 'assets'), hold('device', devices, 'devices'), hold('tag', tags, 'tags'), hold('edge', edges, 'edge')

for (const [plant, own] of Object.entries(devices)) {
  const bad = (text) => problems.push(`hmi/devices/${plant}.json ${text}`)
  const taken = {}
  for (const [code, d] of Object.entries(own)) {
    if (d.device_code !== code) bad(`${code} is for ${d.device_code}`)
    if (!assets[plant]?.[d.asset]) bad(`${code} links to ${d.asset}, which isn't an ERPNext asset of this plant`)
    if (taken[d.asset]) bad(`${code} and ${taken[d.asset]} link to the same asset`)
    taken[d.asset] = code
    if (!symbols[d.symbol]) bad(`${code} has ${d.symbol} as its icon, which isn't in the library`)
    if (d.area && !areas[plant]?.[d.area]) bad(`${code} stands in ${d.area}, which isn't an area of this plant`)
    if (d.part_of && !own[d.part_of]) bad(`${code} is part of ${d.part_of}, which isn't a device`)
    const read = [...tagsOf({ items: [d.shows], connections: [] })].filter((t) => !tags[plant][t])
    if (read.length) bad(`${code} shows ${read.join(', ')}, which this plant doesn't have`)
    const gives = Object.values(tags[plant]).some((t) => t.device === code)
    if (gives !== !!d.edge_device) bad(gives ? `${code} has tags and names no edge device` : `${code} names an edge device and has no tag`)
  }
  for (const [key, t] of Object.entries(tags[plant])) if (!own[t.device]) problems.push(`hmi/tags/${plant}.json ${key} belongs to ${t.device}, which isn't a device`)
}
// What Frappe Factory reads is there on the edge box.
for (const [plant, edge] of Object.entries(edges)) {
  for (const [key, t] of Object.entries(tags[plant])) if (edge.tags[t.edge_tag ?? key]?.device !== devices[plant][t.device].edge_device) problems.push(`hmi/edge/${plant}.json has no ${t.edge_tag ?? key} on ${devices[plant][t.device].edge_device}`)
  for (const [key, t] of Object.entries(edge.tags)) if (!edge.devices[t.device]) problems.push(`hmi/edge/${plant}.json ${key} belongs to ${t.device}, which isn't on the box`)
}
// Protocols, registers and the readings database are OpsEdge's. No page of Frappe
// Factory shows them.
const machine = /modbus|opc ua|mqtt|\bregister\b|deadband|timescale|\bpolls?\b/i
for (const file of fs.readdirSync('src', { recursive: true })) {
  if (!/\.(js|vue)$/.test(file) || /edge|canvas\//i.test(file)) continue
  fs.readFileSync(path.join('src', file), 'utf8').split('\n').forEach((line, n) => {
    if (machine.test(line.replace(/\/\/.*/, ''))) problems.push(`src/${file}:${n + 1} names how a machine is read. That belongs to OpsEdge`)
  })
}

// A kiosk is blocks. A block names only positions of its kiosk, tags and layouts
// of its plant, and nobody needs to scroll past two banners. It links to areas
// of that same plant, and everybody who signs in works in one of them.
const kiosks = folder('kiosks')
hold('kiosk', kiosks, 'kiosks')
for (const [name, k] of Object.entries(kiosks)) {
  const bad = (text) => problems.push(`hmi/kiosks/${name}.json ${text}`)
  if (k.kiosk_code !== name) bad(`is for ${k.kiosk_code}`)
  if (new Set(k.blocks.map((b) => b.id)).size !== k.blocks.length) bad('has the same block id twice')
  if (k.blocks.filter((b) => b.settings?.show === 'banner').length > 1) bad('has two banners')
  const own = areas[k.plant] ?? {}
  for (const code of k.areas) if (!own[code]) bad(`links to ${code}, which isn't an area of ${k.plant}`)
  for (const { user, position } of k.people) if (!k.positions.includes(position)) bad(`has ${user} as ${position}, which isn't a position of this kiosk`)
  if (plantDocs[k.plant] && Object.keys(own).length) {
    if (!k.areas.length) bad('shows no area of the plant')
    for (const p of k.positions) if (!k.areas.some((code) => own[code] && [own[code].assigned_to, ...own[code].also_here].includes(p))) bad(`has a ${p} who works in none of its areas`)
  }
  for (const b of k.blocks) {
    for (const p of b.shown_to) if (!k.positions.includes(p)) bad(`${b.id} is shown to ${p}, which isn't a position of this kiosk`)
    if (b.kind === 'layout' && b.settings.area !== 'mine' && !k.areas.includes(b.settings.area)) bad(`${b.id} shows an area this kiosk has no link to`)
  }
}

// One renderer: no plant has a drawing of its own.
for (const file of fs.readdirSync('src', { recursive: true })) {
  if (file.endsWith('.svg')) problems.push(`src/${file}: a drawing kept as SVG. Plants are drawn from hmi/plants by PlantDrawing.vue`)
  else if (/\.(js|vue)$/.test(file) && !file.startsWith('hmi/') && /<path[^>]*\bd=\\?"[^"]{400,}/.test(fs.readFileSync(path.join('src', file), 'utf8'))) problems.push(`src/${file}: a long drawn path. Put it in hmi/symbols`)
}
for (const [code, s] of Object.entries(symbols)) {
  if (s.symbol_code !== code) problems.push(`hmi/symbols/${code}.json is for ${s.symbol_code}`)
  if (/#[0-9a-f]{3,8}\b|rgb\(|var\(--/i.test(s.svg.replace(/#UID/g, ''))) problems.push(`hmi/symbols/${code}.json names a colour: use the ff-* classes`)
  for (const b of s.bindings) if (b.required && !s.svg.includes(b.element)) problems.push(`hmi/symbols/${code}.json has no ${b.element} for its ${b.property}`)
}

// An asset stands in one place, so a device is on the drawing of one area: its own.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b)
for (const [name, p] of Object.entries(plantDocs)) {
  const bad = (text) => problems.push(`${name}: ${text}`)
  if (p.name !== name) bad(`the file is for ${p.name}`)
  for (const [code, a] of Object.entries(areas[name])) {
    if (a.area_code !== code || a.plant !== name) bad(`area ${code} says it is ${a.area_code} of ${a.plant}`)
    if (!p.layout.areas.some((x) => x.area === code)) bad(`${a.area_name} has no place on the whole plant`)
    for (const { device } of a.layout.assets) if (devices[name][device]?.area !== code) bad(`${device} is drawn in ${code} and stands in ${devices[name][device]?.area}`)
  }
  for (const { area } of p.layout.areas) if (!areas[name][area]) bad(`the whole plant has a place for ${area}, which isn't an area`)
  for (const key of p.pinned_tags) if (!tags[name][key]) bad(`pins ${key}, which isn't a tag`)
  // Both editors change the same JSON: put together and taken apart, nothing moves.
  const back = split(wholes[name])
  if (!same(back.plant, p.layout)) bad('the drawing of the whole plant is not the same after it is taken apart')
  for (const [code, a] of Object.entries(areas[name])) if (!same(back.areas[code], a.layout)) bad(`the drawing of ${code} is not the same after the whole plant is taken apart`)
}
const plants = new Set()
for (const drawing of [...Object.values(wholes), ...drawings]) {
  const { plant, title } = drawing
  plants.add(plant)
  for (const p of validateLayout(drawing, { symbols, tags: tags[plant] })) if (p.level === 'error') problems.push(`${plant}, ${title}: ${p.text}`)
  if (drawing.connections.some((c) => !c.from.item || !c.to.item)) problems.push(`${plant}, ${title} has a loose end`)
}
for (const [plant, flow] of Object.entries(flows)) {
  for (const p of [...validateFlow(flow), ...compareWithFlow(wholes[plant], flow, [])]) if (p.level === 'error') problems.push(`${plant}: ${p.text}`)
  // Drawn from the flow alone, it must still be a layout.
  const draft = generateLayout(flow, { symbols, symbolOf: (a) => devices[plant][a]?.symbol })
  if (!schema['area-layout'](toLayout(draft))) problems.push(`${plant}: the layout made from the flow breaks the schema, ${schema['area-layout'].errors[0].instancePath} ${schema['area-layout'].errors[0].message}`)
  for (const p of validateLayout(draft, { symbols, tags: tags[plant] })) if (p.level === 'error') problems.push(`${plant}: made from the flow, ${p.text}`)
}

// The same layout with other values must look different, and only where it should.
const seen = {}
for (const [name, live] of Object.entries(samples)) {
  const now = [evaluate(wholes[live.plant], { symbols, tags: tags[live.plant], live })]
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

console.log(`${Object.values(devices).flatMap(Object.keys).length} devices, ${Object.values(tags).flatMap(Object.keys).length} tags, ${Object.keys(symbols).length} symbols, ${drawings.length} areas of ${plants.size} plants, ${Object.keys(samples).length} sets of values, ${Object.keys(kiosks).length} kiosks, drawn from JSON`)
if (problems.length) {
  console.error(problems.join('\n'))
  console.error(`${problems.length} problems`)
  process.exit(1)
}
