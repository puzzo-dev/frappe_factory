<script setup>
import Gantt from 'frappe-gantt'
import 'frappe-gantt.css'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { isPhone } from '@/composables/screen'
import { now } from '@/data/clock'
import { plantById } from '@/data/plants'
import { fullDate } from '@/utils/format'

// A list's records on a time line. frappe-ui has no Gantt, so this is frappe-gantt,
// Frappe's own package and the one behind the Gantt view of Desk. It draws
// everything here: bars, popup, scales, the Today button. It only gets rows and options.
const props = defineProps({
  list: { type: Object, required: true },
  rows: { type: Array, required: true },
  plant: { type: String, default: null },
  // whether this person may drag a bar to other dates
  edits: { type: Boolean, default: false },
})
const emit = defineEmits(['update'])
const router = useRouter()

const gantt = computed(() => props.list.gantt)
const status = computed(() => props.list.columns.find((c) => c.key === props.list.status))
const wall = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString()
const date = (iso) => (gantt.value.time ? iso.replace('T', ' ').slice(0, 19) : iso.slice(0, 10))
const open = (row) => props.list.route?.(row)

// Pale for the whole bar, stronger for the part that is done, in the status's colour.
const colors = (theme, whole) => ({ color: `var(--surface-${theme}-${whole ? 5 : 3})`, color_progress: `var(--surface-${theme}-5)` })
const tone = computed(() => gantt.value.color ?? status.value)
const toTask = (row) => {
  const { start, end, progress, label } = gantt.value
  const ended = [end].flat().map((key) => row[key]).find(Boolean)
  return {
    id: row.key,
    name: typeof label === 'function' ? label(row, props.plant) : row[label],
    start: date(row[start]),
    // a record that is still open runs to now
    end: date(ended || wall(now())),
    progress: progress ? row[progress] : 0,
    ...colors(tone.value?.theme[row[tone.value.key]] ?? 'gray', !progress),
    row,
  }
}

// The package takes "now" from the browser. A plant's records are in the plant's own
// time, which can be another time zone, so these two ask the app's clock.
class PlantGantt extends Gantt {
  get_closest_date() {
    const time = now()
    if (time < this.gantt_start || time > this.gantt_end) return null
    const column = this.dates.filter((d) => d <= time).pop()
    return [column, this.lowerTexts[this.dates.indexOf(column)]]
  }
  // It adds 30 columns after the last record, which can be less than a wide window.
  setup_gantt_dates(refresh) {
    super.setup_gantt_dates(refresh)
    if (!refresh) this.gantt_end = this.date_at(this.x_of(this.gantt_end) + host.value.clientWidth)
  }
  highlight_current() {
    const text = this.get_closest_date()?.[1]
    if (!text) return
    text.classList.add('current-date-highlight')
    const left = this.x_of(now())
    const { header_height } = this.config
    this.$current_highlight = this.create_el({ top: header_height, left, height: this.grid_height - header_height, classes: 'current-highlight', append_to: this.$container })
    this.$current_ball_highlight = this.create_el({ top: header_height - 6, left: left - 2.5, width: 6, height: 6, classes: 'current-ball-highlight', append_to: this.$header })
  }
}

// The package's own scales, as wide as a record's name needs.
const modes = [
  { name: 'Hour' },
  { name: 'Quarter Day', column_width: 60 },
  { name: 'Day', column_width: 144 },
  { name: 'Week' },
  { name: 'Month' },
]
const popup = ({ task, get_title, get_subtitle, get_details, add_action }) => {
  const { row } = task
  const { start, end, about, details, time } = gantt.value
  const ended = [end].flat().map((key) => row[key]).find(Boolean)
  get_title().textContent = row.name
  get_subtitle().textContent = about?.(row) ?? ''
  const day = (iso) => fullDate(time ? iso : iso.slice(0, 10))
  const lines = [row[status.value?.key], `${day(row[start])} to ${ended ? day(ended) : 'now'}`, ...(details?.(row) ?? []), ...(props.plant ? [] : [plantById[row.plant]?.name])].filter(Boolean)
  get_details().replaceChildren(...lines.flatMap((line, i) => (i ? [document.createElement('br'), line] : [line])))
  if (open(row)) add_action('Open', () => router.push(open(row)))
}

const host = ref(null)
let chart
const scale = () => (props.plant && gantt.value.plantZoom) || gantt.value.zoom
// Opens where the first rows are: the newest end at the right, with room for the popup
// beside it, or the earliest start at the left.
const showFirstRows = () => {
  const { $container: box, options, tasks } = chart
  const { clientWidth: width, clientHeight: height } = host.value
  if (!tasks.length) return
  const first = tasks.slice(0, Math.max(1, Math.floor(height / (options.bar_height + options.padding)) - 2))
  const from = Math.min(...first.map((t) => chart.x_of(t._start))) - 24
  const to = Math.max(...first.slice(0, 3).map((t) => chart.x_of(t._end))) + 220
  box.scrollLeft = Math.max(0, from, Math.min(to - width, chart.x_of(now())))
  chart.update_current_upper()
}
const make = () => {
  if (!host.value?.clientWidth) return
  if (chart) host.value.replaceChildren()
  const move = props.edits && !!gantt.value.move
  chart = new PlantGantt(host.value, props.rows.map(toTask), {
    view_modes: modes.slice(gantt.value.time ? 0 : 2).map((m) => (m.name === scale() && gantt.value.width ? { ...m, column_width: gantt.value.width } : m)),
    view_mode_select: true,
    container_height: '100%',
    // Factories work at weekends.
    holidays: null,
    popup,
    readonly: !move,
    readonly_progress: true,
    move_dependencies: false,
    on_double_click: ({ row }) => open(row) && router.push(open(row)),
    on_date_change: ({ row }, from, to) => {
      const { start, end } = gantt.value
      const day = (d) => wall(d).slice(0, gantt.value.time ? 19 : 10)
      emit('update', row, { [start]: day(from), [[end].flat().at(-1)]: day(to) })
    },
  })
  host.value.querySelector('.viewmode-select').setAttribute('aria-label', 'Scale')
  chart.change_view_mode(scale())
  showFirstRows()
}
// It measures the box it is in, so it waits until that has a size.
const sized = new ResizeObserver(() => !chart && make())
onMounted(() => sized.observe(host.value))
onBeforeUnmount(() => (sized.disconnect(), (chart = null)))
watch([() => props.list, () => props.plant], make, { flush: 'post' })
watch(() => props.rows, () => {
  if (!chart) return
  const at = chart.date_at(chart.$container.scrollLeft)
  chart.refresh(props.rows.map(toTask))
  chart.$container.scrollLeft = chart.x_of(at)
}, { deep: true, flush: 'post' })

const key = { violet: 'bg-surface-violet-5', blue: 'bg-surface-blue-5', green: 'bg-surface-green-5', amber: 'bg-surface-amber-5', red: 'bg-surface-red-5' }
const shownStates = computed(() => {
  const present = new Set(props.rows.map((r) => r[tone.value?.key]))
  return Object.entries(tone.value?.theme ?? {}).filter(([name]) => present.has(name)).map(([name, theme]) => ({ name, box: key[theme] ?? 'bg-surface-gray-5' }))
})
</script>

<template>
  <!-- On a phone the page scrolls, so the chart gets the room between the filters and the menu. -->
  <div class="flex min-h-0 flex-1 flex-col max-sm:h-[calc(100dvh-13.25rem)] max-sm:flex-none">
    <div ref="host" class="gantt-host min-h-0 flex-1 border-t border-outline-gray-1" />
    <ul v-if="!isPhone" class="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-outline-gray-1 px-5 py-2 text-sm text-ink-gray-6">
      <li v-for="s in shownStates" :key="s.name" class="flex items-center gap-1.5"><span class="size-2.5 rounded-2" :class="s.box" aria-hidden="true" />{{ s.name }}</li>
    </ul>
  </div>
</template>

<style>
/* The package's own variables, given frappe-ui's tokens. */
.gantt-host {
  --g-header-background: var(--surface-base);
  --g-row-color: var(--surface-base);
  --g-row-border-color: var(--outline-gray-1);
  --g-border-color: var(--outline-gray-1);
  --g-tick-color: var(--outline-gray-1);
  --g-tick-color-thick: var(--outline-gray-2);
  --g-text-dark: var(--ink-gray-9);
  --g-text-muted: var(--ink-gray-6);
  --g-text-light: var(--ink-base);
  --g-actions-background: var(--surface-gray-2);
  --g-popup-actions: var(--surface-gray-2);
  --g-today-highlight: var(--surface-gray-10);
  --g-progress-color: var(--surface-gray-4);
  --g-bar-border: var(--outline-gray-2);
  --g-handle-color: var(--ink-gray-7);
}
/* It sets Helvetica on the bars, and a scale menu too narrow for Quarter Day. */
.gantt-host .gantt .bar-label {
  font-family: inherit;
}
/* Dates scroll under the Today button and the scale menu, so nothing shows between them. */
.gantt-host .gantt-container .side-header {
  background: var(--surface-base);
}
.gantt-host .gantt-container .side-header select {
  width: auto;
}
</style>
