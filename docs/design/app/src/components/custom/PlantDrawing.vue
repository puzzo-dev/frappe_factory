<script setup>
import { computed, useId } from 'vue'
import { header } from '@/hmi/areas'
import { evaluate } from '@/hmi/engine'
import { portAt } from '@/hmi/geometry'
import { drawSymbol, flows, kinds, markers, states, tones } from '@/hmi/looks'

// CUSTOM: frappe-ui has no process diagram. This is the only renderer: it takes the
// drawing of an area, or of the whole plant, with its devices, the symbol library
// and the tag values of this moment, and draws them. No plant has a drawing of its own.
const props = defineProps({
  layout: { type: Object, required: true },
  symbols: { type: Object, required: true },
  tags: { type: Object, required: true },
  live: { type: Object, required: true },
  // The layout editor shows ports and what is selected, and hides the key and the frame.
  ports: Boolean,
  selected: { type: String, default: null },
  line: { type: String, default: null },
  alarms: { type: Boolean, default: true },
  bare: Boolean,
  still: Boolean,
  // Areas picked on the whole plant: the others are drawn faint.
  marked: { type: Array, default: null },
  // Assets open something when they are pressed.
  opens: Boolean,
})
const areaAt = computed(() => Object.fromEntries(props.layout.items.map((i) => [i.id, i.area])))
const faint = (...ids) => (props.marked && !ids.some((id) => props.marked.includes(areaAt.value[id])) ? 0.22 : null)
const emit = defineEmits(['item', 'connection', 'port', 'area', 'open'])
const uid = useId()
// The marks that move along a running line.
const flowing = 'var(--ink-gray-5)'

const shown = computed(() => evaluate(props.layout, props))
const symbolOf = (item) => props.symbols[item.symbol]

const place = (item) => {
  const { width, height } = symbolOf(item)
  const turn = item.rotation ? `rotate(${item.rotation} ${item.x + item.w / 2} ${item.y + item.h / 2}) ` : ''
  const sx = item.w / width
  return `${turn}translate(${item.flip ? item.x + item.w : item.x} ${item.y}) scale(${item.flip ? -sx : sx} ${item.h / height})`
}
const items = computed(() =>
  props.layout.items
    .filter((item) => symbolOf(item))
    .map((item) => {
      const now = shown.value.items[item.id]
      return { item, now, at: place(item), svg: drawSymbol(symbolOf(item), { ...now, fill: item.contents, id: `${uid}-${item.id}`, still: props.still }), texts: textsOf(item, now) }
    }),
)

// Lines that share an end are one run: they are drawn in layers together, so a
// branch joins its header. Where two runs cross, the later one passes over.
const rank = { off: 0, nodata: 1, blocked: 2, running: 3 }
const lines = computed(() =>
  [...shown.value.connections, ...shown.value.exits]
    .filter((c) => c.points)
    .map((c) => ({ ...c, kind: kinds[c.kind], look: flows[c.flow] }))
    .sort((a, b) => rank[a.flow] - rank[b.flow]),
)
const thin = computed(() => lines.value.filter((l) => l.kind.thin))
const runs = computed(() => {
  const found = []
  for (const l of lines.value.filter((l) => !l.kind.thin)) {
    const ends = [`${l.from.item}.${l.from.port}`, `${l.to.item}.${l.to.port}`]
    const same = found.filter((r) => ends.some((e) => r.ends.has(e)))
    const run = { ends: new Set([...ends, ...same.flatMap((r) => [...r.ends])]), lines: [...same.flatMap((r) => r.lines), l] }
    found.splice(0, found.length, ...found.filter((r) => !same.includes(r)), run)
  }
  return found.map((r) => ({ id: r.lines.map((l) => l.id).join(), lines: r.lines.sort((a, b) => rank[a.flow] - rank[b.flow]) }))
})

// Words: a label with its figures under it, and figures at a place of their own.
// Bigger on the whole plant, which is drawn smaller.
const size = computed(() => (props.layout.frames ? 17.5 : props.layout.canvas.width < 700 ? 10.5 : 13))
function textsOf(item, now) {
  const step = size.value + 1.5
  const { x, y, w, h } = item
  const at = item.label?.at ?? 'bottom'
  const own = Object.fromEntries((symbolOf(item).slots ?? []).map((s) => [s.slot, s]))
  const loose = now.figures.filter((f) => !f.slot)
  const stack = [...(item.label?.text ? [{ text: item.label.text, tone: 'plain' }] : []), ...loose]
  const set = {
    bottom: { x: x + w / 2, y: y + h + size.value * 0.72, anchor: 'middle' },
    top: { x: x + w / 2, y: y - 4 - (stack.length - 1) * step, anchor: 'middle' },
    right: { x: x + w + 4, y: y + h / 2 + 4 - ((stack.length + now.figures.filter((f) => f.slot === 'right').length - 1) * step) / 2, anchor: 'start' },
    left: { x: x - 4, y: y + h / 2 + 4 - ((stack.length - 1) * step) / 2, anchor: 'end' },
  }
  const { dx = 0, dy = 0 } = item.label ?? {}
  const words = stack.map((t, i) => ({ ...t, ...set[at], x: set[at].x + dx, y: set[at].y + dy + i * step }))
  for (const f of now.figures.filter((f) => f.slot)) {
    const spot = own[f.slot]
    if (spot) words.push({ ...f, x: x + (spot.x / symbolOf(item).width) * w, y: y + (spot.y / symbolOf(item).height) * h, anchor: spot.anchor })
    else if (f.slot === 'center') words.push({ ...f, x: x + w / 2, y: y + h / 2 + 4, anchor: 'middle', halo: true })
    else if (f.slot === 'right') words.push({ ...f, ...set.right, y: at === 'right' ? set.right.y + stack.length * step : y + h / 2 + 4 })
  }
  return words
}
const markerAt = (item) => {
  const spot = symbolOf(item).bindings.find((b) => b.property === 'Alarm')?.at ?? [symbolOf(item).width, 0]
  return `translate(${item.x + (spot[0] / symbolOf(item).width) * item.w} ${item.y + (spot[1] / symbolOf(item).height) * item.h})`
}
const portsOf = (item) => symbolOf(item).ports.map((p) => ({ ...p, ...portAt(item, symbolOf(item), p.port_id) }))
// The name of the other area, once where the lines to it cross the edge. It
// stands clear of the machines: above one that is near, and on the free side of
// a line that comes in from the top or the bottom.
const edges = computed(() => {
  const named = new Set()
  const taken = []
  const wide = (text) => text.length * size.value * 0.56
  const spots = (e, text) => {
    const { x, y, side } = e.edge
    if (side === 'top' || side === 'bottom') return [{ x: x + 9, anchor: 'start' }, { x: x - 9, anchor: 'end' }].map((s) => ({ ...s, y: side === 'top' ? size.value : y - 5 }))
    const at = side === 'left' ? { x: 4, y: y - 12, anchor: 'start' } : { x: x - 4, y: y - 20, anchor: 'end' }
    const near = props.layout.items.filter((i) => over(i, spanOf(at, text)) && i.y < at.y && i.y + i.h > at.y - size.value)
    return [near.length ? { ...at, y: Math.max(size.value, Math.min(...near.map((i) => i.y)) - 6) } : at]
  }
  const spanOf = (s, text) => (s.anchor === 'start' ? [s.x, s.x + wide(text)] : [s.x - wide(text), s.x])
  const over = (i, [from, to]) => i.x < to && i.x + i.w > from
  const crossings = shown.value.exits.filter((e) => e.edge)
  return crossings.flatMap((e) => {
    const { side, x } = e.edge
    const key = `${e.area} ${side}`
    if (named.has(key)) return []
    named.add(key)
    const text = `${e.out ? 'To' : 'From'} ${e.title}`
    const free = (s) => {
      const [from, to] = spanOf(s, text)
      return from >= 0 && to <= props.layout.canvas.width && !taken.some((r) => r.side === side && r.from < to && r.to > from) && !crossings.some((c) => c.edge.side === side && c.edge.x !== x && c.edge.x > from && c.edge.x < to)
    }
    const all = spots(e, text)
    const at = side === 'top' || side === 'bottom' ? (all.find(free) ?? all[0]) : all[0]
    const [from, to] = spanOf(at, text)
    taken.push({ side, from, to })
    return [{ key, ...at, text }]
  })
})
const box = computed(() => props.layout.items.find((i) => i.id === props.selected))

const chosen = computed(() => shown.value.connections.find((c) => c.id === props.line && c.d))
const loose = computed(() => props.layout.connections.flatMap((c) => [c.from, c.to].filter((e) => !e.item).map((e) => ({ ...e, id: c.id }))))

// The key names only the states this drawing shows now.
const least = computed(() => `${Math.min(720, Math.round(props.layout.canvas.width * 0.7)) + (props.layout.frames ? 60 : 0)}px`)
const key = computed(() => {
  const seen = new Set(Object.values(shown.value.items).map((i) => i.state))
  return ['running', 'stopped', 'fault', 'stale', 'offline', 'unmeasured'].filter((s) => seen.has(s)).map((s) => states[s])
})
const flowKey = computed(() => ['running', 'off', 'blocked', 'nodata'].filter((f) => lines.value.some((l) => !l.kind.thin && l.flow === f)).map((f) => flows[f]))
</script>

<template>
  <div :class="!bare && 'overflow-hidden rounded-4 border border-outline-gray-1'">
    <div :class="!bare && 'overflow-x-auto p-4'">
      <svg
        class="drawing"
        :class="[!bare && 'fits', opens && 'opens']"
        :style="bare ? null : { minWidth: least, maxWidth: `${layout.canvas.width * 1.75}px` }"
        :viewBox="`0 0 ${layout.canvas.width} ${layout.canvas.height}`"
        :role="bare ? null : 'img'"
        :aria-label="bare ? null : `${layout.title}. ${layout.description}`"
        fill="none"
        :font-size="size"
      >
        <slot name="under" />
        <g v-for="f in layout.frames ?? []" :key="f.area" :data-area="f.area" :opacity="marked && !marked.includes(f.area) ? 0.4 : null">
          <rect :x="f.x" :y="f.y - header" :width="f.w" :height="f.h + header" rx="6" stroke="var(--outline-gray-2)" stroke-width="1.2" :class="ports || 'area-frame'" pointer-events="none" />
          <g :class="opens || ports ? 'cursor-pointer' : ''" :tabindex="opens ? 0 : null" :role="opens ? 'button' : null" :aria-label="opens ? `Open ${f.title}` : null" @pointerdown="emit('area', f.area, $event)" @click="opens && emit('open', { area: f.area })" @keydown.enter="opens && emit('open', { area: f.area })">
            <rect :x="f.x" :y="f.y - header" :width="f.w" :height="header" fill="transparent" />
            <text :x="f.x + 12" :y="f.y - 8" font-size="18" font-weight="600" fill="var(--ink-gray-8)" stroke="var(--surface-base)" stroke-width="4" paint-order="stroke">{{ f.title }}</text>
          </g>
          <text v-if="!layout.items.some((i) => i.area === f.area)" :x="f.x + f.w / 2" :y="f.y + f.h / 2" text-anchor="middle" fill="var(--ink-gray-5)" font-size="12">Nothing is drawn here yet</text>
        </g>
        <g stroke-linejoin="round">
          <path v-for="l in thin" :key="l.id" :d="l.d" :opacity="faint(l.from.item, l.to.item)" :stroke="l.look.edge" stroke-width="1.2" stroke-dasharray="3 2.5" pointer-events="none" />
          <path v-for="l in thin" :key="`${l.id} hit`" :d="l.d" stroke="transparent" stroke-width="10" pointer-events="stroke" @pointerdown="emit('connection', l.id, $event)" />
          <g v-for="run in runs" :key="run.id" :opacity="faint(...run.lines.flatMap((l) => [l.from.item, l.to.item]))">
            <path v-for="l in run.lines" :key="l.id" :d="l.d" stroke="var(--surface-base)" :stroke-width="l.kind.case + 5" stroke-linecap="butt" pointer-events="none" />
            <path
              v-for="l in run.lines"
              :key="l.id"
              :d="l.d"
              :data-line="l.id"
              :data-flow="l.flow"
              :stroke="l.look.edge"
              :stroke-width="l.look.dotted ? 2.2 : l.kind.case"
              :stroke-dasharray="l.look.dotted ? '0.1 5' : null"
              :stroke-linecap="l.look.dotted ? 'round' : null"
              @pointerdown="!l.edge && l.area == null && emit('connection', l.id, $event)"
            />
            <template v-for="l in run.lines" :key="l.id">
              <path v-if="l.look.bore" :d="l.d" :stroke="l.look.bore" :stroke-width="l.kind.bore" pointer-events="none" />
            </template>
            <template v-for="l in run.lines" :key="l.id">
              <path v-if="l.look.arrows" :d="l.d" :stroke="flowing" stroke-width="1.8" stroke-dasharray="6 12" :class="!still && 'flow'" pointer-events="none" />
              <path v-if="l.look.arrows" :d="l.arrows" :fill="tones.strong" pointer-events="none" />
              <path v-if="l.look.bars" :d="l.bars" :stroke="l.look.edge" stroke-width="2.4" pointer-events="none" />
            </template>
          </g>
        </g>
        <text v-for="e in edges" :key="e.key" :x="e.x" :y="e.y" :text-anchor="e.anchor" font-weight="500" fill="var(--ink-gray-7)" stroke="var(--surface-base)" stroke-width="3" paint-order="stroke" pointer-events="none">{{ e.text }}</text>
        <g v-for="{ item, at, svg, now } in items" :key="item.id" :data-item="item.id" :data-state="now.state" :opacity="faint(item.id)" @pointerdown="emit('item', item.id, $event)" @click="opens && emit('open', { item: item.id })">
          <title v-if="opens">{{ item.id }}</title>
          <rect v-if="opens" :x="item.x" :y="item.y" :width="item.w" :height="item.h" fill="transparent" />
          <rect v-if="item.missing" :x="item.x" :y="item.y" :width="item.w" :height="item.h" rx="4" stroke="var(--ink-gray-4)" stroke-width="1.2" stroke-dasharray="4 3" />
          <g v-else :transform="at" fill="none" v-html="svg" />
        </g>
        <g v-for="{ item, now, texts } in items" :key="item.id" :opacity="faint(item.id)" pointer-events="none">
          <text
            v-for="(t, i) in texts"
            :key="i"
            :x="t.x"
            :y="t.y"
            :text-anchor="t.anchor"
            :fill="tones[t.tone]"
            :font-weight="['strong', 'red', 'amber'].includes(t.tone) ? 600 : 420"
            stroke="var(--surface-base)"
            stroke-width="3"
            stroke-linejoin="round"
            paint-order="stroke"
          >{{ t.text }}</text>
          <g v-if="now.alarm && alarms" :transform="markerAt(item)">
            <rect x="-7" y="-7" width="14" height="14" rx="3" :fill="markers[now.alarm]" stroke="var(--surface-base)" stroke-width="1.5" />
            <text y="3.8" text-anchor="middle" fill="var(--surface-base)" font-size="10.5" font-weight="600">{{ now.alarm }}</text>
          </g>
        </g>
        <template v-if="ports">
          <g v-for="{ item } in items" :key="item.id">
            <circle v-for="p in portsOf(item)" :key="p.port_id" :cx="p.x" :cy="p.y" r="3.2" fill="var(--surface-base)" stroke="var(--ink-blue-6)" stroke-width="1.4" @pointerdown.stop="emit('port', item.id, p.port_id, $event)" />
          </g>
        </template>
        <path v-if="chosen" :d="chosen.d" stroke="var(--ink-blue-6)" stroke-width="2" pointer-events="none" />
        <template v-for="c in loose" :key="c.id">
          <circle :cx="c.x" :cy="c.y" r="6" fill="var(--surface-red-2)" stroke="var(--ink-red-7)" stroke-width="1.5" pointer-events="none" />
        </template>
        <rect v-for="f in (layout.frames ?? []).filter((r) => marked?.includes(r.area) || (ports && r.area === selected))" :key="`${f.area} on`" :x="f.x" :y="f.y - header" :width="f.w" :height="f.h + header" rx="6" stroke="var(--ink-blue-6)" stroke-width="1.5" pointer-events="none" />
        <rect v-if="box" :x="box.x - 3" :y="box.y - 3" :width="box.w + 6" :height="box.h + 6" rx="4" stroke="var(--ink-blue-6)" stroke-width="1.5" pointer-events="none" />
        <slot name="over" :shown="shown" />
      </svg>
    </div>
    <div v-if="!bare" class="flex flex-wrap gap-x-4 gap-y-2 border-t border-outline-gray-1 px-4 py-2.5 text-sm text-ink-gray-5">
      <span v-for="s in key" :key="s.label" class="flex items-center gap-1.5">
        <svg viewBox="0 0 12 12" class="size-3" aria-hidden="true"><circle cx="6" cy="6" r="4.5" :fill="s.body" :stroke="s.edge" stroke-width="1.5" :stroke-dasharray="s.dash ? '2 1.5' : null" /></svg>{{ s.label }}
      </span>
      <span v-for="f in flowKey" :key="f.label" class="flex items-center gap-1.5">
        <svg viewBox="0 0 22 12" class="h-3 w-[22px]" fill="none" aria-hidden="true">
          <path d="M0 6 H22" :stroke="f.edge" :stroke-width="f.dotted ? 2 : 5" :stroke-dasharray="f.dotted ? '0.1 4' : null" :stroke-linecap="f.dotted ? 'round' : null" />
          <path v-if="f.bore" d="M0 6 H22" :stroke="f.bore" stroke-width="2.6" />
          <path v-if="f.arrows" d="M14 6 L8.5 9 L8.5 3 Z" :fill="tones.strong" />
          <path v-if="f.bars" d="M9 1.5 V10.5 M13 1.5 V10.5" :stroke="f.edge" stroke-width="2" />
        </svg>{{ f.arrows ? 'Line running' : f.bars ? 'Line blocked' : f.dotted ? 'No data' : 'Line off' }}
      </span>
    </div>
  </div>
</template>

<style scoped>
.drawing { display: block; width: 100%; height: auto; margin-inline: auto; }
/* It fills the width, and stops before it is taller than the window. */
.drawing.fits { max-height: max(20rem, calc(100dvh - 15rem)); }
.drawing.opens [data-item] { cursor: pointer; }
@media (prefers-reduced-motion: no-preference) {
  .drawing .flow, .drawing :deep(.flow) { animation: flow 1.6s linear infinite; }
  .drawing :deep(.spin) { animation: spin 2.4s linear infinite; transform-box: fill-box; transform-origin: center; }
  .drawing :deep(.shake) { animation: shake 0.3s linear infinite alternate; }
}
@keyframes flow { to { stroke-dashoffset: -36; } }
@keyframes spin { to { transform: rotate(1turn); } }
@keyframes shake { from { transform: translateX(-0.6px); } to { transform: translateX(0.6px); } }
</style>
