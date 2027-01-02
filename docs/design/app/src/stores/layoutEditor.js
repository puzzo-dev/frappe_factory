// One drawing being edited: an area's, or the whole plant's, where every area
// stands with its own drawing in it. Every change goes through `change`, which
// keeps the JSON before it for undo; the drawing, the panels and the checks only
// read. Both kinds save into the same drafts: see data/layouts.js.
import { computed, reactive, ref, watch } from 'vue'
import { areaOfDevice, devicesOfPlant, flowOfPlant, layoutsOf, symbols, tagsOfPlant } from '@/data/hmi'
import { discardDraft, openDraft, publishLayout, saveDraft, toPublish } from '@/data/layouts'
import { moveFrame, split } from '@/hmi/areas'
import { itemOf, resolve, toAsset, toLayout } from '@/hmi/assets'
import { diffLayouts, mergeLayouts } from '@/hmi/diff'
import { generateLayout } from '@/hmi/generate'
import { compareWithFlow, validateLayout } from '@/hmi/validate'
import { inState } from '@/sample/layouts'
import { preview } from '@/sample/preview'

const copy = (o) => JSON.parse(JSON.stringify(o))

export function useLayoutEditor(plant, area = null) {
  const start = openDraft(plant, area)
  const layout = ref(start.draft)
  const base = ref(start.base)
  const theirs = ref(start.theirs)
  const undone = ref([])
  const done = ref([])
  const picked = ref(null) // { item }, { connection } or { area }
  // Joining two ports: the kind picked in the palette, then the first port.
  const tool = ref(null)
  const from = ref(null)
  let last = null
  const reopen = () => {
    const o = openDraft(plant, area)
    layout.value = o.draft
    base.value = o.base
    theirs.value = o.theirs
    done.value = undone.value = []
    picked.value = tool.value = from.value = null
  }
  watch(() => preview.state, reopen)
  // In the app this waits half a second after the last change.
  const keep = () => !inState() && saveDraft(layout.value)

  // `group` keeps one drag, or typing in one field, as a single step back.
  function change(edit, group = null) {
    if (!group || group !== last) done.value = [...done.value.slice(-49), copy(layout.value)]
    last = group
    undone.value = []
    edit(layout.value)
    keep()
  }
  const step = (back, forth) => {
    if (!back.value.length) return
    forth.value = [...forth.value, copy(layout.value)]
    layout.value = back.value.at(-1)
    back.value = back.value.slice(0, -1)
    last = null
    if (!item.value && !connection.value && !frame.value) picked.value = null
    keep()
  }

  const tags = computed(() => tagsOfPlant(plant))
  const item = computed(() => layout.value.items.find((i) => i.id === picked.value?.item) ?? null)
  const connection = computed(() => layout.value.connections.find((c) => c.id === picked.value?.connection) ?? null)
  const frame = computed(() => layout.value.frames?.find((f) => f.area === picked.value?.area) ?? null)
  const problems = computed(() => {
    const flow = flowOfPlant(plant)
    return [...validateLayout(layout.value, { symbols, tags: tags.value }), ...(flow && layout.value.items.length ? compareWithFlow(layout.value, flow, area ? layoutsOf(plant).filter((l) => l.area !== area) : []) : [])]
  })
  const errors = computed(() => problems.value.filter((p) => p.level === 'error'))
  const changes = computed(() => diffLayouts(base.value, layout.value))

  const snap = (v) => Math.round(v / layout.value.canvas.grid) * layout.value.canvas.grid
  // On the whole plant an asset stays inside its own area.
  const inside = (l, i, x, y) => {
    const f = l.frames?.find((r) => r.area === i.area)
    const within = (v, low, high) => Math.max(low, Math.min(v, Math.max(low, high)))
    return f ? { x: within(x, f.x, f.x + f.w - i.w), y: within(y, f.y, f.y + f.h - i.h) } : { x, y }
  }
  const frameAt = (x, y) => layout.value.frames?.find((f) => x >= f.x && x <= f.x + f.w && y >= f.y && y <= f.y + f.h)

  const editor = reactive({
    layout, base, theirs, picked, tool, from, tags, item, connection, frame, problems, errors, changes,
    whole: !area,
    canUndo: computed(() => done.value.length > 0),
    canRedo: computed(() => undone.value.length > 0),
    // The drawings that go out with this one, each with its own next version.
    publishes: computed(() => toPublish(layout.value)),
    change,
    undo: () => step(done, undone),
    redo: () => step(undone, done),
    pick: (what) => (picked.value = what),

    // Puts a device of the plant on the drawing. Its icon and its tags come along,
    // because they are the device's own. It goes into its own area; one that has no
    // area yet gets the one it is put in.
    place(code, x, y) {
      if (layout.value.items.some((i) => i.id === code)) return void (picked.value = { item: code })
      const device = devicesOfPlant(plant)[code]
      const symbol = symbols[device.symbol]
      const w = symbol.width > 48 ? symbol.width : 60
      const h = (w * symbol.height) / symbol.width
      const own = area ?? layout.value.frames.find((f) => f.area === areaOfDevice(plant, code))?.area ?? (frameAt(x, y) ?? layout.value.frames[0])?.area
      if (!own) return
      change((l) => {
        const f = l.frames?.find((r) => r.area === own)
        const [cx, cy] = f && frameAt(x, y)?.area !== own ? [f.x + f.w / 2, f.y + f.h / 2] : [x, y]
        const made = { ...itemOf({ device: code, x: 0, y: 0, w, h, label: { at: 'bottom' } }, device), ...(f && { area: own }) }
        l.items.push(copy({ ...made, ...inside(l, made, snap(cx - w / 2), snap(cy - h / 2)) }))
      })
      picked.value = { item: code }
    },
    // Another device takes this place, and the lines stay joined.
    swap(code) {
      const old = item.value
      change((l) => {
        l.items = l.items.map((i) => (i.id === old.id ? copy({ ...itemOf({ ...toAsset(old), device: code }, devicesOfPlant(plant)[code]), ...(old.area && { area: old.area }) }) : i))
        for (const c of l.connections) {
          for (const e of [c.from, c.to]) if (e.item === old.id) e.item = code
          if (c.state?.follows) c.state.follows = c.state.follows.map((f) => (f === old.id ? code : f))
          if (c.state?.blocked_by === old.id) c.state.blocked_by = code
        }
      })
      picked.value = { item: code }
    },
    move(id, x, y, group) {
      change((l) => {
        const i = l.items.find((r) => r.id === id)
        Object.assign(i, inside(l, i, snap(x), snap(y)))
      }, group)
    },
    // To another area, on the whole plant: its connections stay joined.
    toArea(id, code) {
      change((l) => {
        const i = l.items.find((r) => r.id === id)
        const f = l.frames.find((r) => r.area === code)
        Object.assign(i, { area: code, x: snap(f.x + f.w / 2 - i.w / 2), y: snap(f.y + f.h / 2 - i.h / 2) })
      })
    },
    moveArea(code, x, y, group) {
      change((l) => moveFrame(l, code, Math.max(0, snap(x)), Math.max(0, snap(y))), group)
    },
    // The first port starts a line, the second ends it. An empty spot leaves it loose.
    join(end) {
      if (!from.value) return void (from.value = end)
      if (end.item && end.item === from.value.item) return void (from.value = null)
      const numbers = layout.value.connections.map((c) => +c.id.split('/').at(-1).replace(/\D/g, '') || 0)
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
    // For one area: the part of the process flow that is inside it, and then its
    // other devices in rows.
    fromFlow() {
      const devices = devicesOfPlant(plant)
      const mine = Object.values(devices).filter((d) => d.area === area || layout.value.items.some((i) => i.id === d.device_code))
      const codes = new Set(mine.map((d) => d.device_code))
      const flow = flowOfPlant(plant)
      const links = (flow?.links ?? []).filter((l) => codes.has(l.from_asset) && codes.has(l.to_asset))
      const made = links.length ? generateLayout({ ...flow, links }, { symbols, symbolOf: (a) => devices[a]?.symbol }) : { canvas: { width: 900, height: 40, grid: 10 }, items: [], connections: [] }
      const rest = mine.filter((d) => !made.items.some((i) => i.id === d.device_code) && !d.part_of)
      const top = made.canvas.height
      const rows = rest.map((d, i) => ({ device: d.device_code, x: 40 + (i % 8) * 106, y: top + Math.floor(i / 8) * 120, w: 60, h: Math.round((60 * symbols[d.symbol].height) / symbols[d.symbol].width), label: { at: 'bottom' } }))
      change((l) => Object.assign(l, {
        canvas: { ...made.canvas, height: Math.max(200, top + Math.ceil(rest.length / 8) * 120) },
        items: [...made.items.map(toAsset), ...rows].map((a) => copy(itemOf(a, devices[a.device]))), connections: made.connections,
      }))
      picked.value = null
    },
    // The JSON as it is saved: the area's own field, or the plant's.
    read: () => (area ? toLayout(layout.value) : split(layout.value).plant),
    replace(json) {
      const { items, connections } = resolve(json, devicesOfPlant(plant))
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
      reopen()
    },
    discard() {
      discardDraft(layout.value)
      reopen()
    },
    reopen,
  })
  return editor
}
