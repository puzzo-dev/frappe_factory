<script setup>
import { Button, TabButtons } from 'frappe-ui'
import { Timeline } from 'frappe-gantt/timeline'
import 'frappe-gantt/timeline.css'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { isPhone } from '@/composables/screen'
import { now } from '@/data/clock'
import { plantById } from '@/data/plants'

// A list's records on a time line. This is Frappe's own frappe-gantt package,
// the timeline behind the Gantt view in Desk; here it only gets rows.
const props = defineProps({
  list: { type: Object, required: true },
  rows: { type: Array, required: true },
  plant: { type: String, default: null },
  // whether this person may drag a bar to other dates
  edits: { type: Boolean, default: false },
})
const emit = defineEmits(['update'])
const router = useRouter()

const DAY = 86400000
const text = (time) => new Date(time).toISOString().slice(0, 19).replace('T', ' ')
const read = (iso) => Date.parse(`${iso.length > 10 ? iso : `${iso}T00:00:00`}Z`)
const wall = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 19)
const nowText = wall(now()).replace('T', ' ')
const today = nowText.slice(0, 10)

const gantt = computed(() => props.list.gantt)
const status = computed(() => props.list.columns.find((c) => c.key === props.list.status))
const withTime = computed(() => !!gantt.value.time)
const zooms = computed(() => ['Hour', 'Day', 'Week', 'Month'].slice(withTime.value ? 0 : 1).map((z) => ({ label: z, value: z })))
const zoom = ref(gantt.value.zoom)

// The dates that are loaded: around today first, then wherever people scroll.
const around = { Hour: [2, 1], Day: [21, 21], Week: [70, 70], Month: [220, 220] }
const range = ref(null)
const startRange = () => {
  const [before, after] = around[zoom.value]
  return { from: text(Date.parse(today) - Math.max(before, gantt.value.back ?? 0) * DAY).slice(0, 10), to: text(Date.parse(today) + after * DAY).slice(0, 10) }
}

const tones = { blue: 'blue', green: 'green', amber: 'amber', red: 'red' }
const date = (iso) => (withTime.value ? iso.replace('T', ' ') : iso.slice(0, 10))
const toTask = (row) => {
  const { start, end, planned, progress, label } = gantt.value
  const ended = [end].flat().map((key) => row[key]).find(Boolean)
  const value = row[status.value.key]
  return {
    id: row.name,
    name: label(row, props.plant),
    start: date(row[start]),
    // a record that is still open runs to now
    end: ended ? date(ended) : withTime.value ? nowText : today,
    tone: tones[status.value.theme[value]],
    status: value,
    progress: progress ? row[progress] : undefined,
    change: planned && row[planned[0]] ? { was: { start: date(row[planned[0]]), end: date(row[planned[1]]) } } : undefined,
    editable: props.edits && !!gantt.value.move,
    resizable: true,
    row,
  }
}
const inRange = (t) => t.end.slice(0, 10) >= range.value.from && t.start.slice(0, 10) <= range.value.to
const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

const closed = ref([])
const groupKey = computed(() => (props.plant ? gantt.value.group : 'plant'))
const groupName = (key) => (groupKey.value === 'plant' ? plantById[key].name : key)
const lines = (tasks) => {
  const groups = new Map()
  for (const t of tasks) groups.set(t.row[groupKey.value], [...(groups.get(t.row[groupKey.value]) ?? []), t])
  return [...groups]
    .sort(([a], [b]) => groupName(a).localeCompare(groupName(b), 'en', { numeric: true }))
    .flatMap(([key, own]) => {
      const open = !closed.value.includes(key)
      const starts = own.map((t) => t.start).sort()
      const ends = own.map((t) => t.end).sort()
      return [
        { type: 'group', key, open, count: own.length, label_html: escape(groupName(key)), span: { start: starts[0], end: ends.at(-1), tasks: own, gaps: true } },
        ...(open ? own.sort((a, b) => b.start.localeCompare(a.start)).map((task) => ({ type: 'task', task, group: key })) : []),
      ]
    })
}

// A name goes after its bar. Where the plan ends later than the bar, it goes
// after the plan, or the two would be drawn over each other.
class PlanTimeline extends Timeline {
  label_x(task, bar) {
    const end = task.change?.was?.end
    return Math.max(super.label_x(task, bar), end ? this.x_of(end) + 8 : 0)
  }
}

const host = ref(null)
let timeline
let tasks = []
const refill = () => {
  tasks = props.rows.map(toTask).filter(inRange)
  timeline.set_tasks(tasks)
}
const make = () => {
  range.value = startRange()
  tasks = props.rows.map(toTask).filter(inRange)
  timeline?.destroy()
  timeline = new PlanTimeline({
    parent: host.value,
    tasks,
    zoom: zoom.value,
    datetime: withTime.value,
    month_first: false,
    week_start: 1,
    column_label: gantt.value.heading,
    texts: { was: 'Planned {0}', moved: 'drawn against its plan' },
    now: () => nowText,
    today: () => today,
    get_rows: () => lines(tasks),
    get_range: () => range.value,
    // Factories run at weekends, and at night: see the style below.
    get_calendar: () => ({ holidays: {}, covered: [range.value] }),
    on_toggle_group: (key) => {
      closed.value = closed.value.includes(key) ? closed.value.filter((k) => k !== key) : [...closed.value, key]
      timeline.render({ keep_scroll: true })
    },
    on_toggle_all: () => {
      closed.value = closed.value.length ? [] : [...new Set(tasks.map((t) => t.row[groupKey.value]))]
      timeline.render({ keep_scroll: true })
    },
    on_select: (task) => props.list.route && router.push(props.list.route(task.row)),
    on_change: (task, dates) => {
      const { start, end } = gantt.value
      emit('update', task.row, { ...(dates.start && { [start]: dates.start }), ...(dates.end && { [end]: dates.end }) })
    },
    on_visible: ({ from, to }) => {
      if (from >= range.value.from && to <= range.value.to) return
      range.value = { from: from < range.value.from ? from : range.value.from, to: to > range.value.to ? to : range.value.to }
      refill()
    },
  })
  timeline.render({ show: { date: withTime.value ? nowText : today, where: 'center' } })
}
onMounted(make)
onBeforeUnmount(() => timeline?.destroy())
watch(() => props.rows, () => timeline && refill(), { deep: true })
watch([zoom, () => props.list, () => props.plant], make)
watch(() => props.list, () => (zoom.value = gantt.value.zoom))
const goToday = () => timeline.scroll_to(withTime.value ? nowText : today, 'center', 'smooth')

const key = { blue: 'border-outline-blue-5 bg-surface-blue-4', green: 'border-outline-green-5 bg-surface-green-4', amber: 'border-outline-amber-5 bg-surface-amber-4', red: 'border-outline-red-5 bg-surface-red-4' }
const shownStates = computed(() => {
  const present = new Set(props.rows.map((r) => r[status.value.key]))
  return Object.entries(status.value.theme).filter(([name]) => present.has(name)).map(([name, theme]) => ({ name, box: key[theme] ?? 'border-outline-gray-4 bg-surface-gray-4' }))
})
</script>

<template>
  <!-- On a phone the page scrolls, so the time line gets the room between the filters and the menu. -->
  <div class="flex min-h-0 flex-1 flex-col max-sm:h-[calc(100dvh-10.75rem)] max-sm:flex-none">
    <div ref="host" class="gantt-host min-h-0 flex-1 border-t border-outline-gray-1" />
    <div class="flex items-center justify-between gap-4 border-t border-outline-gray-1 px-3 py-2 sm:px-5">
      <div class="flex items-center gap-2">
        <TabButtons v-model="zoom" :options="zooms" aria-label="Scale" />
        <Button label="Today" @click="goToday" />
      </div>
      <ul v-if="!isPhone" class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-gray-6">
        <li v-for="s in shownStates" :key="s.name" class="flex items-center gap-1.5">
          <span class="h-2.5 w-4 rounded-2 border" :class="s.box" aria-hidden="true" />{{ s.name }}
        </li>
        <li v-if="gantt.planned" class="flex items-center gap-1.5">
          <span class="h-2.5 w-4 rounded-2 border border-dashed border-outline-gray-5" aria-hidden="true" />Planned
        </li>
      </ul>
    </div>
  </div>
</template>

<style>
/* frappe-gantt names a few tokens the way Desk does. These are the same ones
   under frappe-ui's names. */
.gantt-host {
  --bg-color: var(--surface-base);
  --border-color: var(--outline-gray-1);
  --gantt-name-width: 16rem;
}
/* The dashed box already says that a run has a plan. */
.gantt-host .gantt-note.moved {
  display: none;
}
/* The package shades 18:00 to 09:00. A factory runs through the night. */
.gantt-host .gantt-off {
  display: none;
}
.gantt-host .gantt-scale[data-zoom='Hour'] .gantt-lower.muted {
  color: var(--ink-gray-6);
}
</style>
