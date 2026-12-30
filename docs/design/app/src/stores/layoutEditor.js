// One drawing being edited: its assets and its connections. Every change goes through `change`, which keeps the
// JSON before it for undo; the drawing, the panels and the checks only read.
import { computed, reactive, ref, watch } from 'vue'
import { devicesOfPlant, flowOfPlant, layoutsOf, symbols, tagsOfPlant } from '@/data/hmi'
import { openDraft, publishLayout } from '@/data/layouts'
import { itemOf, resolve, toAsset, toLayout } from '@/hmi/assets'
import { diffLayouts, mergeLayouts } from '@/hmi/diff'
import { generateLayout } from '@/hmi/generate'
import { compareWithFlow, validateLayout } from '@/hmi/validate'

const copy = (o) => JSON.parse(JSON.stringify(o))

export function useLayoutEditor(name) {
  const opened = computed(() => openDraft(name))
  const layout = ref(opened.value.draft)
  const base = ref(opened.value.base)
  const theirs = ref(opened.value.theirs)
  const undone = ref([])
  const done = ref([])
  const picked = ref(null) // { item } or { connection }
  // Joining two ports: the kind picked in the palette, then the first port.
  const tool = ref(null)
  const from = ref(null)
  let last = null
  // The draft on the server was replaced: published here, or by someone else.
  watch(opened, (o) => {
    layout.value = o.draft
    base.value = o.base
    theirs.value = o.theirs
    done.value = undone.value = []
    picked.value = tool.value = from.value = null
  })

  // `group` keeps one drag, or typing in one field, as a single step back.
  function change(edit, group = null) {
    if (!group || group !== last) done.value = [...done.value.slice(-49), copy(layout.value)]
    last = group
    undone.value = []
    edit(layout.value)
  }
  const step = (back, forth) => {
    if (!back.value.length) return
    forth.value = [...forth.value, copy(layout.value)]
    layout.value = back.value.at(-1)
    back.value = back.value.slice(0, -1)
    last = null
    if (!item.value && !connection.value) picked.value = null
  }

  const tags = computed(() => tagsOfPlant(layout.value.plant))
  const item = computed(() => layout.value.items.find((i) => i.id === picked.value?.item) ?? null)
  const connection = computed(() => layout.value.connections.find((c) => c.id === picked.value?.connection) ?? null)
  const problems = computed(() => {
    const flow = layout.value.area === 'Process' && flowOfPlant(layout.value.plant)
    return [...validateLayout(layout.value, { symbols, tags: tags.value }), ...(flow && layout.value.items.length ? compareWithFlow(layout.value, flow, layoutsOf(layout.value.plant).filter((l) => l.name !== layout.value.name && l.area === 'Process')) : [])]
  })
  const errors = computed(() => problems.value.filter((p) => p.level === 'error'))
  const changes = computed(() => diffLayouts(base.value, layout.value))

  const snap = (v) => Math.round(v / layout.value.canvas.grid) * layout.value.canvas.grid

  const editor = reactive({
    layout, base, theirs, picked, tool, from, tags, item, connection, problems, errors, changes,
    canUndo: computed(() => done.value.length > 0),
    canRedo: computed(() => undone.value.length > 0),
    change,
    undo: () => step(done, undone),
    redo: () => step(undone, done),
    pick: (what) => (picked.value = what),

    // Puts a device of the plant on the drawing. Its icon and its tags come along,
    // because they are the device's own.
    place(code, x, y) {
      if (layout.value.items.some((i) => i.id === code)) return void (picked.value = { item: code })
      const device = devicesOfPlant(layout.value.plant)[code]
      const symbol = symbols[device.symbol]
      const w = symbol.width > 48 ? symbol.width : 60
      const h = (w * symbol.height) / symbol.width
      change((l) => l.items.push(copy(itemOf({ device: code, x: snap(x - w / 2), y: snap(y - h / 2), w, h, label: { at: 'bottom' } }, device))))
      picked.value = { item: code }
    },
    // Another device takes this place, and the lines stay joined.
    swap(code) {
      const old = item.value
      change((l) => {
        l.items = l.items.map((i) => (i.id === old.id ? copy(itemOf({ ...toAsset(old), device: code }, devicesOfPlant(l.plant)[code])) : i))
        for (const c of l.connections) {
          for (const e of [c.from, c.to]) if (e.item === old.id) e.item = code
          if (c.state?.follows) c.state.follows = c.state.follows.map((f) => (f === old.id ? code : f))
          if (c.state?.blocked_by === old.id) c.state.blocked_by = code
        }
      })
      picked.value = { item: code }
    },
    move(id, x, y, group) {
      change((l) => Object.assign(l.items.find((i) => i.id === id), { x: snap(x), y: snap(y) }), group)
    },
    // The first port starts a line, the second ends it. An empty spot leaves it loose.
    join(end) {
      if (!from.value) return void (from.value = end)
      if (end.item && end.item === from.value.item) return void (from.value = null)
      const numbers = layout.value.connections.map((c) => +c.id.replace(/\D/g, '') || 0)
      const id = `C${String(Math.max(0, ...numbers) + 1).padStart(2, '0')}`
      change((l) => l.connections.push({ id, kind: tool.value ?? 'pipe', from: from.value, to: end }))
      from.value = null
      tool.value = null
      picked.value = { connection: id }
    },
    remove() {
      const { item: i, connection: c } = picked.value ?? {}
      if (i) change((l) => ((l.items = l.items.filter((x) => x.id !== i)), (l.connections = l.connections.filter((x) => x.from.item !== i && x.to.item !== i))))
      if (c) change((l) => (l.connections = l.connections.filter((x) => x.id !== c)))
      picked.value = null
    },
    fromFlow() {
      const { plant } = layout.value
      const devices = devicesOfPlant(plant)
      const made = generateLayout(flowOfPlant(plant), { symbols, symbolOf: (a) => devices[a]?.symbol })
      change((l) => Object.assign(l, { canvas: made.canvas, items: made.items.map((i) => copy(itemOf(toAsset(i), devices[i.id]))), connections: made.connections }))
      picked.value = null
    },
    // The drawing's JSON as it is saved: assets and connections.
    read: () => toLayout(layout.value),
    replace(json) {
      const { items, connections } = resolve(json, devicesOfPlant(layout.value.plant))
      change((l) => Object.assign(l, { canvas: json.canvas, items: copy(items), connections: copy(connections) }))
      picked.value = null
    },
    merge() {
      const { layout: merged } = mergeLayouts(base.value, theirs.value, layout.value)
      layout.value = { ...merged, version: theirs.value.version + 1, status: 'Draft' }
      base.value = theirs.value
      theirs.value = null
    },
    keepMine() {
      layout.value = { ...layout.value, version: theirs.value.version + 1 }
      base.value = theirs.value
      theirs.value = null
    },
    publish(by) {
      publishLayout(layout.value, by)
    },
    discard() {
      layout.value = { ...copy(base.value), version: base.value.version + 1, status: 'Draft' }
      done.value = []
      undone.value = []
      picked.value = null
    },
  })
  return editor
}
