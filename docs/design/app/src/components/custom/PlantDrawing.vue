<script setup>
import { computed, useId } from 'vue'
import { evaluate } from '@/hmi/engine'
import { portAt } from '@/hmi/geometry'
import { drawSymbol, flows, kinds, markers, states, tones } from '@/hmi/looks'

// CUSTOM: frappe-ui has no process diagram. This is the only renderer: it takes a
// drawing of the Plant's JSON field `layout` with its devices, the symbol library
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
  // The ids of the items one kiosk manages: the rest is drawn faint.
  marked: { type: Array, default: null },
})
const faint = (...ids) => props.marked && !ids.every((id) => props.marked.includes(id)) ? 0.22 : null
const emit = defineEmits(['item', 'connection', 'port'])
const uid = useId()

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
  shown.value.connections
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
const step = 13
function textsOf(item, now) {
  const { x, y, w, h } = item
  const at = item.label?.at ?? 'bottom'
  const own = Object.fromEntries((symbolOf(item).slots ?? []).map((s) => [s.slot, s]))
  const loose = now.figures.filter((f) => !f.slot)
  const stack = [...(item.label?.text ? [{ text: item.label.text, tone: 'plain' }] : []), ...loose]
  const set = {
    bottom: { x: x + w / 2, y: y + h + 9, anchor: 'middle' },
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
const box = computed(() => props.layout.items.find((i) => i.id === props.selected))

const chosen = computed(() => shown.value.connections.find((c) => c.id === props.line && c.d))
const loose = computed(() => props.layout.connections.flatMap((c) => [c.from, c.to].filter((e) => !e.item).map((e) => ({ ...e, id: c.id }))))

// The key names only the states this drawing shows now.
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
        :class="bare ? '' : 'min-w-[720px]'"
        :viewBox="`0 0 ${layout.canvas.width} ${layout.canvas.height}`"
        :role="bare ? null : 'img'"
        :aria-label="bare ? null : `${layout.title}. ${layout.description}`"
        fill="none"
        font-size="11.5"
      >
        <slot name="under" />
        <g stroke-linejoin="round">
          <path v-for="l in thin" :key="l.id" :d="l.d" :opacity="faint(l.from.item, l.to.item)" :stroke="l.look.edge" stroke-width="1.2" stroke-dasharray="3 2.5" pointer-events="none" />
          <path v-for="l in thin" :key="`${l.id} hit`" :d="l.d" stroke="transparent" stroke-width="10" pointer-events="stroke" @pointerdown="emit('connection', l.id, $event)" />
          <g v-for="run in runs" :key="run.id" :opacity="marked && 0.22">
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
              @pointerdown="emit('connection', l.id, $event)"
            />
            <template v-for="l in run.lines" :key="l.id">
              <path v-if="l.look.bore" :d="l.d" :stroke="l.look.bore" :stroke-width="l.kind.bore" pointer-events="none" />
            </template>
            <template v-for="l in run.lines" :key="l.id">
              <path v-if="l.look.arrows" :d="l.d" :stroke="tones.strong" stroke-width="1.4" stroke-dasharray="4 9" :class="!still && 'flow'" pointer-events="none" />
              <path v-if="l.look.arrows" :d="l.arrows" :fill="tones.strong" pointer-events="none" />
              <path v-if="l.look.bars" :d="l.bars" :stroke="l.look.edge" stroke-width="2.4" pointer-events="none" />
            </template>
          </g>
        </g>
        <g v-for="{ item, at, svg, now } in items" :key="item.id" :data-item="item.id" :data-state="now.state" :opacity="faint(item.id)" @pointerdown="emit('item', item.id, $event)">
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
            :font-weight="t.tone === 'strong' || t.tone === 'red' || t.tone === 'amber' ? 500 : 420"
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
        <template v-if="marked">
          <rect v-for="{ item } in items.filter((i) => marked.includes(i.item.id))" :key="item.id" :x="item.x - 3" :y="item.y - 3" :width="item.w + 6" :height="item.h + 3" rx="4" stroke="var(--ink-blue-6)" stroke-width="1.5" pointer-events="none" />
        </template>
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
.drawing { display: block; width: 100%; height: auto; }
@media (prefers-reduced-motion: no-preference) {
  .drawing .flow, .drawing :deep(.flow) { animation: flow 1.2s linear infinite; }
  .drawing :deep(.spin) { animation: spin 2.4s linear infinite; transform-box: fill-box; transform-origin: center; }
  .drawing :deep(.shake) { animation: shake 0.3s linear infinite alternate; }
}
@keyframes flow { to { stroke-dashoffset: -26; } }
@keyframes spin { to { transform: rotate(1turn); } }
@keyframes shake { from { transform: translateX(-0.6px); } to { transform: translateX(0.6px); } }
</style>
