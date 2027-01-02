<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import PlantDrawing from './PlantDrawing.vue'
import { kinds } from '@/hmi/looks'
import { portAt } from '@/hmi/geometry'

// CUSTOM: the drawing surface of the layout editor. It shows the same drawing as
// the plant page and adds the grid, ports, dragging and joining.
const props = defineProps({
  editor: { type: Object, required: true },
  symbols: { type: Object, required: true },
  live: { type: Object, required: true },
  zoom: { type: Number, default: 1 },
  readonly: Boolean,
})
const svg = () => root.value?.querySelector('svg.drawing')
const root = ref(null)
const pointer = ref(null)
const drag = ref(null)

const at = (e) => {
  const box = svg().getBoundingClientRect()
  const k = props.editor.layout.canvas.width / box.width
  return { x: (e.clientX - box.left) * k, y: (e.clientY - box.top) * k }
}
const down = (id, e) => {
  if (props.readonly) return
  e.stopPropagation()
  if (props.editor.tool || props.editor.from) return
  props.editor.pick({ item: id })
  const item = props.editor.item
  const p = at(e)
  drag.value = { id, dx: p.x - item.x, dy: p.y - item.y, group: `${id} ${Date.now()}` }
}
const frame = (code, e) => {
  if (props.readonly) return
  e.stopPropagation()
  if (props.editor.tool || props.editor.from) return
  props.editor.pick({ area: code })
  const p = at(e)
  drag.value = { area: code, dx: p.x - props.editor.frame.x, dy: p.y - props.editor.frame.y, group: `${code} ${Date.now()}` }
}
const line = (id, e) => {
  if (props.readonly) return
  e.stopPropagation()
  props.editor.pick({ connection: id })
}
const port = (item, port_id) => !props.readonly && props.editor.join({ item, port: port_id })
const move = (e) => {
  if (props.readonly) return
  const p = at(e)
  if (props.editor.from) pointer.value = p
  if (drag.value?.area) props.editor.moveArea(drag.value.area, p.x - drag.value.dx, p.y - drag.value.dy, drag.value.group)
  else if (drag.value) props.editor.move(drag.value.id, p.x - drag.value.dx, p.y - drag.value.dy, drag.value.group)
}
const up = () => (drag.value = null)
const empty = (e) => {
  if (props.readonly) return
  if (props.editor.from) {
    const p = at(e)
    props.editor.join({ x: Math.round(p.x), y: Math.round(p.y) })
  } else props.editor.pick(null)
}
const drop = (e) => {
  const code = e.dataTransfer.getData('device')
  if (!code) return
  const p = at(e)
  props.editor.place(code, p.x, p.y)
}
const nudge = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
const key = (e) => {
  const item = props.editor.item
  if (props.readonly) return
  if (e.key === 'Escape') (props.editor.from = null), (props.editor.tool = null)
  else if (e.key === 'Delete' || e.key === 'Backspace') props.editor.remove()
  else if (nudge[e.key] && item) {
    const g = props.editor.layout.canvas.grid
    props.editor.move(item.id, item.x + nudge[e.key][0] * g, item.y + nudge[e.key][1] * g, `nudge ${item.id}`)
  } else if (nudge[e.key] && props.editor.frame) {
    const { frame: f, layout } = props.editor
    props.editor.moveArea(f.area, f.x + nudge[e.key][0] * layout.canvas.grid, f.y + nudge[e.key][1] * layout.canvas.grid, `nudge ${f.area}`)
  } else return
  e.preventDefault()
}
const start = () => {
  const { from, layout } = props.editor
  const item = layout.items.find((i) => i.id === from?.item)
  return item ? portAt(item, props.symbols[item.symbol], from.port) : from
}
watch(() => props.editor.from, (f) => (pointer.value = f ? start() : null))
onMounted(() => window.addEventListener('pointerup', up))
onBeforeUnmount(() => window.removeEventListener('pointerup', up))
</script>

<template>
  <div
    ref="root"
    class="mx-auto outline-none"
    :style="{ width: `${editor.layout.canvas.width * zoom}px` }"
    :class="editor.tool || editor.from ? 'cursor-crosshair' : ''"
    tabindex="0"
    role="application"
    :aria-label="`${editor.layout.title}, drawing. Pick an asset to change it, arrow keys move it.`"
    @pointerdown="empty"
    @pointermove="move"
    @keydown="key"
    @dragover.prevent
    @drop.prevent="drop"
  >
    <PlantDrawing
      bare
      :still="!readonly"
      :layout="editor.layout"
      :symbols="symbols"
      :tags="editor.tags"
      :live="live"
      :ports="!readonly"
      :selected="readonly ? null : editor.item?.id ?? editor.frame?.area"
      :line="readonly ? null : editor.connection?.id"
      :alarms="readonly"
      @item="down"
      @connection="line"
      @port="port"
      @area="frame"
    >
      <template #under>
        <template v-if="!readonly">
          <pattern id="layout-grid" :width="editor.layout.canvas.grid * 2" :height="editor.layout.canvas.grid * 2" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="var(--ink-gray-3)" />
          </pattern>
          <rect :width="editor.layout.canvas.width" :height="editor.layout.canvas.height" fill="url(#layout-grid)" />
        </template>
      </template>
      <template #over>
        <g v-if="editor.from && pointer" pointer-events="none">
          <path :d="`M${start().x} ${start().y} L${pointer.x} ${pointer.y}`" stroke="var(--ink-blue-6)" :stroke-width="kinds[editor.tool ?? 'pipe'].thin ? 1.5 : 3" stroke-dasharray="6 4" />
          <circle :cx="start().x" :cy="start().y" r="5" fill="var(--ink-blue-6)" />
        </g>
      </template>
    </PlantDrawing>
  </div>
</template>
